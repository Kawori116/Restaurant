/**
 * Session Manager for Claude Agent SDK
 *
 * Correctly handles:
 * - Session resume (same ID, continues conversation)
 * - Session fork (NEW ID, branches from resume point)
 *
 * Key insight: When forkSession=true is used with resume,
 * the SDK returns a DIFFERENT session ID in the init message.
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, unlinkSync } from "fs";
import { join } from "path";

/**
 * Session data structure
 */
export interface AgentSession {
  /** Unique session identifier from the SDK */
  id: string;
  /** Feature or task being worked on */
  feature: string;
  /** Optional description of the work */
  description?: string;
  /** Session creation timestamp */
  createdAt: string;
  /** Last activity timestamp */
  lastActivity: string;
  /** Number of turns/exchanges in this session */
  turnCount: number;
  /** Total tokens used in this session */
  totalTokens?: number;
  /** Parent session ID if this was forked */
  forkedFrom?: string;
  /** Whether this session was created via fork */
  isForked: boolean;
  /** Tags for organizing sessions */
  tags?: string[];
}

/**
 * Session list entry for quick browsing
 */
export interface SessionListEntry {
  id: string;
  feature: string;
  lastActivity: string;
  turnCount: number;
  isForked: boolean;
}

const SESSIONS_DIR = join(process.cwd(), ".agent", "sessions", "data");

/**
 * Manages session persistence for Claude Agent SDK
 */
export class SessionManager {
  private sessionsDir: string;

  constructor(sessionsDir: string = SESSIONS_DIR) {
    this.sessionsDir = sessionsDir;
    this.ensureDirectory();
  }

  /**
   * Ensure the sessions directory exists
   */
  private ensureDirectory(): void {
    if (!existsSync(this.sessionsDir)) {
      mkdirSync(this.sessionsDir, { recursive: true });
    }
  }

  /**
   * Get the file path for a session
   */
  private getSessionPath(sessionId: string): string {
    // Sanitize session ID to prevent path traversal
    const safeId = sessionId.replace(/[^a-zA-Z0-9_-]/g, "_");
    return join(this.sessionsDir, `${safeId}.json`);
  }

  /**
   * Save a session to disk
   */
  save(session: AgentSession): void {
    const path = this.getSessionPath(session.id);
    const data = JSON.stringify(session, null, 2);
    writeFileSync(path, data, "utf-8");
  }

  /**
   * Load a session from disk
   */
  load(sessionId: string): AgentSession | null {
    const path = this.getSessionPath(sessionId);
    if (!existsSync(path)) {
      return null;
    }

    try {
      const data = readFileSync(path, "utf-8");
      return JSON.parse(data) as AgentSession;
    } catch {
      console.error(`Failed to load session: ${sessionId}`);
      return null;
    }
  }

  /**
   * Update session activity timestamp and turn count
   */
  updateActivity(sessionId: string, tokens?: number): void {
    const session = this.load(sessionId);
    if (session) {
      session.lastActivity = new Date().toISOString();
      session.turnCount += 1;
      if (tokens) {
        session.totalTokens = (session.totalTokens || 0) + tokens;
      }
      this.save(session);
    }
  }

  /**
   * Create a new session
   */
  create(params: {
    id: string;
    feature: string;
    description?: string;
    forkedFrom?: string;
    tags?: string[];
  }): AgentSession {
    const now = new Date().toISOString();
    const session: AgentSession = {
      id: params.id,
      feature: params.feature,
      description: params.description,
      createdAt: now,
      lastActivity: now,
      turnCount: 0,
      forkedFrom: params.forkedFrom,
      isForked: !!params.forkedFrom,
      tags: params.tags,
    };

    this.save(session);
    return session;
  }

  /**
   * Handle session from SDK init message
   *
   * This is the key method for proper fork detection:
   * - When resuming without fork: newSessionId === resumedFromId
   * - When forking: newSessionId !== resumedFromId (SDK generates new ID)
   *
   * @param newSessionId - Session ID from SDK init message
   * @param resumedFromId - Session ID we tried to resume (if any)
   * @param feature - Feature name for tracking
   * @returns Created or updated session
   */
  handleInitMessage(
    newSessionId: string,
    resumedFromId: string | undefined,
    feature: string
  ): AgentSession {
    // Detect fork: we resumed but got a DIFFERENT session ID
    const isForked = resumedFromId !== undefined && newSessionId !== resumedFromId;

    if (isForked) {
      // Create new forked session with parent reference
      return this.create({
        id: newSessionId,
        feature,
        forkedFrom: resumedFromId,
      });
    }

    // Check if session already exists (resuming same session)
    const existing = this.load(newSessionId);
    if (existing) {
      existing.lastActivity = new Date().toISOString();
      this.save(existing);
      return existing;
    }

    // Brand new session (not a resume or fork)
    return this.create({ id: newSessionId, feature });
  }

  /**
   * List recent sessions, sorted by last activity
   */
  listRecent(limit: number = 10): SessionListEntry[] {
    this.ensureDirectory();

    try {
      const files = readdirSync(this.sessionsDir).filter((f) => f.endsWith(".json"));

      const sessions: SessionListEntry[] = files
        .map((file) => {
          try {
            const data = readFileSync(join(this.sessionsDir, file), "utf-8");
            const session = JSON.parse(data) as AgentSession;
            return {
              id: session.id,
              feature: session.feature,
              lastActivity: session.lastActivity,
              turnCount: session.turnCount,
              isForked: session.isForked,
            };
          } catch {
            return null;
          }
        })
        .filter((s): s is SessionListEntry => s !== null);

      // Sort by last activity (most recent first)
      sessions.sort(
        (a, b) => new Date(b.lastActivity).getTime() - new Date(a.lastActivity).getTime()
      );

      return sessions.slice(0, limit);
    } catch {
      return [];
    }
  }

  /**
   * Get fork children (all sessions forked from a given session)
   */
  getForkChildren(sessionId: string): SessionListEntry[] {
    return this.listRecent(100).filter((s) => {
      const full = this.load(s.id);
      return full?.forkedFrom === sessionId;
    });
  }

  /**
   * Find sessions by feature name
   */
  findByFeature(featureName: string): SessionListEntry[] {
    return this.listRecent(100).filter((s) =>
      s.feature.toLowerCase().includes(featureName.toLowerCase())
    );
  }

  /**
   * Delete a session
   */
  delete(sessionId: string): boolean {
    const path = this.getSessionPath(sessionId);
    if (existsSync(path)) {
      try {
        unlinkSync(path);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  /**
   * Clean up old sessions (older than specified days)
   */
  cleanup(olderThanDays: number = 30): number {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - olderThanDays);

    let deletedCount = 0;
    const sessions = this.listRecent(1000);

    for (const session of sessions) {
      if (new Date(session.lastActivity) < cutoff) {
        if (this.delete(session.id)) {
          deletedCount++;
        }
      }
    }

    return deletedCount;
  }
}

// Singleton instance for convenience
let defaultManager: SessionManager | null = null;

export function getSessionManager(): SessionManager {
  if (!defaultManager) {
    defaultManager = new SessionManager();
  }
  return defaultManager;
}

export default SessionManager;
