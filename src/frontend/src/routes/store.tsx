import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { createFileRoute } from "@tanstack/react-router";
import { Filter, Leaf, ShoppingCart, Star } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useCartStore } from "../store/cart";
import type { Product } from "../types";

export const Route = createFileRoute("/store")({
  component: StorePage,
});

const ALL_PRODUCTS: Product[] = [
  // Mops
  {
    id: "mop-cotton-standard",
    name: "Cotton Rag Mop",
    category: "mops",
    price: 65,
    description:
      "Classic hand-twisted cotton mop from upcycled uniform fabric. Excellent water absorption for everyday cleaning.",
    emoji: "🧹",
    tags: ["bestseller", "household"],
  },
  {
    id: "mop-multicolor-twist",
    name: "Multi-Color Twist Mop",
    category: "mops",
    price: 99,
    description:
      "Vibrant multi-color mop made from sorted fabric strips. Durable, practical, and fully eco-friendly.",
    emoji: "🧹",
    tags: ["household"],
  },
  // Soft Toys
  {
    id: "toy-bear",
    name: "Fabric Teddy Bear",
    category: "soft-toys",
    price: 299,
    description:
      "Hand-stitched teddy bear from soft upcycled school uniform cloth. Safe for children of all ages.",
    emoji: "🧸",
    tags: ["kids", "gifting", "bestseller"],
  },
  {
    id: "toy-bunny",
    name: "Bunny Soft Toy",
    category: "soft-toys",
    price: 349,
    description:
      "Adorable fabric bunny with floppy ears. Made entirely from upcycled school uniforms — a sustainable gift.",
    emoji: "🐰",
    tags: ["kids", "gifting"],
  },
  {
    id: "toy-elephant",
    name: "Patchwork Elephant",
    category: "soft-toys",
    price: 499,
    description:
      "Colorful patchwork elephant toy — a unique keepsake crafted from reclaimed school fabric.",
    emoji: "🐘",
    tags: ["premium", "gifting"],
  },
  // Wall Hangings
  {
    id: "wallhang-boho",
    name: "Boho Fabric Weave",
    category: "wall-hangings",
    price: 399,
    description:
      "Natural boho-style wall hanging woven from fabric strips. Earthy tones, artisan-made.",
    emoji: "🎨",
    tags: ["decor", "bestseller"],
  },
  {
    id: "wallhang-mandala",
    name: "Mandala Wall Art",
    category: "wall-hangings",
    price: 649,
    description:
      "Intricate mandala pattern stitched from colorful uniform scraps. A bold, sustainable statement piece.",
    emoji: "🖼️",
    tags: ["premium", "decor"],
  },
  // Quilts
  {
    id: "quilt-patchwork-single",
    name: "Patchwork Single Quilt",
    category: "quilts",
    price: 1199,
    description:
      "Warm single-bed quilt from patchworked school uniform fabric. Cozy, unique, and sustainably made.",
    emoji: "🛏️",
    tags: ["bedding", "cozy", "bestseller"],
  },
  {
    id: "quilt-heritage-double",
    name: "Heritage Double Quilt",
    category: "quilts",
    price: 2199,
    description:
      "Double-bed heritage quilt with vibrant patchwork patterns — heirloom quality from upcycled fabric.",
    emoji: "🛏️",
    tags: ["premium", "bedding"],
  },
  // Tents
  {
    id: "tent-kids-indoor",
    name: "Kids Play Tent",
    category: "tents",
    price: 3599,
    description:
      "Cozy indoor play tent for children crafted from durable upcycled fabric. Safe, imaginative, eco-friendly.",
    emoji: "⛺",
    tags: ["kids", "indoor"],
  },
  {
    id: "tent-garden-popup",
    name: "Garden Pop-Up Tent",
    category: "tents",
    price: 5299,
    description:
      "Stylish garden or event tent. Strong canvas-weight upcycled fabric — weather-resistant and durable.",
    emoji: "🏕️",
    tags: ["premium", "outdoor", "bestseller"],
  },
];

const CATEGORY_TABS: { value: string; label: string; emoji: string }[] = [
  { value: "all", label: "All Products", emoji: "✨" },
  { value: "mops", label: "Mops", emoji: "🧹" },
  { value: "soft-toys", label: "Soft Toys", emoji: "🧸" },
  { value: "wall-hangings", label: "Wall Hangings", emoji: "🎨" },
  { value: "quilts", label: "Quilts", emoji: "🛏️" },
  { value: "tents", label: "Tents", emoji: "⛺" },
];

function formatPrice(price: number) {
  return `₹${price.toLocaleString("en-IN")}`;
}

export default function StorePage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const { addItem, openCart } = useCartStore();

  const filtered =
    activeCategory === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeCategory);

  function handleAddToCart(product: Product) {
    addItem(product);
    openCart();
  }

  return (
    <div data-ocid="store.page">
      {/* Header */}
      <section
        className="bg-muted/40 py-12 md:py-16 border-b border-border"
        data-ocid="store.header_section"
      >
        <div className="container mx-auto px-4 md:px-6 text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-label text-primary mb-2">
              Handcrafted with purpose
            </p>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground">
              Our Products
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto mt-3">
              Every item is handcrafted from upcycled school uniforms and tailor
              scraps. Your purchase supports a circular textile economy and
              keeps fabric out of landfills.
            </p>
          </motion.div>
          <div className="flex items-center justify-center gap-4 pt-2 flex-wrap">
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Leaf className="h-4 w-4 text-primary" />
              100% Upcycled Materials
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <Star className="h-4 w-4 text-secondary" />
              Artisan Handcrafted
            </div>
            <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
              <ShoppingCart className="h-4 w-4 text-primary" />
              Affordable Pricing in ₹
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section
        className="bg-card border-b border-border sticky top-16 z-30 py-3"
        data-ocid="store.filter_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3 overflow-x-auto pb-1">
            <Filter className="h-4 w-4 text-muted-foreground flex-shrink-0" />
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="bg-muted/50 h-9 flex-wrap">
                {CATEGORY_TABS.map((tab) => (
                  <TabsTrigger
                    key={tab.value}
                    value={tab.value}
                    className="text-xs gap-1 data-[state=active]:bg-card data-[state=active]:text-primary"
                    data-ocid={`store.filter.${tab.value}`}
                  >
                    <span>{tab.emoji}</span>
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section
        className="bg-background py-10 md:py-14"
        data-ocid="store.products_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between mb-6 flex-wrap gap-2">
            <p className="text-sm text-muted-foreground">
              Showing <strong>{filtered.length}</strong> product
              {filtered.length !== 1 ? "s" : ""}
              {activeCategory !== "all" && (
                <span className="text-muted-foreground">
                  {" "}
                  in{" "}
                  <strong className="text-foreground capitalize">
                    {activeCategory.replace("-", " ")}
                  </strong>
                </span>
              )}
            </p>
          </div>

          {filtered.length === 0 ? (
            <div
              className="text-center py-20 space-y-3"
              data-ocid="store.empty_state"
            >
              <p className="text-4xl">🌿</p>
              <p className="font-display text-xl font-semibold text-foreground">
                No products found
              </p>
              <p className="text-muted-foreground text-sm">
                Try selecting a different category.
              </p>
              <Button
                variant="outline"
                onClick={() => setActiveCategory("all")}
                data-ocid="store.reset_filter_button"
              >
                Show All Products
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-subtle hover:shadow-elevated transition-smooth group flex flex-col"
                  data-ocid={`store.product_card.${index + 1}`}
                >
                  {/* Product Visual */}
                  <div className="h-44 bg-muted flex items-center justify-center text-6xl group-hover:scale-105 transition-smooth relative overflow-hidden">
                    {product.emoji}
                    {product.tags.includes("bestseller") && (
                      <Badge className="absolute top-2 right-2 bg-secondary text-secondary-foreground text-xs border-0 px-2">
                        Bestseller
                      </Badge>
                    )}
                    {product.tags.includes("premium") &&
                      !product.tags.includes("bestseller") && (
                        <Badge className="absolute top-2 right-2 bg-primary text-primary-foreground text-xs border-0 px-2">
                          Premium
                        </Badge>
                      )}
                    {/* Eco badge */}
                    <div className="absolute bottom-2 left-2 flex items-center gap-1 bg-background/80 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <Leaf className="h-3 w-3 text-primary" />
                      <span className="text-xs text-muted-foreground font-medium">
                        Upcycled
                      </span>
                    </div>
                  </div>

                  {/* Product Info */}
                  <div className="p-4 flex flex-col flex-1 gap-2">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display font-bold text-foreground leading-tight">
                        {product.name}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground leading-relaxed flex-1">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {product.tags
                        .filter((t) => !["bestseller", "premium"].includes(t))
                        .map((tag) => (
                          <span
                            key={tag}
                            className="text-xs px-2 py-0.5 bg-muted rounded-full text-muted-foreground capitalize"
                          >
                            {tag}
                          </span>
                        ))}
                    </div>
                    <div className="pt-3 border-t border-border mt-auto">
                      <p className="font-semibold text-secondary text-base mb-3">
                        {formatPrice(product.price)}
                      </p>
                      <Button
                        className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-smooth font-semibold gap-2"
                        size="sm"
                        onClick={() => handleAddToCart(product)}
                        data-ocid={`store.add_to_cart.${index + 1}`}
                      >
                        <ShoppingCart className="h-3.5 w-3.5" />
                        Add to Cart
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Eco Pledge Banner */}
      <section
        className="bg-muted/40 py-12 border-t border-border"
        data-ocid="store.pledge_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Leaf className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-display font-semibold text-foreground">
                  Every purchase diverts textile waste from landfills.
                </p>
                <p className="text-sm text-muted-foreground mt-1">
                  SOLVIRA products are made from 100% upcycled fabric — average
                  input cost ₹150/kg, revenue ₹500/kg, ~70% gross margin
                  reinvested in community and sustainability.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 flex-shrink-0">
              {[
                { label: "Input", value: "₹150/kg" },
                { label: "Revenue", value: "₹500/kg" },
                { label: "Margin", value: "~70%" },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="text-center bg-card border border-border rounded-lg px-3 py-2"
                >
                  <p className="font-display font-bold text-primary text-sm">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
