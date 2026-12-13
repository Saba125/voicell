import { shopData } from "@/data/shop";
import ShopHeader from "@/components/ShopHeader";
import ProductCard from "@/components/ProductCard";
import ShopInfo from "@/components/ShopInfo";
import ShopFooter from "@/components/ShopFooter";

export default function Home() {
  const shop = shopData;

  return (
    <div className="min-h-screen pb-20 sm:pb-0">
      <ShopHeader shop={shop} />

      <main className="mx-auto max-w-[1100px] px-5">
        <section className="py-9">
          <h2 className="mb-6 font-serif text-2xl font-bold sm:text-3xl">პროდუქცია</h2>

          <div className="grid grid-cols-1 gap-6 pb-12 sm:grid-cols-2 lg:grid-cols-3">
            {shop.products.map((product) => (
              <ProductCard key={product.id} product={product} phone={shop.phone} />
            ))}
          </div>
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