import type { Metadata } from "next";
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from "next/font/google";
import "./globals.css";
import { QueryProvider } from "@/providers";
import { Toaster } from "react-hot-toast";

const sans = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-sans",
});

const serif = Noto_Serif_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-serif",
});

const SITE_NAME = "Voicell";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
const DESCRIPTION = "მარტივი და ხარისხიანი პროდუქცია. დაგვირეკეთ და შეუკვეთეთ.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ონლაინ მაღაზია`,
    template: `%s | ${SITE_NAME}`,
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ka_GE",
    siteName: SITE_NAME,
    title: SITE_NAME,
    description: DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_NAME,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: SITE_NAME,
    description: DESCRIPTION,
    url: SITE_URL,
  };

  return (
    <html
      lang="ka"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <QueryProvider>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 3500,
              className:
                "!rounded-[10px] !border !border-[#e3e6ec] !bg-white !text-[14px] !text-[#12161f] !shadow-lg dark:!border-[#243044] dark:!bg-[#141a25] dark:!text-[#eef1f6]",
              success: {
                iconTheme: { primary: "#16a34a", secondary: "#fff" },
              },
              error: {
                iconTheme: { primary: "#d4202e", secondary: "#fff" },
              },
            }}
          />
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}0