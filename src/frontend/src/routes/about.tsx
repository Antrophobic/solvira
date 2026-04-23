import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Leaf,
  Package,
  Recycle,
  Scissors,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const PROCESS_STEPS = [
  {
    step: 1,
    label: "Collection",
    desc: "Gather discarded school uniforms and fabric scraps from tailoring units across the city.",
    emoji: "🏫",
  },
  {
    step: 2,
    label: "Segregation & Sorting",
    desc: "Separate usable fabric based on quality, texture, and durability to ensure only viable material is processed.",
    emoji: "🗂️",
  },
  {
    step: 3,
    label: "Industrial Pre-treatment",
    desc: "Wash and eco-bleach fabric using controlled machines to remove stains, dirt, and bacteria while maintaining fabric strength.",
    emoji: "🫧",
  },
  {
    step: 4,
    label: "Drying",
    desc: "Mechanical drying systems ensure hygiene and efficiency at scale, preparing fabric for the next stage.",
    emoji: "☀️",
  },
  {
    step: 5,
    label: "Pressing",
    desc: "Industrial pressing machines smooth the material and prepare it for precision cutting.",
    emoji: "🔧",
  },
  {
    step: 6,
    label: "Precision Cutting",
    desc: "Pattern-making tools convert recycled fabric into required product shapes with accuracy and minimal wastage.",
    emoji: "✂️",
  },
  {
    step: 7,
    label: "Stitching",
    desc: "Skilled artisans use stitching machines to transform processed fabric into mops, quilts, soft toys, wall hangings, and tents.",
    emoji: "🪡",
  },
  {
    step: 8,
    label: "Quality Inspection",
    desc: "Every product passes final checks for durability, hygiene, and market-ready standards before packaging.",
    emoji: "✅",
  },
];

const FINANCIALS = [
  {
    label: "Input Cost/kg",
    value: "₹150",
    note: "Average (₹85–₹215 range)",
    color: "text-secondary",
  },
  {
    label: "Revenue/kg",
    value: "₹500",
    note: "Average (₹300–₹800 range)",
    color: "text-primary",
  },
  {
    label: "Gross Profit/kg",
    value: "₹350",
    note: "Per kg processed",
    color: "text-primary",
  },
  {
    label: "Gross Margin",
    value: "~70%",
    note: "Strong unit economics",
    color: "text-primary",
  },
];

const QUOTES = [
  {
    text: '"Waste is only waste when we fail to see its value."',
    author: "Hargun",
  },
  {
    text: '"Sustainability is not a choice — it is a responsibility."',
    author: "Samanyu",
  },
  {
    text: '"Innovation is turning problems into possibilities."',
    author: "Hargun",
  },
  { text: '"We don\'t create waste — we create worth."', author: "Dhruv" },
];

const IMPACT_POINTS = [
  {
    icon: Recycle,
    label: "Reduces landfill pressure",
    desc: "Textile waste is diverted before it reaches landfills or incinerators.",
  },
  {
    icon: Leaf,
    label: "Prevents burn pollution",
    desc: "Stops harmful emissions from open burning of fabric waste.",
  },
  {
    icon: Users,
    label: "Creates local employment",
    desc: "Skilled artisans and sorters are employed in the processing chain.",
  },
  {
    icon: TrendingUp,
    label: "Affordable eco-products",
    desc: "Sustainable goods priced for lower and middle-income households.",
  },
];

export default function AboutPage() {
  return (
    <div data-ocid="about.page">
      {/* Hero */}
      <section
        className="bg-background py-16 md:py-24"
        data-ocid="about.hero_section"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-4xl text-center space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge className="bg-muted text-muted-foreground border border-border px-3 py-1 rounded-full mb-4">
              <Leaf className="h-3 w-3 mr-1.5 text-primary" />
              Our Story
            </Badge>
            <h1 className="font-display text-5xl md:text-6xl font-bold text-foreground leading-tight">
              About{" "}
              <span className="relative inline-block">
                SOLVIRA
                <span className="absolute -bottom-1 left-0 right-0 h-1 rounded-full bg-secondary opacity-70" />
              </span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              SOLVIRA — from <em>"Solve"</em> and the Sanskrit word{" "}
              <em>"Vira"</em> meaning{" "}
              <strong className="text-foreground">full of life force</strong> —
              is a sustainable textile recycling venture transforming India's
              fabric waste crisis into opportunity, one uniform at a time.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Problem */}
      <section className="bg-muted/40 py-16" data-ocid="about.problem_section">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto"
          >
            <p className="text-label text-primary mb-3">The Problem</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              India's Textile Waste Crisis
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Every year, India generates around{" "}
                <strong className="text-foreground">
                  7 to 7.8 million tonnes
                </strong>{" "}
                of textile waste. Delhi alone contributes{" "}
                <strong className="text-foreground">
                  5 lakh tonnes annually
                </strong>{" "}
                — a major portion coming from discarded school uniforms and
                tailoring scraps that still have years of usable life left.
              </p>
              <p>
                Instead of being reused, most of this fabric is burned or buried
                — harming the environment and adding pressure to already
                overflowing landfills. There is{" "}
                <strong className="text-foreground">
                  no organized recycling system
                </strong>{" "}
                for textiles in schools or tailoring units.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
              {[
                {
                  value: "7.8M",
                  label: "Tonnes of textile waste yearly in India",
                  icon: Package,
                },
                {
                  value: "5L+",
                  label: "Tonnes from Delhi alone annually",
                  icon: Target,
                },
                {
                  value: "0",
                  label: "Organized recycling systems in schools",
                  icon: Recycle,
                },
              ].map(({ value, label, icon: Icon }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-card border border-border rounded-xl p-5 text-center"
                  data-ocid={`about.problem_stat.${i + 1}`}
                >
                  <Icon className="h-6 w-6 text-secondary mx-auto mb-2" />
                  <p className="font-display text-2xl font-bold text-foreground">
                    {value}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">{label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution */}
      <section
        className="bg-background py-16"
        data-ocid="about.solution_section"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-label text-primary mb-3">Our Solution</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A Complete Circular Textile Service
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              We collect discarded school uniforms and fabric waste from
              tailoring units before they reach landfills. Through a structured,
              professional process, we transform this waste into{" "}
              <strong className="text-foreground">
                mops, quilts, soft toys, wall hangings, bags, cushion covers,
                aprons, and tents
              </strong>{" "}
              — high-quality, market-ready products sold at affordable prices.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              We partner with schools and tailoring shops to build a{" "}
              <strong className="text-foreground">closed-loop system</strong>:
              schools hand over old uniforms at the end of each academic year,
              tailors contribute daily fabric scraps, and finished products are
              sold back to schools, households, and local markets — creating a
              true circular economy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Process — 8 Steps */}
      <section className="bg-muted/40 py-16" data-ocid="about.process_section">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-3">How it works</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Our 8-Step Process
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg mx-auto text-sm">
              Every piece of discarded fabric goes through a structured
              transformation before becoming a market-ready product.
            </p>
          </motion.div>
          <div className="relative max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {PROCESS_STEPS.map((s, index) => (
                <motion.div
                  key={s.step}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.07 }}
                  className="flex gap-4 items-start bg-card border border-border rounded-xl p-5 shadow-xs"
                  data-ocid={`about.process_step.${s.step}`}
                >
                  <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0 font-display font-bold text-primary-foreground text-sm">
                    {s.step}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{s.emoji}</span>
                      <p className="font-semibold text-foreground">{s.label}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {s.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Model */}
      <section
        className="bg-background py-16"
        data-ocid="about.partnership_section"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-3">Collaboration</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Partnership Model
            </h2>
            <p className="text-muted-foreground mt-2 max-w-xl mx-auto text-sm">
              We offer mutual value to every partner in our circular ecosystem.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
              data-ocid="about.partnership_schools"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Building2 className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg">
                  Schools
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Hand over old uniforms at year-end instead of discarding them",
                  "Receive eco-friendly recycled products at discounted rates",
                  'Earn "Green Partner" recognition for sustainability contributions',
                  "Support circular economy for students and communities",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-6 shadow-subtle"
              data-ocid="about.partnership_tailors"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center">
                  <Scissors className="h-5 w-5 text-secondary" />
                </div>
                <h3 className="font-display font-bold text-foreground text-lg">
                  Tailoring Shops
                </h3>
              </div>
              <ul className="space-y-3">
                {[
                  "Provide leftover fabric scraps generated daily",
                  "No more disposal fees for waste fabric",
                  "Get eco-friendly recycled products in return",
                  "Recognized as sustainable partners in the ecosystem",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Market Strategy */}
      <section className="bg-muted/40 py-16" data-ocid="about.market_section">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-3">Go-to-Market</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Market Strategy
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
            {[
              {
                icon: "🏙️",
                title: "Tier-2 City Focus",
                desc: "Schools, tailoring units, and local markets are closely connected — reducing logistics cost and increasing local impact.",
              },
              {
                icon: "🏫",
                title: "3,600 School Partners",
                desc: "Target 50% of Delhi's schools for uniform collection — a constant, scalable raw material supply throughout the year.",
              },
              {
                icon: "✂️",
                title: "~1 Lakh Tailoring Shops",
                desc: "Delhi's tailoring ecosystem generates daily fabric scraps with no structured disposal channel — a perfect supply partner.",
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-xl p-5 shadow-xs text-center"
                data-ocid={`about.market_pillar.${i + 1}`}
              >
                <p className="text-4xl mb-3">{item.icon}</p>
                <h3 className="font-display font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="bg-card border border-border rounded-2xl p-6 shadow-xs"
            data-ocid="about.scalability_phases"
          >
            <h3 className="font-display font-semibold text-foreground mb-4">
              Scaling Roadmap
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  phase: "Phase 1",
                  name: "Local Pilot",
                  desc: "Small tailoring units + scrap collection network",
                },
                {
                  phase: "Phase 2",
                  name: "City Expansion",
                  desc: "Institutional tie-ups — schools, corporates, hospitals",
                },
                {
                  phase: "Phase 3",
                  name: "Industrial Scale",
                  desc: "Dedicated manufacturing + automated sorting systems",
                },
              ].map(({ phase, name, desc }, i) => (
                <div
                  key={phase}
                  className="flex items-start gap-3"
                  data-ocid={`about.phase.${i + 1}`}
                >
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">
                    {i + 1}
                  </div>
                  <div>
                    <p className="text-xs text-label text-muted-foreground">
                      {phase}
                    </p>
                    <p className="font-semibold text-foreground text-sm">
                      {name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Financials */}
      <section
        className="bg-background py-16"
        data-ocid="about.financials_section"
      >
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-3">Unit Economics</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Strong Business Model
            </h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5 max-w-3xl mx-auto">
            {FINANCIALS.map(({ label, value, note, color }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-5 text-center shadow-xs"
                data-ocid={`about.financial_stat.${index + 1}`}
              >
                <TrendingUp className={`h-5 w-5 mx-auto mb-2 ${color}`} />
                <p className={`font-display text-2xl font-bold ${color}`}>
                  {value}
                </p>
                <p className="text-xs font-semibold text-foreground mt-1">
                  {label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">{note}</p>
              </motion.div>
            ))}
          </div>

          {/* Revenue Projections */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 max-w-3xl mx-auto bg-muted/40 border border-border rounded-2xl p-6"
            data-ocid="about.revenue_projections"
          >
            <p className="font-semibold text-foreground mb-4">
              Delhi Market Revenue Projections
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                {
                  scenario: "Conservative",
                  revenue: "₹1.5 Cr",
                  profit: "₹1.05 Cr",
                  share: "0.5% market share",
                },
                {
                  scenario: "Base",
                  revenue: "₹8 Cr",
                  profit: "₹5.6 Cr",
                  share: "1% market share",
                },
                {
                  scenario: "Aggressive",
                  revenue: "₹30 Cr",
                  profit: "₹21 Cr",
                  share: "2% market share",
                },
              ].map(({ scenario, revenue, profit, share }, i) => (
                <div
                  key={scenario}
                  className="bg-card rounded-xl p-4 border border-border text-center"
                  data-ocid={`about.projection.${i + 1}`}
                >
                  <p className="text-xs text-label text-muted-foreground mb-1">
                    {scenario}
                  </p>
                  <p className="font-display text-xl font-bold text-primary">
                    {revenue}
                  </p>
                  <p className="text-xs text-muted-foreground">Revenue</p>
                  <p className="text-sm font-semibold text-secondary mt-1">
                    {profit} profit
                  </p>
                  <p className="text-xs text-muted-foreground">{share}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Impact */}
      <section className="bg-muted/40 py-16" data-ocid="about.impact_section">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <p className="text-label text-primary mb-3">Why it matters</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
              Eco-Friendly Impact
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {IMPACT_POINTS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 bg-card border border-border rounded-xl p-5 shadow-xs"
                data-ocid={`about.impact_point.${i + 1}`}
              >
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">{desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Investment Ask */}
      <section
        className="bg-primary py-16"
        data-ocid="about.investment_section"
      >
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-4"
          >
            <Users className="h-10 w-10 text-primary-foreground/70 mx-auto" />
            <h2 className="font-display text-3xl md:text-4xl font-bold text-primary-foreground">
              Investment Opportunity
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Seeking{" "}
              <strong className="text-primary-foreground">
                ₹20 lakh for 10% equity
              </strong>{" "}
              — valuing SOLVIRA at ₹2 crore.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
              {[
                { pct: "40%", use: "Production units" },
                { pct: "30%", use: "Collection logistics" },
                { pct: "20%", use: "Skilled labour" },
                { pct: "10%", use: "Branding & expansion" },
              ].map(({ pct, use }, i) => (
                <div
                  key={use}
                  className="bg-primary-foreground/10 rounded-xl p-4 text-center"
                  data-ocid={`about.fund_use.${i + 1}`}
                >
                  <p className="font-display text-2xl font-bold text-primary-foreground">
                    {pct}
                  </p>
                  <p className="text-xs text-primary-foreground/70 mt-1">
                    {use}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Quotes */}
      <section className="bg-background py-16" data-ocid="about.quotes_section">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <p className="text-label text-primary mb-2">Words We Live By</p>
            <h2 className="font-display text-2xl font-bold text-foreground">
              From Our Founders
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {QUOTES.map((quote) => (
              <motion.blockquote
                key={quote.author + quote.text.slice(0, 20)}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="bg-muted/40 border-l-4 border-secondary rounded-xl p-5 space-y-2"
                data-ocid={`about.quote.${QUOTES.indexOf(quote) + 1}`}
              >
                <p className="italic text-muted-foreground text-sm leading-relaxed">
                  {quote.text}
                </p>
                <p className="text-xs font-semibold text-secondary">
                  — {quote.author}
                </p>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-muted/40 py-14" data-ocid="about.cta_section">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-4">
          <Leaf className="h-8 w-8 text-primary mx-auto" />
          <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground">
            Join the Circular Economy
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            Every purchase supports a local artisan and diverts fabric from a
            landfill. Small choices, big impact.
          </p>
          <Link to="/store" data-ocid="about.shop_cta_button">
            <Button
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-semibold transition-smooth gap-2 mt-2"
            >
              Shop SOLVIRA Products
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
