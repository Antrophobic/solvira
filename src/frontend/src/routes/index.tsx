import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Heart,
  Leaf,
  Quote,
  Recycle,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useCartStore } from "../store/cart";
import type { Product } from "../types";

export const Route = createFileRoute("/")({
  component: HomePage,
});

const CATEGORIES: Product[] = [
  {
    id: "mops-standard",
    name: "Mops",
    category: "mops",
    price: 85,
    description:
      "Durable cleaning mops crafted from upcycled fabric. Color-rich, practical, and long-lasting.",
    emoji: "🧹",
    tags: ["cleaning", "household", "practical"],
  },
  {
    id: "soft-toys-bear",
    name: "Soft Toys",
    category: "soft-toys",
    price: 399,
    description:
      "Charming handstitched fabric animals made from upcycled school uniform cloth.",
    emoji: "🧸",
    tags: ["kids", "gifts", "handcrafted"],
  },
  {
    id: "wall-hangings-boho",
    name: "Wall Hangings",
    category: "wall-hangings",
    price: 549,
    description:
      "Textile art with natural textures — woven, knotted, and dyed using eco-friendly processes.",
    emoji: "🎨",
    tags: ["decor", "art", "handcrafted"],
  },
  {
    id: "quilts-patchwork",
    name: "Quilts",
    category: "quilts",
    price: 1499,
    description:
      "Cozy, unique patchworked quilts stitched from premium upcycled uniform fabric.",
    emoji: "🛏️",
    tags: ["bedding", "cozy", "premium"],
  },
  {
    id: "tents-canvas",
    name: "Tents",
    category: "tents",
    price: 4500,
    description:
      "Stylish pop-up textile tents — perfect for kids' rooms, gardens, and events.",
    emoji: "⛺",
    tags: ["outdoor", "kids", "premium"],
  },
];

const IMPACT_STATS = [
  {
    label: "India Annual Textile Waste",
    value: "7.8M",
    unit: "tonnes every year",
    icon: Recycle,
  },
  {
    label: "Delhi Contribution Alone",
    value: "5 Lakh",
    unit: "tonnes per year",
    icon: TrendingUp,
  },
  {
    label: "Gross Margin Achieved",
    value: "~70%",
    unit: "per kg processed",
    icon: Leaf,
  },
  {
    label: "School Partners Planned",
    value: "3,600+",
    unit: "50% of Delhi schools",
    icon: Heart,
  },
];

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

const TESTIMONIALS = [
  {
    id: "testimonial-rajesh",
    quote:
      "SOLVIRA gave our old uniforms a second life. Instead of dumping them, we partnered with them and now our students see sustainability in action.",
    name: "Rajesh Kumar",
    role: "Principal, DPS Vasant Kunj",
    stars: 5,
    accent: "primary",
  },
  {
    id: "testimonial-priya",
    quote:
      "The mop I bought is sturdy, affordable, and I feel good knowing it came from recycled fabric. Bought three more for my family.",
    name: "Priya Sharma",
    role: "Homemaker, Noida",
    stars: 5,
    accent: "secondary",
  },
  {
    id: "testimonial-mohan",
    quote:
      "As a tailor, I used to feel guilty throwing away so much fabric. Now SOLVIRA collects my scraps and I get discounted products in return. Win-win.",
    name: "Mohan Das",
    role: "Master Tailor, Karol Bagh",
    stars: 5,
    accent: "primary",
  },
  {
    id: "testimonial-anita",
    quote:
      "The soft toy I ordered for my daughter is charming and well-made. You'd never guess it was made from recycled school uniforms!",
    name: "Anita Verma",
    role: "Customer, Gurgaon",
    stars: 5,
    accent: "secondary",
  },
  {
    id: "testimonial-sunita",
    quote:
      "SOLVIRA is exactly the kind of circular economy solution India needs. Scalable, impactful, and community-driven.",
    name: "Sunita Rao",
    role: "Sustainability Consultant, Delhi",
    stars: 5,
    accent: "primary",
  },
];

export default function HomePage() {
  const addItem = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);

  function handleQuickAdd(product: Product) {
    addItem(product);
    openCart();
  }

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative bg-background overflow-hidden"
        data-ocid="home.hero_section"
      >
        <div className="container mx-auto px-4 md:px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="space-y-6"
          >
            <Badge className="bg-muted text-muted-foreground border border-border font-medium px-3 py-1 rounded-full">
              <Leaf className="h-3 w-3 mr-1.5 text-primary" />
              Sustainable Upcycling
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground leading-tight">
              Transforming Textile Waste{" "}
              <span className="relative inline-block">
                Into Life Force
                <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-secondary opacity-70" />
              </span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              SOLVIRA converts discarded school uniforms and tailor scraps into
              beautiful, useful products — weaving a circular economy one stitch
              at a time.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link to="/store" data-ocid="home.shop_cta_button">
                <Button
                  size="lg"
                  className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-smooth gap-2"
                >
                  Shop Our Collections
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/about" data-ocid="home.learn_more_button">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-primary text-primary hover:bg-primary/10 transition-smooth"
                >
                  Our Mission
                </Button>
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative rounded-2xl overflow-hidden shadow-elevated"
          >
            <img
              src="/assets/generated/solvira-hero.dim_900x600.jpg"
              alt="Upcycled textile products — quilts, soft toys, wall hangings crafted from school uniforms"
              className="w-full h-[340px] md:h-[420px] object-cover"
              onError={(e) => {
                const el = e.currentTarget;
                el.style.display = "none";
                const parent = el.parentElement;
                if (parent) {
                  parent.style.background =
                    "linear-gradient(135deg, oklch(var(--primary) / 0.15) 0%, oklch(var(--secondary) / 0.25) 100%)";
                  parent.style.minHeight = "340px";
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
          </motion.div>
        </div>
      </section>

      {/* Impact Stats Row */}
      <section
        className="bg-primary py-10 md:py-14"
        data-ocid="home.stats_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {IMPACT_STATS.map(({ label, value, unit, icon: Icon }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
                data-ocid={`home.stat.${index + 1}`}
              >
                <div className="w-10 h-10 rounded-full bg-primary-foreground/15 flex items-center justify-center mx-auto mb-3">
                  <Icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <p className="font-display text-3xl font-bold text-primary-foreground">
                  {value}
                </p>
                <p className="text-sm font-semibold text-primary-foreground/80 mt-1">
                  {label}
                </p>
                <p className="text-xs text-primary-foreground/60 mt-0.5">
                  {unit}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section
        className="bg-muted/40 py-16 md:py-24"
        data-ocid="home.categories_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-label text-primary mb-2">Crafted with care</p>
            <h2 className="font-display text-section-heading text-foreground">
              Upcycled Product Categories
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Five categories, each made entirely from reclaimed fabric — from
              everyday essentials to artisan keepsakes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {CATEGORIES.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle hover:shadow-elevated transition-smooth group"
                data-ocid={`home.category_card.${index + 1}`}
              >
                <div className="h-36 bg-muted flex items-center justify-center text-5xl group-hover:scale-110 transition-smooth">
                  {product.emoji}
                </div>
                <div className="p-4 space-y-2">
                  <h3 className="font-display font-bold text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
                    {product.description}
                  </p>
                  <p className="text-sm font-semibold text-secondary">
                    {formatPrice(product.price)}
                  </p>
                  <div className="pt-2 flex flex-col gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full text-xs border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
                      onClick={() => handleQuickAdd(product)}
                      data-ocid={`home.quick_add_button.${index + 1}`}
                    >
                      Quick Add
                    </Button>
                    <Link
                      to="/store"
                      data-ocid={`home.view_products_link.${index + 1}`}
                    >
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs gap-1 text-muted-foreground hover:text-foreground"
                      >
                        View Products <ArrowRight className="h-3 w-3" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Preview */}
      <section
        className="bg-background py-16 md:py-20"
        data-ocid="home.process_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-2">The circular loop</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Waste Becomes Worth
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              A closed-loop system where every piece of discarded fabric finds
              new life.
            </p>
          </motion.div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-0">
            {(
              [
                {
                  emoji: "🏫",
                  label: "Schools & Tailors",
                  sub: "Donate fabric waste",
                  arrow: false,
                },
                { emoji: "→", label: "", sub: "", arrow: true },
                {
                  emoji: "⚙️",
                  label: "SOLVIRA",
                  sub: "Sort, wash, craft",
                  arrow: false,
                },
                { emoji: "→", label: "", sub: "", arrow: true },
                {
                  emoji: "🛍️",
                  label: "Products",
                  sub: "Sold to households",
                  arrow: false,
                },
                { emoji: "→", label: "", sub: "", arrow: true },
                {
                  emoji: "🌱",
                  label: "Impact",
                  sub: "Landfills diverted",
                  arrow: false,
                },
              ] as {
                emoji: string;
                label: string;
                sub: string;
                arrow: boolean;
              }[]
            ).map((step, stepIdx) =>
              step.arrow ? (
                <div
                  key={`arrow-${step.emoji}`}
                  className="text-2xl text-muted-foreground hidden md:block px-2"
                >
                  →
                </div>
              ) : (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: stepIdx * 0.1 }}
                  className="text-center bg-card border border-border rounded-xl px-6 py-5 min-w-[120px] shadow-subtle"
                  data-ocid={`home.process_step.${Math.ceil((stepIdx + 1) / 2)}`}
                >
                  <p className="text-3xl mb-2">{step.emoji}</p>
                  <p className="font-semibold text-sm text-foreground">
                    {step.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {step.sub}
                  </p>
                </motion.div>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        className="bg-muted/40 py-16 md:py-24"
        data-ocid="home.testimonials_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <p className="text-label text-primary mb-2">
              <Leaf className="inline h-4 w-4 mr-1.5 -mt-0.5" />
              Community voices
            </p>
            <h2 className="font-display text-section-heading text-foreground">
              Voices of Change
            </h2>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto">
              Real stories from schools, tailors, and customers who are part of
              the SOLVIRA circular ecosystem.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {TESTIMONIALS.map((t, index) => (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative bg-card border border-border rounded-2xl p-6 shadow-subtle hover:shadow-elevated transition-smooth flex flex-col gap-4${index === TESTIMONIALS.length - 1 && TESTIMONIALS.length % 2 !== 0 ? " md:col-span-2 md:max-w-lg md:mx-auto" : ""}`}
                data-ocid={`home.testimonial.${index + 1}`}
              >
                {/* Decorative quote mark */}
                <Quote
                  className={`absolute top-5 right-5 h-8 w-8 opacity-10 ${t.accent === "primary" ? "text-primary" : "text-secondary"}`}
                  aria-hidden="true"
                />

                {/* Stars */}
                <div
                  className="flex gap-1"
                  aria-label={`${t.stars} out of 5 stars`}
                >
                  {Array.from({ length: t.stars }).map((_, si) => (
                    <Star
                      key={`${t.id}-star-${si}`}
                      className={`h-4 w-4 fill-current ${t.accent === "primary" ? "text-primary" : "text-secondary"}`}
                    />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-foreground/85 leading-relaxed text-sm md:text-base flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-2 border-t border-border">
                  <div
                    className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${t.accent === "primary" ? "bg-primary/15 text-primary" : "bg-secondary/15 text-secondary"}`}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div className="min-w-0">
                    <p className="font-semibold text-foreground text-sm truncate">
                      {t.name}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {t.role}
                    </p>
                  </div>
                  <Leaf
                    className={`h-4 w-4 ml-auto flex-shrink-0 opacity-50 ${t.accent === "primary" ? "text-primary" : "text-secondary"}`}
                    aria-hidden="true"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-secondary py-14" data-ocid="home.cta_section">
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="container mx-auto px-4 md:px-6 text-center space-y-5"
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground">
            From School Uniforms to Something Wonderful
          </h2>
          <p className="text-secondary-foreground/80 max-w-xl mx-auto">
            Every product you buy diverts fabric from landfills and supports
            local artisans. Join the circular economy — one stitch at a time.
          </p>
          <Link to="/store" data-ocid="home.cta_shop_button">
            <Button
              size="lg"
              className="bg-card text-foreground hover:bg-background font-semibold transition-smooth gap-2 mt-2"
            >
              Explore the Store
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
