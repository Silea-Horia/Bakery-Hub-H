import * as React from "react"
import { Link } from "wouter"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col selection:bg-primary/20 selection:text-secondary">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  )
}
