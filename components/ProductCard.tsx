"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Editable from "@/components/Editable";
import { useText } from "@/hooks/use-texts";
import { Product } from "@/types/shop";

const formatPrice = (n: number) => (Number.isInteger(n) ? String(n) : n.toFixed(2));

export default function ProductCard({ product }: { product: Product }) {
  const phone = useText("store.phone");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  const toggleZoom = (e: React.MouseEvent<HTMLDivElement>) => {
    const box = e.currentTarget;
    const rect = box.getBoundingClientRect();
    // where the user tapped, from 0 to 1
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setZoomed(!zoomed);

    if (!zoomed) {
      // wait for the larger size to render, then center on the tapped point
      requestAnimationFrame(() => {
        box.scrollLeft = x * box.scrollWidth - box.clientWidth / 2;
        box.scrollTop = y * box.scrollHeight - box.clientHeight / 2;
      });
    }
  };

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
          onClose={() => setZoomed(false)}
          // open:flex, because a plain "flex" would show the dialog while closed
          className="m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-black/95 p-0 open:flex"
        >
          {/* tap to zoom in or out */}
          <div
            onClick={toggleZoom}
            className={`min-h-0 flex-1 overflow-auto ${zoomed ? "cursor-zoom-out" : "cursor-zoom-in"}`}
          >
            <div className={`relative ${zoomed ? "h-[250%] w-[250%]" : "h-full w-full"}`}>
              <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                unoptimized
                sizes="250vw"
                className="object-contain"
              />
            </div>
          </div>

          <div className="bg-card px-4 pb-4 pt-3 text-ink">
            <div className="mx-auto max-w-xl">
              <h2 className="text-lg font-bold">{product.name}</h2>
              {priceAndOrder}
            </div>
          </div>

          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
            className="absolute right-3 top-3 flex size-10 items-center justify-center rounded-full bg-white text-xl text-black"
          >
            ✕
          </button>
        </dialog>
      )}
    </article>
  );
}