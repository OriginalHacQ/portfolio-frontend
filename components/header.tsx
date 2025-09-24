"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/hooks/use-auth"
import Link from "next/link"

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, user } = useAuth()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-card/80 backdrop-blur-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          <div className="text-2xl font-bold text-primary">
            JOT3C<span className="text-accent">ARENA</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <button
              onClick={() => scrollToSection("projects")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              Contact
            </button>
            {isAuthenticated && user?.role === "admin" && (
              <Link
                href="/admin"
                className="text-muted-foreground hover:text-foreground transition-colors flex items-center"
              >
                <span className="mr-1">⚙️</span>
                Admin
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {!isAuthenticated ? (
              <Link href="/login">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground md:hidden">
                  <span>⚙️</span>
                </Button>
              </Link>
            ) : user?.role === "admin" ? (
              <Link href="/admin" className="md:hidden">
                <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <span>⚙️</span>
                </Button>
              </Link>
            ) : null}

            <Button
              onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              MY PORTFOLIO WEBSITE
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
