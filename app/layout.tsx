
import type { Metadata } from "next"
import { Noto_Sans_Georgian, Noto_Serif_Georgian } from "next/font/google"
import "./globals.css"
import { QueryProvider } from "@/providers"
import { Toaster } from "react-hot-toast"

const sans = Noto_Sans_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-sans",
})

const serif = Noto_Serif_Georgian({
  subsets: ["georgian", "latin"],
  variable: "--font-noto-serif",
})

export const metadata: Metadata = {
  title: "Shop",
  description: "Online shop",
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="ka"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-bg font-sans text-ink">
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
  )
}
