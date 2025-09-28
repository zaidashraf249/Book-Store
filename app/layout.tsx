import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { SWRProvider } from "@/lib/swr-provider"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Product Data Explorer - World of Books",
  description:
    "Explore and discover books from the World of Books collection with our comprehensive product data platform.",
  keywords: ["books", "world of books", "product data", "book explorer", "literature"],
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="font-sans">
        <SWRProvider>{children}</SWRProvider>
      </body>
    </html>
  )
}
