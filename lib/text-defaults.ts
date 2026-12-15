// lib/text-defaults.ts
import { shopData } from "@/data/shop";

export const TEXT_DEFAULTS = {
  "store.name": shopData.name,
  "store.tagline": shopData.tagline, // use your real field name
  "store.phone": shopData.phone,
  "products.heading": "პროდუქცია",
  "products.loading": "პროდუქტები იტვირთება...",
  "products.error": "პროდუქტების ჩატვირთვა ვერ მოხერხდა",
  "products.errorHint": "სცადეთ გვერდის განახლება.",
  "products.empty": "პროდუქტები ჯერ არ არის",
  "product.orderButton": "შეკვეთა ზარით",
  "contact.callLabel": "დაგვირეკეთ",
  "contact.addressLabel": "მისამართი",
  "contact.address": "თბილისი, ქუჩის სახელი 1",
  "contact.hoursLabel": "სამუშაო საათები",
  "contact.hours": "ყოველდღე 10:00 - 19:00",
  "mobile.callButton": "დარეკვა:",
  "product.noPhoto": "ფოტო არ არის",
  "store.email": "info@example.com",
"contact.emailLabel": "ელფოსტა",
"contact.whatsappNote": "ნომერზე შეგიძლიათ მოგვწეროთ WhatsApp-ზეც",

} as const;

export type TextKey = keyof typeof TEXT_DEFAULTS;