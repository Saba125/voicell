
"use client";

import { useEffect, useState } from "react";
import { ImagePlus, X, Pencil, Plus, Package } from "lucide-react";

type Product = {
  id: number;
  name: string;
  desc: string;
  price: number;
  img: string;
};

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [form, setForm] = useState({
    name: "",
    desc: "",
    price: "",
  });

  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");

  const inputClass =
    "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-acc";

  // Clean up temporary image previews
  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // Open add modal
  const openAddModal = () => {
    setEditingProduct(null);
    setForm({
      name: "",
      desc: "",
      price: "",
    });
    setImageFile(null);
    setImagePreview("");
    setIsModalOpen(true);
  };

  // Open edit modal
  const openEditModal = (product: Product) => {
    setEditingProduct(product);

    setForm({
      name: product.name,
      desc: product.desc,
      price: String(product.price),
    });

    setImageFile(null);
    setImagePreview(product.img);

    setIsModalOpen(true);
  };

  // Handle image selection
  const handleImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) return;

    if (file.size > 5 * 1024 * 1024) {
      alert("სურათის მაქსიმალური ზომაა 5MB");
      e.target.value = "";
      return;
    }

    const preview = URL.createObjectURL(file);

    setImageFile(file);
    setImagePreview(preview);

    e.target.value = "";
  };

  // Remove selected image
  const removeImage = () => {
    setImageFile(null);
    setImagePreview("");
  };

  // Save product
  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const product: Product = {
      id: editingProduct?.id ?? Date.now(),
      name: form.name.trim(),
      desc: form.desc.trim(),
      price: Number(form.price),
      img: imagePreview,
    };

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [...prev, product]);
    }

    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen pb-20 sm:pb-0">
      <main className="mx-auto max-w-[1100px] px-5">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 py-9">
          <div>
            <p className="mb-1 text-sm text-gray-500">
              ადმინისტრირება
            </p>

            <h1 className="font-serif text-2xl font-bold sm:text-3xl">
              მართვის პანელი
            </h1>
          </div>

          <a
            href="/"
            className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium transition hover:opacity-70"
          >
            მაღაზიაზე დაბრუნება
          </a>
        </header>

        {/* Statistics */}
        <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              label: "პროდუქტები",
              value: products.length,
            },
            {
              label: "აქტიური პროდუქტები",
              value: products.length,
            },
            {
              label: "მაღაზიის სტატუსი",
              value: "აქტიური",
            },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-line bg-card p-5"
            >
              <p className="mb-3 text-sm text-gray-500">
                {item.label}
              </p>

              <p className="text-2xl font-bold">
                {item.value}
              </p>
            </div>
          ))}
        </section>

        {/* Products */}
        <section className="py-5">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl font-bold">
                პროდუქცია
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                მართეთ მაღაზიაში განთავსებული პროდუქტები
              </p>
            </div>

            <button
              onClick={openAddModal}
              className="inline-flex items-center gap-2 rounded-full bg-acc px-5 py-3 text-sm font-bold text-acc-ink transition hover:opacity-90 active:scale-95"
            >
              <Plus size={17} />
              პროდუქტის დამატება
            </button>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-card">
            {products.length === 0 ? (
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-acc/10 text-acc">
                  <Package size={23} />
                </div>

                <h3 className="font-semibold">
                  პროდუქტები ჯერ არ არის
                </h3>

                <p className="mt-2 max-w-sm text-sm text-gray-500">
                  დაამატეთ პირველი პროდუქტი და ის ავტომატურად გამოჩნდება
                  თქვენს მაღაზიაში.
                </p>
              </div>
            ) : (
              <div className="divide-y divide-line">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 transition hover:bg-black/[0.015]"
                  >
                    {product.img ? (
                      <img
                        src={product.img}
                        alt={product.name}
                        className="h-16 w-16 shrink-0 rounded-xl border border-line object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-acc/10 text-acc">
                        <ImagePlus size={22} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-semibold">
                        {product.name}
                      </h3>

                      <p className="mt-1 truncate text-xs text-gray-500">
                        {product.desc}
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {product.price.toFixed(2)} ₾
                      </p>
                    </div>

                    <button
                      onClick={() => openEditModal(product)}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition hover:bg-gray-50"
                    >
                      <Pencil size={13} />
                      <span className="hidden sm:inline">
                        რედაქტირება
                      </span>
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 border-t border-line py-5 text-sm text-gray-500">
          ადმინისტრირების პანელი
        </footer>
      </main>

      {/* Add / Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 px-4 py-6 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setIsModalOpen(false);
            }
          }}
        >
          <div className="my-auto w-full max-w-lg rounded-2xl border border-line bg-card p-6 shadow-xl sm:p-8">

            {/* Modal Header */}
            <div className="mb-7 flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold">
                  {editingProduct
                    ? "პროდუქტის რედაქტირება"
                    : "ახალი პროდუქტი"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  შეავსეთ პროდუქტის ინფორმაცია
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-gray-500 transition hover:bg-gray-100"
              >
                <X size={17} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSave} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  პროდუქტის სახელი
                </label>

                <input
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="მაგ. პროდუქტის სახელი"
                  className={inputClass}
                />
              </div>

              {/* Description */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  აღწერა
                </label>

                <textarea
                  required
                  maxLength={1000}
                  rows={3}
                  value={form.desc}
                  onChange={(e) =>
                    setForm({ ...form, desc: e.target.value })
                  }
                  placeholder="პროდუქტის აღწერა..."
                  className={`${inputClass} resize-none`}
                />
              </div>

              {/* Price */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  ფასი (₾)
                </label>

                <input
                  required
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={(e) =>
                    setForm({ ...form, price: e.target.value })
                  }
                  placeholder="0.00"
                  className={inputClass}
                />
              </div>

              {/* Image Upload */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  პროდუქტის სურათი
                </label>

                {imagePreview ? (
                  <div className="group relative overflow-hidden rounded-xl border border-line">
                    <img
                      src={imagePreview}
                      alt="Product preview"
                      className="h-52 w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={removeImage}
                      aria-label="სურათის წაშლა"
                      className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-black/60 text-white transition hover:bg-red-600"
                    >
                      <X size={16} />
                    </button>

                    <label
                      htmlFor="product-image"
                      className="absolute inset-x-3 bottom-3 cursor-pointer rounded-full bg-black/60 py-2 text-center text-xs font-semibold text-white transition hover:bg-black/80"
                    >
                      სურათის შეცვლა
                    </label>
                  </div>
                ) : (
                  <label
                    htmlFor="product-image"
                    className="flex h-44 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-line bg-card text-gray-500 transition hover:border-acc hover:text-acc"
                  >
                    <ImagePlus size={28} />

                    <span className="text-sm font-medium">
                      ატვირთეთ პროდუქტის სურათი
                    </span>

                    <span className="text-xs text-gray-400">
                      PNG, JPG ან WEBP · მაქს. 5MB
                    </span>
                  </label>
                )}

                <input
                  id="product-image"
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  className="sr-only"
                />

                {!imagePreview && (
                  <p className="mt-2 text-xs text-gray-400">
                    სურათი გამოჩნდება პროდუქტის გვერდზე.
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:bg-gray-50"
                >
                  გაუქმება
                </button>

                <button
                  type="submit"
                  disabled={!imagePreview}
                  className="flex-1 rounded-full bg-acc px-5 py-3 text-sm font-bold text-acc-ink transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {editingProduct ? "შენახვა" : "დამატება"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
