"use client";

import { Loader2 } from "lucide-react";
import { useSignIn } from "@/hooks/use-auth";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";
import Editable from "@/components/Editable";

export default function ShopFooter() {
  const [isOpen, setIsOpen] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const { mutate: auth, isPending } = useSignIn();
  const router = useRouter();
  const qc = useQueryClient();

  function closeModal() {
    if (isPending) return;
    setIsOpen(false);
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (isPending) return;

    if (!pin.trim()) {
      setError("გთხოვთ შეიყვანოთ PIN კოდი");
      return;
    }

    auth(
      { pin },
      {
        onSuccess: () => {
          qc.invalidateQueries({ queryKey: ["admin-me"] });
          setPin("");
          setError("");
          setIsOpen(false);
          router.push("/admin");
        },
        onError: () => {
          setError("PIN კოდი არასწორია");
        },
      }
    );
  }

  return (
    <>
      <footer className="pt-5 pb-24 text-sm text-muted sm:pb-10">
        <div className="mx-auto flex max-w-[1100px] flex-wrap justify-between gap-3 px-5">
          <span>
            © <Editable k="store.name" /> · ვებსაიტი შექმნილია JEWEB-ის მიერ
          </span>

          <button
            onClick={() => {
              setPin("");
              setError("");
              setIsOpen(true);
            }}
            className="cursor-pointer rounded-full border border-line bg-card px-4 py-2 text-xs font-medium text-muted transition-all duration-200 hover:border-acc hover:bg-soft hover:text-ink active:scale-95"
          >
            ავტორიზაცია
          </button>
        </div>
      </footer>

      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-5 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-title"
            className="w-full max-w-[400px] rounded-2xl border border-line bg-card p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="login-title" className="font-serif text-xl font-bold text-ink">
              მფლობელის შესვლა
            </h2>

            <p className="mt-2 text-sm text-muted">
              შეიყვანეთ PIN კოდი ავტორიზაციისთვის.
            </p>

            <form onSubmit={handleSubmit}>
              <input
                type="password"
                inputMode="numeric"
                maxLength={8}
                autoFocus
                disabled={isPending}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError("");
                }}
                placeholder="PIN კოდი"
                className="mt-5 w-full rounded-xl border border-line bg-bg px-4 py-3 text-ink outline-none focus:border-acc disabled:opacity-50"
              />

              <p className="mt-2 min-h-5 text-sm text-bad">{error}</p>

              <div className="mt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isPending}
                  className="rounded-full border border-line px-5 py-2.5 text-sm text-ink hover:bg-soft disabled:opacity-50"
                >
                  გაუქმება
                </button>

                <button
                  type="submit"
                  disabled={isPending}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-acc px-5 py-2.5 text-sm font-bold text-acc-ink hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isPending && <Loader2 size={16} className="animate-spin" />}
                  {isPending ? "მიმდინარეობს..." : "შესვლა"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}