import { useState } from "react";
import { ChevronDown, MapPin, Clock, Phone, Instagram, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Image } from "@/components/ui/image";

/**
 * Japanese Dessert Website - Single Scrollable Page
 *
 * Sections:
 * 1. Hero - Full-screen welcome with Japanese aesthetics
 * 2. Featured Desserts - Signature items showcase
 * 3. About/Story - Our craft and tradition
 * 4. Menu Gallery - Full dessert collection
 * 5. Seasonal Specials - Limited time offerings
 * 6. Visit Us - Location, hours, and contact
 * 7. Footer - Social links and credits
 */

// =============================================================================
// DATA
// =============================================================================

const featuredDesserts = [
  {
    id: 1,
    name: "Matcha Mille Crepe",
    nameJp: "抹茶ミルクレープ",
    description: "Twenty delicate layers of handmade crepes with premium Uji matcha cream",
    price: "¥1,280",
    image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&q=80",
    tag: "Signature",
  },
  {
    id: 2,
    name: "Sakura Mochi",
    nameJp: "桜餅",
    description: "Sweet rice cake wrapped in pickled cherry blossom leaf, filled with anko",
    price: "¥580",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    tag: "Seasonal",
  },
  {
    id: 3,
    name: "Hojicha Parfait",
    nameJp: "ほうじ茶パフェ",
    description: "Roasted green tea ice cream layered with mochi, azuki, and shiratama",
    price: "¥980",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
    tag: "Popular",
  },
];

const menuItems = [
  {
    category: "Wagashi",
    categoryJp: "和菓子",
    items: [
      {
        name: "Daifuku",
        nameJp: "大福",
        price: "¥420",
        description: "Soft mochi filled with sweet red bean paste",
      },
      {
        name: "Dorayaki",
        nameJp: "どら焼き",
        price: "¥380",
        description: "Fluffy pancakes sandwiching anko",
      },
      {
        name: "Yokan",
        nameJp: "羊羹",
        price: "¥520",
        description: "Firm azuki jelly, served chilled",
      },
      {
        name: "Nerikiri",
        nameJp: "練り切り",
        price: "¥680",
        description: "Artistic confection shaped like seasonal flowers",
      },
    ],
  },
  {
    category: "Parfaits",
    categoryJp: "パフェ",
    items: [
      {
        name: "Matcha Parfait",
        nameJp: "抹茶パフェ",
        price: "¥1,080",
        description: "Layers of matcha goodness with mochi and cream",
      },
      {
        name: "Kinako Parfait",
        nameJp: "きなこパフェ",
        price: "¥980",
        description: "Roasted soybean powder with black sesame ice cream",
      },
      {
        name: "Strawberry Parfait",
        nameJp: "苺パフェ",
        price: "¥1,180",
        description: "Fresh Japanese strawberries with vanilla cream",
      },
    ],
  },
  {
    category: "Kakigori",
    categoryJp: "かき氷",
    items: [
      {
        name: "Uji Kintoki",
        nameJp: "宇治金時",
        price: "¥880",
        description: "Shaved ice with matcha syrup and sweet beans",
      },
      {
        name: "Ichigo",
        nameJp: "いちご",
        price: "¥780",
        description: "Fresh strawberry syrup with condensed milk",
      },
      {
        name: "Mango",
        nameJp: "マンゴー",
        price: "¥920",
        description: "Tropical mango with coconut milk foam",
      },
    ],
  },
];

const seasonalSpecials = [
  {
    name: "Winter Yuzu Tart",
    nameJp: "冬の柚子タルト",
    description: "Bright citrus custard on crispy tart shell, topped with candied yuzu peel",
    price: "¥1,380",
    available: "December - February",
    image: "https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?w=600&q=80",
  },
  {
    name: "Strawberry Daifuku",
    nameJp: "苺大福",
    description: "Whole Japanese strawberry wrapped in mochi with white bean paste",
    price: "¥580",
    available: "January - March",
    image: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&q=80",
  },
];

// =============================================================================
// COMPONENTS
// =============================================================================

function HeroSection() {
  return (
    <section className="relative min-h-screen-safe flex flex-col bg-[#1a1614]">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1545048702-79362596cdc9?w=1920&q=80')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 w-fluid-wide py-6">
        <nav className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-2xl font-light tracking-[0.3em] text-white/90">KASHI</span>
            <span className="text-xs tracking-[0.5em] text-white/60">菓子処</span>
          </div>
          <div className="hidden sm:flex items-center gap-8">
            <a href="#about" className="text-sm text-white/70 hover:text-white transition-colors">
              About
            </a>
            <a href="#menu" className="text-sm text-white/70 hover:text-white transition-colors">
              Menu
            </a>
            <a
              href="#seasonal"
              className="text-sm text-white/70 hover:text-white transition-colors"
            >
              Seasonal
            </a>
            <a href="#visit" className="text-sm text-white/70 hover:text-white transition-colors">
              Visit
            </a>
          </div>
          <Button
            variant="outline"
            className="border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355]/10 hover:border-[#8b7355] hover:text-[#a88b6a]"
          >
            Reserve
          </Button>
        </nav>
      </header>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-section-fluid">
        <div className="w-fluid-content text-center">
          <p className="mb-4 text-sm tracking-[0.4em] text-white/60 uppercase">
            Artisan Japanese Confections
          </p>
          <h1 className="text-fluid-display-xl font-light tracking-tight text-white mb-6">
            Taste the Art of
            <br />
            <span className="font-serif italic">Wagashi</span>
          </h1>
          <p className="mx-auto max-w-xl text-lg text-white/70 leading-relaxed">
            Handcrafted with centuries-old techniques and the finest ingredients from Japan. Each
            piece is a moment of beauty, designed to accompany your tea ceremony.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button size="lg" className="bg-white text-[#1a1614] hover:bg-white/90 px-8">
              Explore Our Menu
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355]/10 hover:border-[#8b7355] hover:text-[#a88b6a]"
            >
              Our Story
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="relative z-10 pb-8 flex justify-center">
        <a
          href="#featured"
          className="flex flex-col items-center gap-2 text-white/50 hover:text-white/80 transition-colors"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown className="size-5 animate-bounce" />
        </a>
      </div>
    </section>
  );
}

function FeaturedSection() {
  return (
    <section id="featured" className="py-section-lg bg-[#faf8f5]">
      <div className="w-fluid-wide">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Our Specialties</span>
          <h2 className="mt-3 text-fluid-h1 font-light text-[#2d2a26]">Featured Creations</h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Discover our most beloved desserts, each crafted with passion and precision
          </p>
        </div>

        {/* Featured Cards */}
        <div className="grid gap-8 md:grid-cols-3">
          {featuredDesserts.map((dessert) => (
            <Card
              key={dessert.id}
              className="group overflow-hidden border-0 bg-white shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dessert.image}
                  alt={dessert.name}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute top-4 left-4">
                  <span className="inline-block rounded-full bg-white/90 px-3 py-1 text-xs font-medium text-[#8b7355]">
                    {dessert.tag}
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-[#2d2a26]">{dessert.name}</h3>
                    <p className="text-sm text-[#8b7355]">{dessert.nameJp}</p>
                  </div>
                  <span className="text-lg font-light text-[#2d2a26]">{dessert.price}</span>
                </div>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {dessert.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className="py-section-lg bg-[#2d2a26]">
      <div className="w-fluid-wide">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          {/* Image */}
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-lg">
              <Image
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80"
                alt="Artisan crafting wagashi"
                className="size-full object-cover"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border border-[#8b7355]/30 rounded-lg -z-10" />
          </div>

          {/* Content */}
          <div className="lg:pl-8">
            <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Our Story</span>
            <h2 className="mt-3 text-fluid-h1 font-light text-white">
              Four Generations of
              <br />
              Sweet Mastery
            </h2>
            <div className="mt-8 space-y-6 text-white/70 leading-relaxed">
              <p>
                Since 1923, our family has dedicated itself to the art of wagashi. What began as a
                small tea house in Kyoto has blossomed into a celebration of Japanese confectionery
                traditions, now shared with the world.
              </p>
              <p>
                Every morning, our artisans arrive before dawn to prepare fresh dough and anko. We
                source our matcha directly from Uji, our azuki beans from Hokkaido, and our seasonal
                fruits from trusted farmers across Japan.
              </p>
              <p>
                We believe that wagashi is more than dessert—it is an expression of seasons, a
                meditation in form, and a bridge between past and present.
              </p>
            </div>

            <div className="mt-10 flex items-center gap-8">
              <div>
                <div className="text-3xl font-light text-white">100+</div>
                <div className="text-sm text-white/50">Years of Tradition</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-light text-white">4th</div>
                <div className="text-sm text-white/50">Generation Artisans</div>
              </div>
              <div className="w-px h-12 bg-white/20" />
              <div>
                <div className="text-3xl font-light text-white">50+</div>
                <div className="text-sm text-white/50">Unique Creations</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(0);

  return (
    <section id="menu" className="py-section-lg bg-white">
      <div className="w-fluid-wide">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Our Menu</span>
          <h2 className="mt-3 text-fluid-h1 font-light text-[#2d2a26]">Sweet Selections</h2>
        </div>

        {/* Category Tabs */}
        <div className="mb-12 flex justify-center gap-2 flex-wrap">
          {menuItems.map((category, index) => (
            <button
              type="button"
              key={category.category}
              onClick={() => setActiveCategory(index)}
              className={`px-6 py-3 rounded-full text-sm transition-all ${
                activeCategory === index
                  ? "bg-[#2d2a26] text-white"
                  : "bg-[#faf8f5] text-[#2d2a26] hover:bg-[#f0ece6]"
              }`}
            >
              {category.category}
              <span className="ml-2 text-xs opacity-60">{category.categoryJp}</span>
            </button>
          ))}
        </div>

        {/* Menu Items */}
        <div className="max-w-3xl mx-auto">
          <div className="divide-y divide-[#e8e4df]">
            {menuItems[activeCategory].items.map((item) => (
              <div key={item.name} className="py-6 flex items-start justify-between gap-4 group">
                <div className="flex-1">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-lg font-medium text-[#2d2a26] group-hover:text-[#8b7355] transition-colors">
                      {item.name}
                    </h3>
                    <span className="text-sm text-[#8b7355]">{item.nameJp}</span>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{item.description}</p>
                </div>
                <span className="text-lg font-light text-[#2d2a26] whitespace-nowrap">
                  {item.price}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* View Full Menu Button */}
        <div className="mt-12 text-center">
          <Button
            variant="outline"
            size="lg"
            className="border-[#2d2a26] text-[#2d2a26] hover:bg-[#2d2a26] hover:text-white"
          >
            View Full Menu
          </Button>
        </div>
      </div>
    </section>
  );
}

function SeasonalSection() {
  return (
    <section id="seasonal" className="py-section-lg bg-[#faf8f5]">
      <div className="w-fluid-wide">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Limited Time</span>
          <h2 className="mt-3 text-fluid-h1 font-light text-[#2d2a26]">Seasonal Specials</h2>
          <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
            Celebrating the beauty of each season with exclusive creations
          </p>
        </div>

        {/* Seasonal Cards */}
        <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
          {seasonalSpecials.map((item) => (
            <div
              key={item.name}
              className="group relative overflow-hidden rounded-2xl bg-white shadow-lg"
            >
              <div className="grid md:grid-cols-2">
                <div className="aspect-square md:aspect-auto overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6 flex flex-col justify-center">
                  <div className="inline-flex items-center gap-2 text-xs text-[#8b7355] mb-3">
                    <Clock className="size-3" />
                    {item.available}
                  </div>
                  <h3 className="text-xl font-medium text-[#2d2a26]">{item.name}</h3>
                  <p className="text-sm text-[#8b7355]">{item.nameJp}</p>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>
                  <div className="mt-4 text-xl font-light text-[#2d2a26]">{item.price}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      text: "The most authentic wagashi I have had outside of Japan. The attention to detail is extraordinary.",
      author: "Emily Chen",
      role: "Food Critic, Tokyo Times",
      rating: 5,
    },
    {
      text: "Each visit feels like a spiritual experience. The matcha mille crepe is absolutely divine.",
      author: "James Tanaka",
      role: "Tea Ceremony Master",
      rating: 5,
    },
    {
      text: "A hidden gem that brings the essence of Kyoto tea houses to our city. Unmissable.",
      author: "Sofia Rodriguez",
      role: "Lifestyle Editor",
      rating: 5,
    },
  ];

  return (
    <section className="py-section-lg bg-[#2d2a26]">
      <div className="w-fluid-wide">
        <div className="mb-16 text-center">
          <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Testimonials</span>
          <h2 className="mt-3 text-fluid-h1 font-light text-white">What People Say</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="p-8 rounded-lg bg-white/5 border border-white/10"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }, (_, idx) => `star-${idx}`).map(
                  (starId) => (
                    <Star key={starId} className="size-4 fill-[#8b7355] text-[#8b7355]" />
                  )
                )}
              </div>
              <p className="text-white/80 leading-relaxed italic">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="mt-6 pt-6 border-t border-white/10">
                <p className="font-medium text-white">{testimonial.author}</p>
                <p className="text-sm text-white/50">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function VisitSection() {
  return (
    <section id="visit" className="py-section-lg bg-white">
      <div className="w-fluid-wide">
        <div className="grid gap-12 lg:grid-cols-2">
          {/* Map/Image */}
          <div className="aspect-[4/3] lg:aspect-auto rounded-lg overflow-hidden bg-[#f0ece6]">
            <Image
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80"
              alt="Kashi interior"
              className="size-full object-cover"
            />
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center">
            <span className="text-sm tracking-[0.3em] text-[#8b7355] uppercase">Visit Us</span>
            <h2 className="mt-3 text-fluid-h1 font-light text-[#2d2a26]">Find Our Tea House</h2>

            <div className="mt-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-[#faf8f5]">
                  <MapPin className="size-5 text-[#8b7355]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#2d2a26]">Address</h3>
                  <p className="text-muted-foreground">
                    123 Sakura Street, Shibuya-ku
                    <br />
                    Tokyo 150-0001, Japan
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-[#faf8f5]">
                  <Clock className="size-5 text-[#8b7355]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#2d2a26]">Hours</h3>
                  <p className="text-muted-foreground">
                    Tuesday - Sunday: 11:00 - 19:00
                    <br />
                    Monday: Closed
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-[#faf8f5]">
                  <Phone className="size-5 text-[#8b7355]" />
                </div>
                <div>
                  <h3 className="font-medium text-[#2d2a26]">Contact</h3>
                  <p className="text-muted-foreground">
                    +81 3-1234-5678
                    <br />
                    info@kashi-wagashi.jp
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <Button size="lg" className="bg-[#2d2a26] text-white hover:bg-[#1a1614]">
                Make a Reservation
              </Button>
              <Button variant="outline" size="lg" className="border-[#2d2a26] text-[#2d2a26]">
                Get Directions
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1a1614] py-section-md">
      <div className="w-fluid-wide">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex flex-col">
              <span className="text-2xl font-light tracking-[0.3em] text-white/90">KASHI</span>
              <span className="text-xs tracking-[0.5em] text-white/40">菓子処</span>
            </div>
            <p className="mt-6 text-white/50 max-w-md leading-relaxed">
              Crafting moments of beauty since 1923. Each confection is a celebration of Japanese
              artistry and seasonal harmony.
            </p>
            <div className="mt-6 flex gap-4">
              <a
                href="#instagram"
                className="p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              >
                <Instagram className="size-5 text-white/70" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-medium text-white/80 uppercase tracking-wider mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-white/50 hover:text-white transition-colors">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#menu" className="text-white/50 hover:text-white transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#seasonal" className="text-white/50 hover:text-white transition-colors">
                  Seasonal
                </a>
              </li>
              <li>
                <a href="#visit" className="text-white/50 hover:text-white transition-colors">
                  Visit Us
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-medium text-white/80 uppercase tracking-wider mb-4">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-white/50">
              <li className="flex justify-between">
                <span>Tue - Fri</span>
                <span>11:00 - 19:00</span>
              </li>
              <li className="flex justify-between">
                <span>Sat - Sun</span>
                <span>10:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>Monday</span>
                <span className="text-[#8b7355]">Closed</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            &copy; {new Date().getFullYear()} Kashi. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/40">
            <a href="#privacy" className="hover:text-white transition-colors">
              Privacy
            </a>
            <a href="#terms" className="hover:text-white transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// =============================================================================
// MAIN PAGE COMPONENT
// =============================================================================

export default function JapaneseDessertPage() {
  return (
    <div className="min-h-screen-safe">
      {/* Skip link for accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <main id="main-content">
        <HeroSection />
        <FeaturedSection />
        <AboutSection />
        <MenuSection />
        <SeasonalSection />
        <TestimonialsSection />
        <VisitSection />
      </main>

      <Footer />
    </div>
  );
}
