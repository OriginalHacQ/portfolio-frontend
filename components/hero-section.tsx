"use client"

import { Button } from "@/components/ui/button"
import { Network } from "lucide-react"

export function HeroSection() {
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full float-animation" />
        <div className="absolute top-40 right-20 w-16 h-16 bg-accent/20 rounded-full bounce-gentle" />
        <div
          className="absolute bottom-40 left-20 w-24 h-24 bg-chart-3/20 rounded-full float-animation"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute bottom-20 right-10 w-12 h-12 bg-chart-5/20 rounded-full bounce-gentle"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Cartoon-style character placeholder */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 bg-primary/20 rounded-full flex items-center justify-center glow-effect float-animation">
                <span className="text-6xl">🧠</span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-accent rounded-full flex items-center justify-center bounce-gentle">
                <span className="text-lg">⚡</span>
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-balance">
            <span className="text-foreground">INFOMATION
              COMMUNICATION </span>
            <span className="text-primary">TECHNOLOGY</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-8 text-balance max-w-2xl mx-auto">
            Transforming complex data into beautiful insights through creative visualization and web development.
            #tag Connecting Ideas Through Technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              size="lg"
              onClick={scrollToProjects}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
            >
              View My Work
            </Button>
            <a
              href="/resume.pdf"
              download
              className="inline-block border-border hover:bg-secondary px-8 py-3 text-lg bg-transparent rounded-md border font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary"
            >
              Download Resume
            </a>
          </div>

          <div className="flex justify-center items-center gap-8 text-muted-foreground">
            <div className="flex items-center gap-2">
              <span className="text-chart-1">📊</span>
              <span>Mobile and Web Application</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-chart-2">🧠</span>
              <span>Deep Research</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-chart-3">⚡</span>
              <span> Networking </span>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <span className="text-2xl text-muted-foreground">↓</span>
        </div>
      </div>
    </section>
  )
}
