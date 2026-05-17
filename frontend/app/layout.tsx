import type { Metadata, Viewport } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import "./globals.css"
import { Toaster } from "@/components/ui/sonner"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
})

export const metadata: Metadata = {
  title: "SecureMe Password Generator | Create Strong & Unique Passwords",
  description:
    "Generate strong, secure, and unique passwords with SecureMe. Customize length, character types, and create memorable word-based passwords. Your security is our priority.",
  keywords: ["password generator", "secure password", "strong password", "password security", "cybersecurity"],
  icons: {
    icon: [
      {
        url: "https://www.google.com/s2/favicons?domain=secureme-password-generator-app.com&sz=64",
        href: "https://www.google.com/s2/favicons?domain=secureme-password-generator-app.com&sz=64",
      },
    ],
    apple: [
      {
        url: "https://www.google.com/s2/favicons?domain=secureme-password-generator-app.com&sz=64",
        href: "https://www.google.com/s2/favicons?domain=secureme-password-generator-app.com&sz=64",
      },
    ],
  },
}

export const viewport: Viewport = {

  themeColor: "#0f172a",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable} bg-background`}>
      <body className="min-h-screen font-sans antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  )
}
