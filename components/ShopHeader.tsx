"use client";

import Editable from "@/components/Editable";
import { useText } from "@/hooks/use-texts";

export default function ShopHeader() {
  const phone = useText("store.phone");

  return (
    <header className="border-b border-line bg-card">
      <div className="mx-auto max-w-[1100px] px-5">
        <div className="flex flex-wrap items-center justify-between gap-4 py-5">
          <h1 className="font-serif text-2xl font-bold sm:text-[28px]">
            <Editable k="store.name" />
          </h1>

          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            className="rounded-full bg-acc px-5 py-3 font-bold text-acc-ink transition hover:brightness-110"
          >
            <Editable k="store.phone" />
          </a>
        </div>

        <p className="max-w-2xl pb-5 text-base text-muted">
          <Editable k="store.tagline" multiline />
        </p>
      </div>
    </header>
  );
}