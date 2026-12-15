"use client";

import Editable from "@/components/Editable";
import { useText } from "@/hooks/use-texts";

export default function ShopInfo() {
  const phone = useText("store.phone");
  const email = useText("store.email");
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, "")}`;

  return (
    <section className="mb-12 flex flex-wrap items-start justify-between gap-6 rounded-[20px] border border-line bg-card p-6">
      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">
          <Editable k="contact.callLabel" />
        </span>
        <a
          href={`tel:${phone.replace(/[^\d+]/g, "")}`}
          className="mt-1 block font-serif text-2xl font-bold text-acc"
        >
          <Editable k="store.phone" />
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 block text-sm text-muted hover:text-ink"
        >
          <Editable k="contact.whatsappNote" />
        </a>
      </div>

      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">
          <Editable k="contact.emailLabel" />
        </span>
        <a href={`mailto:${email}`} className="mt-1 block font-medium text-acc">
          <Editable k="store.email" />
        </a>
      </div>

      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">
          <Editable k="contact.addressLabel" />
        </span>
        <p className="mt-1 font-medium">
          <Editable k="contact.address" />
        </p>
      </div>

      <div className="min-w-[200px]">
        <span className="block text-sm font-semibold text-muted">
          <Editable k="contact.hoursLabel" />
        </span>
        <p className="mt-1 font-medium">
          <Editable k="contact.hours" />
        </p>
      </div>
    </section>
  );
}