import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mercury-Ai",
  description: "Experience the power of advanced AI with Grok - your intelligent assistant for complex tasks",
  generator: "v0.app",
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {/* Background Video */}
        <div className="fixed inset-0 z-0">
          <video autoPlay muted loop playsInline className="w-full h-full object-cover opacity-65">
            <source src="https://cdn.pixabay.com/video/2024/07/31/224142_large.mp4" type="video/mp4" />
          </video>
        </div>

        {/* Main App Content */}
        <div className="relative z-10">{children}</div>
      </body>
    </html>
  )
}
