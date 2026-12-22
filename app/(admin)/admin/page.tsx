"use client"

import { useEffect, useState } from "react"
import { ImagePlus, X, Pencil, Plus, Package, Loader2, Trash2, KeyRound } from "lucide-react"
import { useChangePin } from "@/hooks/use-change-pin"
import toast from "react-hot-toast"
import { useAddProduct } from "@/hooks/use-add-product"
import { useGetProducts } from "@/hooks/use-get-products"
import { useEditProduct } from "@/hooks/use-edit-product"
import Link from "next/link"
import { useDeleteProduct } from "@/hooks/use-delete-product"

type Product = {
  id: string
  name: string
  description: string
  price: string | number
  imageUrl: string
  imageAlt: string | null
  createdAt?: string
  updatedAt?: string
}

type ProductForm = {
  name: string
  desc: string
  price: string
}

export default function AdminPage() {
  const { mutate: addProduct, isPending: isAdding } = useAddProduct()

  const { data: productData, isLoading, isError } = useGetProducts()

  const products: Product[] = productData ?? []

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // Edit mutation - product ID is passed when calling mutate
  const { mutate: editProduct, isPending: isEditing } = useEditProduct()

  // Delete mutation
  const { mutate: deleteProduct, isPending: isDeleting } = useDeleteProduct()
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)

  // Change PIN
  const { mutate: changePin, isPending: isChangingPin } = useChangePin()
  const [isPinModalOpen, setIsPinModalOpen] = useState(false)
  const [pinForm, setPinForm] = useState({ existingPin: "", newPin: "" })

  const isSubmitting = isAdding || isEditing

  const [form, setForm] = useState<ProductForm>({
    name: "",
    desc: "",
    price: "",
  })

  const [imageFile, setImageFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState("")

  const inputClass =
    "w-full rounded-xl border border-line bg-card px-4 py-3 text-sm outline-none transition placeholder:text-gray-400 focus:border-acc"

  useEffect(() => {
    return () => {
      if (imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingProduct(null)
    setImageFile(null)
    setImagePreview("")
  }

  const openAddModal = () => {
    setEditingProduct(null)

    setForm({
      name: "",
      desc: "",
      price: "",
    })

    setImageFile(null)
    setImagePreview("")
    setIsModalOpen(true)
  }

  const openEditModal = (product: Product) => {
    setEditingProduct(product)

    setForm({
      name: product.name,
      desc: product.description,
      price: String(product.price),
    })

    setImageFile(null)
    setImagePreview(product.imageUrl)
    setIsModalOpen(true)
  }

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]

    if (!file) return

    if (!["image/png", "image/jpeg", "image/webp"].includes(file.type)) {
      toast.error("გთხოვთ აირჩიოთ PNG, JPG ან WEBP სურათი")
      e.target.value = ""
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("სურათის მაქსიმალური ზომაა 5MB")
      e.target.value = ""
      return
    }

    const preview = URL.createObjectURL(file)

    setImageFile(file)
    setImagePreview(preview)

    e.target.value = ""
  }

  const removeImage = () => {
    setImageFile(null)
    setImagePreview("")
  }

  const confirmDelete = () => {
    if (!deletingProduct) return

    deleteProduct({id: deletingProduct.id})
    setDeletingProduct(null)
  }

  const closePinModal = () => {
    if (isChangingPin) return
    setIsPinModalOpen(false)
    setPinForm({ existingPin: "", newPin: "" })
  }

  const onChangePin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (isChangingPin) return

    const { existingPin, newPin } = pinForm

    if (!/^\d+$/.test(existingPin) || !/^\d+$/.test(newPin)) {
      toast.error("PIN უნდა შედგებოდეს მხოლოდ ციფრებისგან")
      return
    }

    if (existingPin === newPin) {
      toast.error("ახალი PIN უნდა განსხვავდებოდეს არსებულისგან")
      return
    }

    changePin(
      {
        existingPin: Number(existingPin),
        newPin: Number(newPin),
      },
      {
        onSuccess: () => {
          setIsPinModalOpen(false)
          setPinForm({ existingPin: "", newPin: "" })
        },
      }
    )
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (isSubmitting) return

    if (!editingProduct && !imageFile) {
      toast.error("გთხოვთ ატვირთოთ პროდუქტის სურათი")
      return
    }

    const price = Number(form.price)

    if (!Number.isFinite(price) || price < 0 || !form.price.trim()) {
      toast.error("გთხოვთ მიუთითოთ სწორი ფასი")
      return
    }

    if (!form.name.trim() || !form.desc.trim()) {
      toast.error("გთხოვთ შეავსოთ ყველა ველი")
      return
    }

    const formData = new FormData()

    formData.append("name", form.name.trim())
    formData.append("desc", form.desc.trim())
    formData.append("price", String(price))

    if (imageFile) {
      formData.append("image", imageFile)
    }
    if (editingProduct) {
      formData.append("id", editingProduct.id)
    }

    // EDIT PRODUCT
    if (editingProduct) {
      editProduct(formData, {
        onSuccess: () => {
          toast.success("პროდუქტი წარმატებით განახლდა")
          closeModal()
        },
        onError: (error) => {
          console.error(error)
          toast.error("პროდუქტის განახლება ვერ მოხერხდა")
        },
      })

      return
    }

    // ADD PRODUCT
    addProduct(formData, {
      onSuccess: () => {
        closeModal()
      },
      onError: (error) => {
        console.error(error)
        toast.error("პროდუქტის დამატება ვერ მოხერხდა")
      },
    })
  }

  return (
    <div className="min-h-screen pb-20 sm:pb-0">
      <main className="mx-auto max-w-[1100px] px-5">

        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 py-9">
          <div>
            <p className="mb-1 text-sm text-gray-500">ადმინისტრირება</p>

            <h1 className="font-serif text-2xl font-bold sm:text-3xl">
              მართვის პანელი
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setIsPinModalOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-medium transition hover:opacity-70"
            >
              <KeyRound size={15} />
              PIN-ის შეცვლა
            </button>

            <Link
              href="/"
              className="rounded-full border border-line bg-card px-4 py-2 text-sm font-medium transition hover:opacity-70"
            >
              მაღაზიაზე დაბრუნება
            </Link>
          </div>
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
              <p className="mb-3 text-sm text-gray-500">{item.label}</p>
              <p className="text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </section>

        {/* Products */}
        <section className="py-5">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-serif text-2xl font-bold">პროდუქცია</h2>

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

            {/* Loading */}
            {isLoading ? (
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <Loader2 size={28} className="mb-4 animate-spin text-acc" />
                <h3 className="font-semibold">პროდუქტები იტვირთება...</h3>
                <p className="mt-2 text-sm text-gray-500">გთხოვთ დაელოდოთ</p>
              </div>
            ) : isError ? (
              /* Error */
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                  <X size={23} />
                </div>

                <h3 className="font-semibold">
                  პროდუქტების ჩატვირთვა ვერ მოხერხდა
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  დაფიქსირდა შეცდომა. სცადეთ მოგვიანებით.
                </p>
              </div>
            ) : products.length === 0 ? (
              /* Empty */
              <div className="flex flex-col items-center justify-center px-5 py-16 text-center">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-acc/10 text-acc">
                  <Package size={23} />
                </div>

                <h3 className="font-semibold">პროდუქტები ჯერ არ არის</h3>

                <p className="mt-2 max-w-sm text-sm text-gray-500">
                  დაამატეთ პირველი პროდუქტი და ის ავტომატურად გამოჩნდება თქვენს
                  მაღაზიაში.
                </p>
              </div>
            ) : (
              /* Product List */
              <div className="divide-y divide-line">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-4 p-4 transition hover:bg-black/[0.015]"
                  >
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.imageAlt || product.name}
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
                        {product.description}
                      </p>

                      <p className="mt-1 text-sm font-bold">
                        {Number(product.price).toFixed(2)} ₾
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        onClick={() => openEditModal(product)}
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold transition hover:border-acc hover:bg-acc/10 hover:text-acc"
                      >
                        <Pencil size={13} />
                        <span className="hidden sm:inline">რედაქტირება</span>
                      </button>

                      <button
                        onClick={() => setDeletingProduct(product)}
                        aria-label="წაშლა"
                        className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-xs font-semibold text-red-500 transition hover:border-red-500 hover:bg-red-500/10"
                      >
                        <Trash2 size={13} />
                        <span className="hidden sm:inline">წაშლა</span>
                      </button>
                    </div>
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
            if (e.target === e.currentTarget && !isSubmitting) {
              closeModal()
            }
          }}
        >
          <div className="my-auto w-full max-w-lg rounded-2xl border border-line bg-card p-6 shadow-xl sm:p-8">

            {/* Modal Header */}
            <div className="mb-7 flex items-start justify-between">
              <div>
                <h2 className="font-serif text-2xl font-bold">
                  {editingProduct ? "პროდუქტის რედაქტირება" : "ახალი პროდუქტი"}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  შეავსეთ პროდუქტის ინფორმაცია
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                disabled={isSubmitting}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-gray-500 transition hover:border-acc hover:bg-acc/10 hover:text-acc disabled:opacity-50"
              >
                <X size={17} />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={onSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="mb-2 block text-sm font-medium">
                  პროდუქტის სახელი
                </label>

                <input
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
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
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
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
                      disabled={isSubmitting}
                      aria-label="სურათის წაშლა"
                      className="absolute right-3 top-3 grid size-8 place-items-center rounded-full bg-black/60 text-white transition hover:bg-red-600 disabled:opacity-50"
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
                  disabled={isSubmitting}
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
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="flex-1 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-acc hover:bg-acc/10 disabled:opacity-50"
                >
                  გაუქმება
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting || (!editingProduct && !imageFile)}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-acc px-5 py-3 text-sm font-bold text-acc-ink transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isSubmitting && (
                    <Loader2 size={16} className="animate-spin" />
                  )}

                  {isSubmitting
                    ? "იტვირთება..."
                    : editingProduct
                      ? "შენახვა"
                      : "დამატება"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirm Dialog */}
      {deletingProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget && !isDeleting) {
              setDeletingProduct(null)
            }
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-line bg-card p-6 shadow-xl">
            <h2 className="font-serif text-xl font-bold">პროდუქტის წაშლა</h2>

            <p className="mt-2 text-sm text-gray-500">
              დარწმუნებული ხართ, რომ გსურთ „{deletingProduct.name}“-ის წაშლა? ეს
              მოქმედება შეუქცევადია.
            </p>

            <div className="mt-6 flex gap-3">
              <button
                type="button"
                onClick={() => setDeletingProduct(null)}
                disabled={isDeleting}
                className="flex-1 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-acc hover:bg-acc/10 disabled:opacity-50"
              >
                გაუქმება
              </button>

              <button
                type="button"
                onClick={confirmDelete}
                disabled={isDeleting}
                className="flex flex-1 items-center justify-center gap-2 rounded-full bg-red-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-red-700 active:scale-95 disabled:opacity-50"
              >
                {isDeleting && <Loader2 size={16} className="animate-spin" />}
                წაშლა
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Change PIN Modal */}
      {isPinModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4 backdrop-blur-[2px]"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closePinModal()
          }}
        >
          <div className="w-full max-w-sm rounded-2xl border border-line bg-card p-6 shadow-xl">
            <div className="mb-6 flex items-start justify-between">
              <div>
                <h2 className="font-serif text-xl font-bold">PIN-ის შეცვლა</h2>
                <p className="mt-1 text-sm text-gray-500">
                  შეიყვანეთ არსებული და ახალი PIN
                </p>
              </div>

              <button
                type="button"
                onClick={closePinModal}
                disabled={isChangingPin}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-gray-500 transition hover:border-acc hover:bg-acc/10 hover:text-acc disabled:opacity-50"
              >
                <X size={17} />
              </button>
            </div>

            <form onSubmit={onChangePin} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-medium">
                  არსებული PIN
                </label>
                <input
                  required
                  type="password"
                  inputMode="numeric"
                  autoComplete="current-password"
                  maxLength={12}
                  value={pinForm.existingPin}
                  onChange={(e) =>
                    setPinForm({
                      ...pinForm,
                      existingPin: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  placeholder="••••"
                  className={inputClass}
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium">
                  ახალი PIN
                </label>
                <input
                  required
                  type="password"
                  inputMode="numeric"
                  autoComplete="new-password"
                  maxLength={12}
                  value={pinForm.newPin}
                  onChange={(e) =>
                    setPinForm({
                      ...pinForm,
                      newPin: e.target.value.replace(/\D/g, ""),
                    })
                  }
                  placeholder="••••"
                  className={inputClass}
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={closePinModal}
                  disabled={isChangingPin}
                  className="flex-1 rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-acc hover:bg-acc/10 disabled:opacity-50"
                >
                  გაუქმება
                </button>

                <button
                  type="submit"
                  disabled={
                    isChangingPin || !pinForm.existingPin || !pinForm.newPin
                  }
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-acc px-5 py-3 text-sm font-bold text-acc-ink transition hover:opacity-90 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isChangingPin && (
                    <Loader2 size={16} className="animate-spin" />
                  )}
                  შენახვა
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}       