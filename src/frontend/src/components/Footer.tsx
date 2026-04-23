import { Heart, Leaf, Recycle } from "lucide-react";

export function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="bg-card border-t border-border" data-ocid="footer">
      <div className="container mx-auto px-4 md:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Brand */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl font-bold text-foreground">
                SOLVIRA
              </span>
              <Leaf className="h-5 w-5 text-primary" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Where waste becomes worth. Transforming India's textile waste into
              purposeful, eco-friendly products.
            </p>
            <p className="text-xs text-muted-foreground italic">
              "Sustainability is not a choice — it is a responsibility."
            </p>
          </div>

          {/* Mission Pillars */}
          <div className="space-y-3">
            <p className="font-semibold text-sm text-foreground tracking-wide uppercase">
              Our Mission
            </p>
            <div className="flex flex-col gap-2.5">
              {[
                { icon: Recycle, text: "Divert textile waste from landfills" },
                { icon: Leaf, text: "Promote sustainable circular economy" },
                { icon: Heart, text: "Create local employment opportunities" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="flex items-center gap-2.5 text-sm text-muted-foreground"
                >
                  <Icon className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Products */}
          <div className="space-y-3">
            <p className="font-semibold text-sm text-foreground tracking-wide uppercase">
              Our Products
            </p>
            <div className="flex flex-wrap gap-2">
              {["Mops", "Soft Toys", "Wall Hangings", "Quilts", "Tents"].map(
                (p) => (
                  <span
                    key={p}
                    className="px-3 py-1 rounded-full bg-muted text-xs font-medium text-muted-foreground border border-border"
                  >
                    {p}
                  </span>
                ),
              )}
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Crafted from upcycled school uniforms &amp; tailor scraps. 100%
              circular.
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <p>
            © {year} SOLVIRA. Turning India's textile waste into sustainable
            opportunity.
          </p>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-primary transition-colors duration-200"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
