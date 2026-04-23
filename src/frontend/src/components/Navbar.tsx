import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "@tanstack/react-router";
import { Leaf, Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { useCartStore } from "../store/cart";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/store", label: "Store" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { toggleCart, totalItems } = useCartStore();
  const count = totalItems();
  const location = useLocation();

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-subtle"
      data-ocid="navbar"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-display text-2xl font-bold text-foreground tracking-tight"
          data-ocid="navbar.logo_link"
        >
          SOLVIRA
          <Leaf className="h-5 w-5 text-primary" />
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm font-medium transition-colors duration-200 hover:text-primary relative group ${
                location.pathname === link.to
                  ? "text-primary"
                  : "text-foreground"
              }`}
              data-ocid={`navbar.${link.label.toLowerCase()}_link`}
            >
              {link.label}
              <span
                className={`absolute -bottom-0.5 left-0 h-0.5 bg-secondary transition-all duration-200 ${location.pathname === link.to ? "w-full" : "w-0 group-hover:w-full"}`}
              />
            </Link>
          ))}
        </nav>

        {/* Cart + Mobile Menu */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="relative transition-smooth"
            onClick={toggleCart}
            aria-label={`Open cart, ${count} items`}
            data-ocid="navbar.cart_button"
          >
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <Badge className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs bg-secondary text-secondary-foreground border-0">
                {count > 99 ? "99+" : count}
              </Badge>
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            data-ocid="navbar.mobile_menu_toggle"
          >
            {menuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      {menuOpen && (
        <nav
          className="md:hidden bg-card border-t border-border px-4 py-4 flex flex-col gap-3"
          aria-label="Mobile navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-base font-medium py-2 transition-colors duration-200 hover:text-primary ${
                location.pathname === link.to
                  ? "text-primary"
                  : "text-foreground"
              }`}
              onClick={() => setMenuOpen(false)}
              data-ocid={`navbar.mobile.${link.label.toLowerCase()}_link`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
