"use client";

import Image from "next/image";
import Editable from "@/components/Editable";
import { useText } from "@/hooks/use-texts";
import { Product } from "@/types/shop";

const formatPrice = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

export default function ProductCard({ product }: { product: Product }) {
  const phone = useText("store.phone");

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-card">
      <div className="relative aspect-square bg-soft">
        {product.imageUrl ? (
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted">
            <Editable k="product.noPhoto" />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4 sm:p-[18px]">
        <h3 className="text-lg font-bold">{product.name}</h3>

        <p className="flex-1 text-[15px] leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-2 flex items-center justify-between gap-3">
          <span className="font-serif text-2xl font-bold">
            {formatPrice(product.price)} ₾
          </span>

          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            className="rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-bg transition hover:opacity-85"
          >
            <Editable k="product.orderButton" />
          </a>
        </div>
      </div>
    </article>
  );
}