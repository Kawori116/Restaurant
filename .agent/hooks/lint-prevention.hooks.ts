/**
 * Lint Prevention Hooks for Claude Agent SDK
 *
 * Enforces ESLint-style rules via PreToolUse warnings.
 * All rules warn only (systemMessage) - they do not block operations.
 *
 * Rules implemented:
 * 1. react/function-component-definition - Warn on arrow function components
 * 2. @typescript-eslint/naming-convention - Warn on _underscore prefix
 * 3. no-nested-ternary - Warn on nested ternary operators
 * 4. prefer-destructuring - Suggest object destructuring
 * 5. react/button-has-type - Warn on <button> without type attribute
 * 6. react/no-array-index-key - Warn on using array index as React key
 * 7. no-param-reassign - Warn on parameter reassignment
 * 8. prefer-promise-reject-errors - Warn on rejecting with non-Error
 * 9. @typescript-eslint/return-await - Warn on missing await in try-catch
 * 10. no-restricted-syntax (for...of) - Warn on for...of loops
 *
 * KNOWN LIMITATIONS:
 * Some patterns use [^}]* which only matches until the first closing brace.
 * This may miss violations in deeply nested code or cause false positives
 * when object literals appear before the target pattern. For 100% accurate
 * linting, use actual ESLint with AST parsing. These hooks provide best-effort
 * early warnings during code generation.
 */

import type { HookCallback } from "@anthropic-ai/claude-agent-sdk";
import { extractToolInput, findFirstMatch, findAllMatches } from "./utils";

// ============================================================
// CONFIGURATION
// ============================================================

/**
 * Source TSX files only (for React-specific rules)
 */
const SRC_TSX_PATTERN = /^src\/.*\.tsx$/;

/**
 * Source TS and TSX files (for TypeScript rules)
 */
const SRC_TS_TSX_PATTERN = /^src\/.*\.tsx?$/;

// ============================================================
// RULE 1: react/function-component-definition
// ============================================================

/**
 * Patterns for arrow function component definitions
 *
 * Matches:
 * - const ComponentName: React.FC = () =>
 * - const ComponentName: FC<Props> = () =>
 * - const ComponentName = () => { return <div> (with JSX return)
 * - const ComponentName = ({ props }) => <div> (implicit return JSX)
 */
const ARROW_COMPONENT_PATTERNS: RegExp[] = [
  // Explicit React.FC or FC type annotation
  /const\s+[A-Z][a-zA-Z0-9]*\s*:\s*(?:React\.)?FC(?:<[^>]*>)?\s*=\s*\(/,
  // Arrow function with JSX return (explicit)
  /const\s+[A-Z][a-zA-Z0-9]*\s*=\s*\([^)]*\)\s*(?::\s*[^=]+)?\s*=>\s*\{[^}]*return\s+</,
  // Arrow function with implicit JSX return
  /const\s+[A-Z][a-zA-Z0-9]*\s*=\s*\([^)]*\)\s*(?::\s*[^=]+)?\s*=>\s*\(/,
];

/**
 * Warn when detecting arrow function components
 *
 * ESLint rule: react/function-component-definition
 * Prefer: function ComponentName() {} over const ComponentName = () => {}
 */
export const warnArrowFunctionComponents: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const match = findFirstMatch(content, ARROW_COMPONENT_PATTERNS);

  if (match) {
    return {
      systemMessage: `⚠️ ESLint: react/function-component-definition

Found arrow function component: ${match[0].trim().substring(0, 60)}...

Prefer function declarations for React components:

❌ const MyComponent: React.FC = () => { ... }
❌ const MyComponent = () => <div>...</div>

✅ function MyComponent() { ... }
✅ export function MyComponent({ prop }: Props) { ... }

Benefits: Better hoisting, cleaner stack traces, consistent style.`,
    };
  }

  return {};
};

// ============================================================
// RULE 2: @typescript-eslint/naming-convention
// ============================================================

/**
 * Pattern for underscore-prefixed variables (not in destructuring context)
 *
 * Matches:
 * - const _open = ...
 * - let _value = ...
 * - const [_state, _setState] = useState()
 *
 * Does NOT match (correctly ignored):
 * - const { _id } = obj (object destructuring from external API)
 * - function(_unused) (intentionally unused param)
 */
const UNDERSCORE_VAR_PATTERNS: RegExp[] = [
  // Direct assignment: const _open = value
  /(?:const|let|var)\s+_[a-zA-Z][a-zA-Z0-9]*\s*=/g,
  // Array destructuring: const [_state, _setState] = useState()
  /(?:const|let|var)\s+\[(?:[^[\]]*,\s*)?_[a-zA-Z][a-zA-Z0-9]*(?:\s*,[^[\]]*)*\]\s*=/g,
];

// Note: Object destructuring like `const { _id } = obj` is intentionally NOT matched
// because underscore-prefixed properties from APIs (MongoDB _id, etc.) are legitimate

/**
 * Warn about underscore-prefixed variable names
 *
 * ESLint rule: @typescript-eslint/naming-convention
 * Underscore prefix typically means "unused", but these variables are being used.
 */
export const warnUnderscorePrefix: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const matches = findAllMatches(content, UNDERSCORE_VAR_PATTERNS);

  if (matches.length > 0) {
    const displayMatches = matches.slice(0, 3);
    const moreCount = matches.length - 3;

    return {
      systemMessage: `⚠️ ESLint: @typescript-eslint/naming-convention

Found underscore-prefixed variables: ${displayMatches.join(", ")}${moreCount > 0 ? ` (+${moreCount} more)` : ""}

Underscore prefix conventionally means "intentionally unused".
If the variable IS used, remove the underscore:

❌ const _open = true; if (_open) { ... }
❌ const [_state, _setState] = useState()

✅ const open = true; if (open) { ... }
✅ const [state, setState] = useState()

If truly unused, consider removing or using _ alone for callbacks.`,
    };
  }

  return {};
};

// ============================================================
// RULE 3: no-nested-ternary
// ============================================================

/**
 * Patterns for nested ternary operators
 *
 * Matches:
 * - condition1 ? (condition2 ? a : b) : c
 * - condition1 ? a : (condition2 ? b : c)
 * - x > 10 ? y > 5 ? 'high' : 'medium' : 'low'
 */
const NESTED_TERNARY_PATTERNS: RegExp[] = [
  // Nested in consequent with parens - ? (... ? ... : ...) :
  /\?\s*\([^?]*\?[^:]*:[^)]*\)\s*:/,
  // Nested in alternate with parens - : (... ? ... : ...)
  /:\s*\([^?]*\?[^:]*:[^)]*\)\s*[;,)\n}]/,
  // Direct nesting without parens - ? ... ? ... : ... :
  /\?[^?:]{0,50}\?[^:]*:[^:]*:/,
];

/**
 * Warn about nested ternary operators
 *
 * ESLint rule: no-nested-ternary
 * Nested ternaries are hard to read and maintain.
 */
export const warnNestedTernary: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const match = findFirstMatch(content, NESTED_TERNARY_PATTERNS);

  if (match) {
    return {
      systemMessage: `⚠️ ESLint: no-nested-ternary

Found nested ternary operator: ${match[0].substring(0, 60)}...

Nested ternaries are hard to read and maintain.

❌ const result = isAdmin ? (isPremium ? 'admin-premium' : 'admin-basic') : 'user';
❌ const status = isActive ? 'active' : isPending ? 'pending' : 'inactive';

✅ Use if-else for clarity:
   let result;
   if (isAdmin) {
     result = isPremium ? 'admin-premium' : 'admin-basic';
   } else {
     result = 'user';
   }

✅ Or extract to a helper function for complex logic.`,
    };
  }

  return {};
};

// ============================================================
// RULE 4: prefer-destructuring
// ============================================================

/**
 * Pattern for non-destructured property access
 *
 * Matches:
 * - const x = obj.x
 * - const name = props.name
 * - let value = data.value
 *
 * Does NOT match:
 * - const x = obj.y (different names)
 * - const x = obj.x.y (nested access)
 * - const x = fn().x (function call)
 */
const NON_DESTRUCTURED_PATTERN =
  /(?:const|let)\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*([a-zA-Z_][a-zA-Z0-9_]*)\.(\1)(?![.\[])/g;

/**
 * Suggest using object destructuring
 *
 * ESLint rule: prefer-destructuring
 * Prefer: const { x } = obj over const x = obj.x
 */
export const warnMissingDestructuring: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const matches = findAllMatches(content, [NON_DESTRUCTURED_PATTERN]);

  if (matches.length > 0) {
    const displayMatches = matches.slice(0, 3);
    const moreCount = matches.length - 3;

    return {
      systemMessage: `⚠️ ESLint: prefer-destructuring

Found property access that could use destructuring:
${displayMatches.join("\n")}${moreCount > 0 ? `\n(+${moreCount} more)` : ""}

Prefer object destructuring for cleaner code:

❌ const name = props.name
❌ const value = data.value

✅ const { name } = props
✅ const { value } = data

Benefits: Less repetition, easier to add more properties later.`,
    };
  }

  return {};
};

// ============================================================
// RULE 5: react/button-has-type
// ============================================================

/**
 * Warn when <button> is missing type attribute
 *
 * ESLint rule: react/button-has-type
 * Buttons default to type="submit" which can cause unintended form submissions.
 */
export const warnButtonMissingType: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;

  // More targeted check: find <button that doesn't have type= before the closing >
  const buttonTags = content.match(/<button[^>]*>/g) || [];
  const missingType = buttonTags.filter((tag) => !tag.includes("type="));

  if (missingType.length > 0) {
    const displayMatches = missingType.slice(0, 3).map((t) => t.substring(0, 50));
    const moreCount = missingType.length - 3;

    return {
      systemMessage: `⚠️ ESLint: react/button-has-type

Found <button> without explicit type attribute:
${displayMatches.join("\n")}${moreCount > 0 ? `\n(+${moreCount} more)` : ""}

Buttons default to type="submit", which can cause unintended form submissions.

❌ <button onClick={handleClick}>Click me</button>
❌ <button className="btn">Submit</button>

✅ <button type="button" onClick={handleClick}>Click me</button>
✅ <button type="submit" className="btn">Submit</button>

Always specify type="button" (non-submit) or type="submit" explicitly.`,
    };
  }

  return {};
};

// ============================================================
// RULE 6: react/no-array-index-key
// ============================================================

/**
 * Patterns for using array index as React key
 *
 * Matches:
 * - {items.map((item, index) => <Component key={index}
 * - {items.map((item, i) => <Component key={i}
 * - {items.map((item, idx) => <Component key={idx}
 */
const ARRAY_INDEX_KEY_PATTERNS: RegExp[] = [
  // key={index} where index is common iterator variable name
  /\bkey\s*=\s*\{\s*index\s*\}/,
  // key={i} - short form
  /\bkey\s*=\s*\{\s*i\s*\}/,
  // key={idx} - abbreviated form
  /\bkey\s*=\s*\{\s*idx\s*\}/,
  // Template literal with index: key={`item-${index}`}
  /\bkey\s*=\s*\{`[^`]*\$\{(?:index|i|idx)\}[^`]*`\}/,
];

/**
 * Warn about using array index as React key
 *
 * ESLint rule: react/no-array-index-key
 * Using array index as key causes issues with list reordering.
 */
export const warnArrayIndexKey: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;

  // Check if this is inside a map callback (to reduce false positives)
  const hasMapCallback = /\.map\s*\(\s*\([^)]*,\s*(?:index|i|idx)\s*\)/.test(content);
  if (!hasMapCallback) return {};

  const matches = findAllMatches(content, ARRAY_INDEX_KEY_PATTERNS);

  if (matches.length > 0) {
    const displayMatches = matches.slice(0, 3);
    const moreCount = matches.length - 3;

    return {
      systemMessage: `⚠️ ESLint: react/no-array-index-key

Found array index used as React key:
${displayMatches.join("\n")}${moreCount > 0 ? `\n(+${moreCount} more)` : ""}

Using array index as key causes issues when items are reordered, added, or removed.

❌ {items.map((item, index) => <Card key={index} {...item} />)}
❌ {items.map((item, i) => <Item key={\`item-\${i}\`} />)}

✅ Use a unique, stable identifier from your data:
   {items.map((item) => <Card key={item.id} {...item} />)}

✅ Or combine stable properties:
   {items.map((item) => <Card key={\`\${item.type}-\${item.timestamp}\`} />)}

This ensures React can correctly track items across re-renders.`,
    };
  }

  return {};
};

// ============================================================
// RULE 7: no-param-reassign
// ============================================================

/**
 * Pattern for parameter reassignment
 *
 * Matches:
 * - param = value
 * - param = param || {}
 * - param = param ?? default
 *
 * Context: Must be inside a function/arrow function
 * This is a simplified check - may have false positives in complex cases
 */
const PARAM_REASSIGN_PATTERNS: RegExp[] = [
  // param = param || default
  /(\b[a-z][a-zA-Z0-9]*)\s*=\s*\1\s*\|\|/,
  // param = param ?? default
  /(\b[a-z][a-zA-Z0-9]*)\s*=\s*\1\s*\?\?/,
  // param = value (after function param declaration) - simplified
  /(?:function\s*\([^)]*\b([a-z][a-zA-Z0-9]*)\b[^)]*\)|=>\s*\{)[^}]*\b\1\s*=[^=]/,
];

/**
 * Warn about parameter reassignment
 *
 * ESLint rule: no-param-reassign
 * Reassigning parameters can lead to unexpected behavior and confusing code.
 */
export const warnParamReassign: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;

  // Check for common param reassign patterns
  const match = findFirstMatch(content, PARAM_REASSIGN_PATTERNS);

  if (match) {
    return {
      systemMessage: `⚠️ ESLint: no-param-reassign

Possible parameter reassignment detected: ${match[0].substring(0, 50)}...

Reassigning function parameters can cause unexpected behavior.

❌ function process(options) { options = options || {}; }
❌ const fn = (data) => { data = transform(data); }

✅ function process(options = {}) { ... }
✅ const fn = (data) => { const transformed = transform(data); }

Use default parameters or create new variables instead of reassigning.`,
    };
  }

  return {};
};

// ============================================================
// RULE 8: prefer-promise-reject-errors
// ============================================================

/**
 * Patterns for rejecting promises with non-Error values
 *
 * Matches:
 * - Promise.reject('string')
 * - Promise.reject(123)
 * - reject('message') in Promise constructor
 */
const PROMISE_REJECT_NON_ERROR_PATTERNS: RegExp[] = [
  // Promise.reject('string') or Promise.reject("string") or Promise.reject(`string`)
  /Promise\.reject\s*\(\s*['"`][^'"`]*['"`]\s*\)/,
  // Promise.reject(number)
  /Promise\.reject\s*\(\s*\d+\s*\)/,
  // reject('string') in callback context
  /\breject\s*\(\s*['"`][^'"`]*['"`]\s*\)/,
  // reject(number)
  /\breject\s*\(\s*\d+\s*\)/,
];

/**
 * Warn about rejecting promises with non-Error values
 *
 * ESLint rule: prefer-promise-reject-errors
 * Always reject with Error objects for proper stack traces.
 */
export const warnPromiseRejectNonError: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const matches = findAllMatches(content, PROMISE_REJECT_NON_ERROR_PATTERNS);

  if (matches.length > 0) {
    const displayMatches = matches.slice(0, 3);
    const moreCount = matches.length - 3;

    return {
      systemMessage: `⚠️ ESLint: prefer-promise-reject-errors

Found Promise rejection with non-Error value:
${displayMatches.join("\n")}${moreCount > 0 ? `\n(+${moreCount} more)` : ""}

Always reject with Error objects for proper stack traces.

❌ Promise.reject('Something went wrong');
❌ reject(404);
❌ return Promise.reject(\`Error: \${message}\`);

✅ Promise.reject(new Error('Something went wrong'));
✅ reject(new Error('Not found'));
✅ return Promise.reject(new CustomError(message));

Error objects provide stack traces and consistent error handling.`,
    };
  }

  return {};
};

// ============================================================
// RULE 9: @typescript-eslint/return-await
// ============================================================

/**
 * Pattern for return without await in try block
 *
 * Matches:
 * - try { ... return somePromise; } (missing await)
 * - try { ... return fn(); } where fn is async
 *
 * This is a simplified check for common patterns
 */
const RETURN_WITHOUT_AWAIT_IN_TRY: RegExp[] = [
  // return someAsyncFn() in try block (common async function naming)
  /try\s*\{[^}]*return\s+(?!await\b)(?:fetch|axios|api|request|get|post|put|delete|patch)[A-Za-z]*\s*\(/,
  // return promise variable without await
  /try\s*\{[^}]*return\s+(?!await\b)[a-z][a-zA-Z]*(?:Promise|Response|Result)\s*[;}\n]/,
];

/**
 * Warn about missing await in try-catch return statements
 *
 * ESLint rule: @typescript-eslint/return-await
 * In try-catch, use 'return await' to properly catch rejected promises.
 */
export const warnReturnAwaitInTryCatch: HookCallback = async (
  input,
  _toolUseId,
  { signal: _signal }
) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const match = findFirstMatch(content, RETURN_WITHOUT_AWAIT_IN_TRY);

  if (match) {
    return {
      systemMessage: `⚠️ ESLint: @typescript-eslint/return-await

Possible missing 'await' in try-catch return: ${match[0].substring(0, 60)}...

In try-catch blocks, use 'return await' to catch rejected promises:

❌ try { return fetchData(); } catch (e) { ... }
   // If fetchData() rejects, the catch block won't run!

✅ try { return await fetchData(); } catch (e) { ... }
   // Now the catch block properly handles rejections

The error would bypass catch and propagate to the caller instead.`,
    };
  }

  return {};
};

// ============================================================
// RULE 10: no-restricted-syntax (for...of)
// ============================================================

/**
 * Patterns for for...of loops
 *
 * Matches:
 * - for (const x of array)
 * - for (let item of items)
 * - for await (const x of asyncIterable)
 */
const FOR_OF_LOOP_PATTERNS: RegExp[] = [
  // for (const x of array)
  /\bfor\s*\(\s*const\s+[a-zA-Z_][a-zA-Z0-9_]*\s+of\s+/,
  // for (let x of array)
  /\bfor\s*\(\s*let\s+[a-zA-Z_][a-zA-Z0-9_]*\s+of\s+/,
  // for (var x of array) - rare but possible
  /\bfor\s*\(\s*var\s+[a-zA-Z_][a-zA-Z0-9_]*\s+of\s+/,
  // for await (const x of asyncIterable)
  /\bfor\s+await\s*\(\s*(?:const|let|var)\s+[a-zA-Z_][a-zA-Z0-9_]*\s+of\s+/,
  // Destructuring: for (const [a, b] of pairs)
  /\bfor\s*\(\s*(?:const|let|var)\s+\[[^\]]+\]\s+of\s+/,
  // Destructuring: for (const { a, b } of objects)
  /\bfor\s*\(\s*(?:const|let|var)\s+\{[^}]+\}\s+of\s+/,
];

/**
 * Warn about using for...of loops
 *
 * ESLint rule: no-restricted-syntax
 * Prefer array methods (forEach, map, reduce) over for...of loops.
 */
export const warnForOfLoop: HookCallback = async (input, _toolUseId, { signal: _signal }) => {
  const extracted = extractToolInput(input, {
    eventName: "PreToolUse",
    allowedTools: ["Write", "Edit"],
    filePattern: SRC_TS_TSX_PATTERN,
  });

  if (!extracted) return {};

  const { content } = extracted;
  const match = findFirstMatch(content, FOR_OF_LOOP_PATTERNS);

  if (match) {
    return {
      systemMessage: `⚠️ ESLint: no-restricted-syntax (for...of)

Found for...of loop: ${match[0].substring(0, 50)}...

Prefer array methods over for...of loops for consistency.

❌ for (const item of items) { process(item); }
❌ for (const [key, value] of Object.entries(obj)) { ... }

✅ items.forEach((item) => process(item));
✅ Object.entries(obj).forEach(([key, value]) => { ... });

✅ For transformations, use map:
   const results = items.map((item) => transform(item));

✅ For filtering + processing:
   items.filter(isValid).forEach(process);

Benefits: Consistent functional style, easier to chain operations.`,
    };
  }

  return {};
};

// ============================================================
// COMBINED HOOKS CONFIGURATION
// ============================================================

/**
 * Lint prevention hooks configuration
 *
 * All hooks warn via systemMessage - none block operations.
 * Usage: Import and merge with other hooks in .agent/index.ts
 */
export const lintPreventionHooks = {
  PreToolUse: [
    {
      matcher: "Write|Edit",
      hooks: [
        warnArrowFunctionComponents,
        warnUnderscorePrefix,
        warnNestedTernary,
        warnMissingDestructuring,
        warnButtonMissingType,
        warnArrayIndexKey,
        warnParamReassign,
        warnPromiseRejectNonError,
        warnReturnAwaitInTryCatch,
        warnForOfLoop,
      ],
      timeout: 60,
    },
  ],
};

export default lintPreventionHooks;
