"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Project } from "@/lib/types"

interface AdminStatsProps {
  projects: Project[]
}

export function AdminStats({ projects }: AdminStatsProps) {
  const totalProjects = projects.length
  const featuredProjects = projects.filter((p) => p.featured).length
  const categories = [...new Set(projects.map((p) => p.category))].length
  const recentProjects = projects.filter((p) => {
    const createdAt = new Date(p.createdAt)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)
    return createdAt > weekAgo
  }).length

  const stats = [
    {
      title: "Total Projects",
      value: totalProjects,
      icon: "📁",
      description: "All projects in portfolio",
      color: "text-blue-500",
    },
    {
      title: "Featured Projects",
      value: featuredProjects,
      icon: "⭐",
      description: "Highlighted on homepage",
      color: "text-yellow-500",
    },
    {
      title: "Categories",
      value: categories,
      icon: "👁️",
      description: "Different project types",
      color: "text-green-500",
    },
    {
      title: "Recent Projects",
      value: recentProjects,
      icon: "📈",
      description: "Added this week",
      color: "text-purple-500",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {stats.map((stat, index) => (
        <Card key={index} className="bg-card border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            <span className={cn("text-lg", stat.color)}>{stat.icon}</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-card-foreground">{stat.value}</div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ")
}
