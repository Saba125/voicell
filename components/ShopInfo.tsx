import { Shop } from "@/types/shop";

export default function ShopInfo({ shop }: { shop: Shop }) {
  return (
    <section className="mb-12 flex flex-wrap items-center justify-between gap-6 rounded-[20px] border border-line bg-card p-6">
      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">დაგვირეკეთ</span>
        <a
          href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}
          className="mt-1 block font-serif text-2xl font-bold text-acc"
        >
          {shop.phone}
        </a>
      </div>

      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">მისამართი</span>
        <p className="mt-1 font-medium">{shop.address}</p>
      </div>

      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">სამუშაო საათები</span>
        <p className="mt-1 font-medium">{shop.hours}</p>
      </div>
    </section>
  );
}