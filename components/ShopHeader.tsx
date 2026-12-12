import { Shop } from "@/types/shop";

export default function ShopHeader({ shop }: { shop: Shop }) {
  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto max-w-[1100px] px-5">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <h1 className="font-serif text-2xl font-bold sm:text-[28px]">
            {shop.name}
          </h1>

          <a
            href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}
            className="rounded-full bg-acc px-5 py-3 font-bold text-acc-ink transition hover:brightness-110"
          >
            {shop.phone}
          </a>
        </div>

        <p className="max-w-2xl pb-5 text-base text-muted">{shop.tagline}</p>
      </div>
    </header>
  );
}