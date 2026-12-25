
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ContactRound,
  Menu,
  X,
  ArrowRight,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const navigationLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "Why Us", href: "#why-us" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
  ];

  return (
    <header className="landing-navbar">
      <div className="landing-nav-container">
        {/* Brand Logo */}

        <Link href="/" className="landing-brand">
          <div className="landing-brand-icon">
            <ContactRound size={25} />
          </div>

          <span>
            VCard<span className="brand-highlight">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}

        <nav
          className="landing-nav-links"
          aria-label="Main navigation"
        >
          {navigationLinks.map((link) => (
            <a key={link.name} href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}

        <Link
          href="/create"
          className="landing-nav-button"
        >
          Get Started
          <ArrowRight size={17} />
        </Link>

        {/* Mobile Menu Button */}

        <button
          type="button"
          className="landing-mobile-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={
            menuOpen ? "Close menu" : "Open menu"
          }
          aria-expanded={menuOpen}
          aria-controls="landing-mobile-menu"
        >
          {menuOpen ? (
            <X size={26} />
          ) : (
            <Menu size={26} />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}

      {menuOpen && (
        <nav
          id="landing-mobile-menu"
          className="landing-mobile-menu"
          aria-label="Mobile navigation"
        >
          {navigationLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}

          <Link
            href="/create"
            className="landing-mobile-cta"
            onClick={() => setMenuOpen(false)}
          >
            Get Started
            <ArrowRight size={17} />
          </Link>
        </nav>
      )}
    </header>
  );
}
