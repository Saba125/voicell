"use client";

import { Loader2, Package, X } from "lucide-react";
import { shopData } from "@/data/shop";
import ShopHeader from "@/components/ShopHeader";
import ProductCard from "@/components/ProductCard";
import ShopInfo from "@/components/ShopInfo";
import ShopFooter from "@/components/ShopFooter";
import { useGetProducts } from "@/hooks/use-get-products";
import { Product } from "@/types/shop";

export default function Home() {
  const shop = shopData;
  const { data, isLoading, isError } = useGetProducts();

  // API can return price as string and imageAlt as null, so normalize to the Product type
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
      <ShopHeader shop={shop} />

      <main className="mx-auto max-w-[1100px] px-5">
        <section className="py-9">
          <h2 className="mb-6 font-serif text-2xl font-bold sm:text-3xl">
            პროდუქცია
          </h2>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <Loader2 size={28} className="mb-4 animate-spin text-acc" />
              <p className="text-sm text-gray-500">პროდუქტები იტვირთება...</p>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                <X size={23} />
              </div>
              <h3 className="font-semibold">
                პროდუქტების ჩატვირთვა ვერ მოხერხდა
              </h3>
              <p className="mt-2 text-sm text-gray-500">
                სცადეთ გვერდის განახლება.
              </p>
            </div>
          ) : products.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-acc/10 text-acc">
                <Package size={23} />
              </div>
              <h3 className="font-semibold">პროდუქტები ჯერ არ არის</h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  phone={shop.phone}
                />
              ))}
            </div>
          )}
        </section>

        <ShopInfo shop={shop} />
      </main>

      <ShopFooter name={shop.name} />

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-card p-3 sm:hidden">
        <a
          href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}
          className="flex w-full justify-center rounded-full bg-acc px-5 py-3 font-bold text-acc-ink"
        >
          დარეკვა: {shop.phone}
        </a>
      </div>
    </div>
  );
}