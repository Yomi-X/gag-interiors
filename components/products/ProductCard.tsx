
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type ProductCardProps = {
  name: string;
  category: string;
  image: string;
  slug: string;
  price?: string;
  badge?: string;
};

export default function ProductCard({
  name,
  category,
  image,
  slug,
  price,
  badge,
}: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-2xl border border-soft-grey bg-white transition-shadow duration-300 hover:shadow-lg">
      {/* Product image */}
      <Link
        href={`/products/${slug}`}
        className="relative block aspect-[4/3] overflow-hidden bg-muted-green"
        aria-label={`View ${name}`}
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {badge && (
          <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-forest shadow-sm">
            {badge}
          </span>
        )}
      </Link>

      {/* Product information */}
      <div className="p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-forest/70">
          {category}
        </p>

        <div className="mt-2 flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-bold leading-snug text-charcoal">
            {name}
          </h3>

          <Link
            href={`/products/${slug}`}
            aria-label={`View details for ${name}`}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-soft-grey text-charcoal transition-colors hover:border-forest hover:bg-forest hover:text-white"
          >
            <ArrowUpRight size={18} />
          </Link>
        </div>

        <div className="mt-4 border-t border-soft-grey pt-4">
          {price ? (
            <p className="font-heading text-sm font-bold text-charcoal">
              {price}
            </p>
          ) : (
            <p className="text-sm font-semibold text-forest">
              Request a Quote
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
