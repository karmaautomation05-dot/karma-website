import type { Metadata } from "next"
import { Manrope } from "next/font/google"
import "./globals.css"
import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ParticlesClient from "@/components/ParticlesClient"

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
})

export const metadata: Metadata = {
  title: "Karma Automation",
  description:
    "Full-spectrum web development, AI automation, and system integration company in Kanpur, India — building digital solutions for ambitious brands.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "96x96", type: "image/x-icon" },
      { url: "/karmafavicon.png", sizes: "96x96", type: "image/png" },
      { url: "/karmafavicon.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/karmafavicon.png",
  },
  openGraph: {
    title: "Karma Automation",
    description:
      "Full-spectrum web development, AI automation, and system integration company in Kanpur, India.",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${manrope.variable}`}>
      <body className="antialiased" style={{ backgroundColor: '#050505' }}>
        <ParticlesClient>
          <Header />
          <main>{children}</main>
          <Footer />
        </ParticlesClient>
      </body>
    </html>
  )
}
