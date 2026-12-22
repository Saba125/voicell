"use client";

import { useRef } from "react";
import Image from "next/image";
import Editable from "@/components/Editable";
import { useText } from "@/hooks/use-texts";
import { Product } from "@/types/shop";

const formatPrice = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

export default function ProductCard({ product }: { product: Product }) {
  const phone = useText("store.phone");
  const dialogRef = useRef<HTMLDialogElement>(null);

  const priceAndOrder = (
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
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] border border-line bg-card">
      <div className="relative aspect-square bg-soft">
        {product.imageUrl ? (
          <button
            type="button"
            onClick={() => dialogRef.current?.showModal()}
            aria-label={product.name}
            aria-haspopup="dialog"
            className="absolute inset-0 cursor-zoom-in focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-ink"
          >
            <Image
              src={product.imageUrl}
              alt={product.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover"
            />
          </button>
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

        {priceAndOrder}
      </div>

      {product.imageUrl && (
        <dialog
          ref={dialogRef}
          aria-label={product.name}
          // a click on the dimmed backdrop targets the dialog itself
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          className="m-auto max-h-[92dvh] w-[min(94vw,960px)] overflow-y-auto rounded-[20px] bg-card p-0 text-ink backdrop:bg-black/70"
        >
          <div className="relative grid md:grid-cols-[3fr_2fr]">
            {/* object-contain shows the whole photo, without cropping */}
            <div className="relative h-[55dvh] bg-soft md:h-[80dvh]">
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                unoptimized
                sizes="(max-width: 768px) 94vw, 576px"
                className="object-contain"
              />
            </div>

            <div className="flex flex-col justify-end gap-4 p-5 md:p-7">
              <h2 className="text-2xl font-bold">{product.name}</h2>
              <p className="whitespace-pre-line leading-relaxed text-muted">
                {product.description}
              </p>
              {priceAndOrder}
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close"
              className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-ink text-xl text-bg"
            >
              ✕
            </button>
          </div>
        </dialog>
      )}
    </article>
  );
}