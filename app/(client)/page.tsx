"use client";

import { Loader2, MessageCircle, Package, X } from "lucide-react";
import ShopHeader from "@/components/ShopHeader";
import ProductCard from "@/components/ProductCard";
import ShopInfo from "@/components/ShopInfo";
import ShopFooter from "@/components/ShopFooter";
import Editable from "@/components/Editable";
import { useGetProducts } from "@/hooks/use-get-products";
import { Product } from "@/types/shop";
import { useText } from "@/hooks/use-texts";

export default function Home() {
  const { data, isLoading, isError } = useGetProducts();
  const phone = useText("store.phone");

  const products: Product[] = (data ?? []).map((p: Product) => ({
    id: p.id,
    name: p.name,
    description: p.description,
    price: Number(p.price),
    imageUrl: p.imageUrl,
    imageAlt: p.imageAlt || p.name,
  }));

  return (
    <div className="min-h-screen pb-20 sm:pb-0">
      <ShopHeader />

      <main className="mx-auto max-w-[1100px] px-5">
        <section className="py-9">
          <h2 className="mb-6 font-serif text-2xl font-bold sm:text-3xl">
            <Editable k="products.heading" />
          </h2>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Loader2 size={28} className="mb-4 animate-spin text-acc" />
              <p className="text-sm text-gray-500">
                <Editable k="products.loading" />
              </p>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                <X size={23} />
              </div>
              <h3 className="font-semibold">
                <Editable k="products.error" />
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                <Editable k="products.errorHint" />
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-acc/10 text-acc">
                <Package size={23} />
              </div>
              <h3 className="font-semibold">
                <Editable k="products.empty" />
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </section>

        <ShopInfo />
      </main>

      <ShopFooter />

      <div className="fixed inset-x-0 bottom-0 z-30 flex gap-2 border-t border-line bg-card p-3 sm:hidden">
        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          className="flex flex-1 justify-center rounded-full bg-acc px-5 py-3 font-bold text-acc-ink"
        >
          <Editable k="mobile.callButton" />
          &nbsp;
          <Editable k="store.phone" />
        </a>
        <a
          href={`https://wa.me/${phone.replace(/\D/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp"
          className="flex items-center justify-center rounded-full border border-line px-4 text-ink"
        >
          <MessageCircle size={22} />
        </a>
      </div>
    </div>
  );
}