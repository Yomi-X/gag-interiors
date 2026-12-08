
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ShoppingBag,
  Search,
} from "lucide-react";

const navigationLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Installation", href: "/installation" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-soft-grey bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          href="/"
          onClick={closeMenu}
          className="flex shrink-0 items-center gap-3"
          aria-label="GAG Interiors home"
        >
          <Image
            src="/images/brand/gag-interiors-concept.webp"
            alt="GAG Interiors concept logo"
            width={52}
            height={52}
            priority
            className="h-12 w-12 object-contain"
          />

          <span className="flex flex-col">
            <span className="font-heading text-lg font-extrabold tracking-tight text-forest">
              GAG INTERIORS
            </span>
            <span className="text-[9px] font-medium tracking-[0.18em] text-charcoal/60">
              INTERIOR & EXTERIOR FINISHING
            </span>
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-6 lg:flex xl:gap-8"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-charcoal transition-colors hover:text-forest"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/shop"
            aria-label="Browse product catalogue"
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-muted-green hover:text-forest"
          >
            <Search size={19} strokeWidth={1.8} />
          </Link>

          <Link
            href="/cart"
            aria-label="View shopping cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-muted-green hover:text-forest"
          >
            <ShoppingBag size={19} strokeWidth={1.8} />
          </Link>

          <Link
            href="/enquiry"
            className="rounded-lg bg-forest px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-forest/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            href="/cart"
            aria-label="View shopping cart"
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal hover:bg-muted-green"
          >
            <ShoppingBag size={20} strokeWidth={1.8} />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-full text-charcoal transition-colors hover:bg-muted-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-forest"
          >
            {isMenuOpen ? (
              <X size={23} strokeWidth={1.8} />
            ) : (
              <Menu size={23} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {isMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-soft-grey bg-white px-4 py-5 shadow-lg lg:hidden sm:px-6"
        >
          <div className="mx-auto flex max-w-7xl flex-col">
            {navigationLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="border-b border-soft-grey py-3 text-sm font-medium text-charcoal transition-colors hover:text-forest"
              >
                {link.label}
              </Link>
            ))}

            <Link
              href="/contact"
              onClick={closeMenu}
              className="border-b border-soft-grey py-3 text-sm font-medium text-charcoal transition-colors hover:text-forest"
            >
              Contact
            </Link>

            <Link
              href="/enquiry"
              onClick={closeMenu}
              className="mt-5 rounded-lg bg-forest px-5 py-3.5 text-center text-sm font-semibold text-white transition-colors hover:bg-forest/90"
            >
              Request a Quote
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
