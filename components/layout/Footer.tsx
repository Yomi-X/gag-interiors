
import Image from "next/image";
import Link from "next/link";

const productCategories = [
  { label: "Artificial Grass", href: "/products/category/artificial-grass" },
  { label: "Flooring", href: "/products/category/flooring" },
  { label: "Wall Panels & Marble Sheets", href: "/products/category/wall-panels" },
  { label: "Wallpapers", href: "/products/category/wallpapers" },
  { label: "Artificial Greenery", href: "/products/category/artificial-greenery" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Wholesale", href: "/wholesale" },
  { label: "Installation", href: "/installation" },
  { label: "Projects", href: "/projects" },
  { label: "About Us", href: "/about" },
];

export default function Footer() {
  return (
    <footer className="mt-auto bg-forest text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-16 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Brand identity */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              aria-label="GAG Interiors home"
              className="inline-flex items-center gap-3"
            >
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-white p-1.5">
                <Image
                  src="/images/brand/gag-interiors-concept.webp"
                  alt="GAG Interiors concept logo"
                  width={52}
                  height={52}
                  className="h-full w-full object-contain"
                />
              </span>

              <span className="flex flex-col">
                <span className="font-heading text-lg font-extrabold tracking-tight">
                  GAG INTERIORS
                </span>
                <span className="text-[9px] font-medium tracking-[0.16em] text-white/65">
                  INTERIOR & EXTERIOR FINISHING
                </span>
              </span>
            </Link>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Explore interior and exterior finishing materials for residential
              and commercial spaces.
            </p>
          </div>

          {/* Product categories */}
          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide">
              Product Categories
            </h2>

            <ul className="mt-5 space-y-3">
              {productCategories.map((category) => (
                <li key={category.href}>
                  <Link
                    href={category.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {category.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide">
              Quick Links
            </h2>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h2 className="font-heading text-sm font-bold tracking-wide">
              Get in Touch
            </h2>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/70">
              Have a product enquiry, wholesale request or installation
              question? We'd be happy to hear from you.
            </p>

            <Link
              href="/contact"
              className="mt-5 inline-flex items-center rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold transition-colors hover:border-white hover:bg-white hover:text-forest"
            >
              Contact Us
            </Link>

            <Link
              href="/enquiry"
              className="mt-3 block text-sm text-white/70 transition-colors hover:text-white"
            >
              Submit an Enquiry →
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 GAG Interiors Ltd. All rights reserved.
          </p>

          <p>
            Digital experience by{" "}
            <span className="font-semibold text-white/85">faY0Tech</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
