"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useProjects } from "@/hooks/use-projects"

export function ProjectsGrid() {
  const { projects, isLoading } = useProjects()

  const featuredProjects = projects.filter((project) => project.featured)
  const visibleProjects = featuredProjects.length > 0 ? featuredProjects : projects

  if (isLoading) {
    return (
      <section id="projects" className="py-20 bg-secondary/20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
              Featured <span className="text-primary">Projects</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Explore my latest data science projects showcasing machine learning, visualization, and AI innovation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[...Array(6)].map((_, index) => (
              <Card key={index} className="bg-card border-border animate-pulse">
                <div className="h-48 bg-muted rounded-t-lg"></div>
                <CardHeader>
                  <div className="h-6 bg-muted rounded mb-2"></div>
                  <div className="h-4 bg-muted rounded"></div>
                </CardHeader>
                <CardContent>
                  <div className="flex gap-2 mb-4">
                    <div className="h-6 w-16 bg-muted rounded"></div>
                    <div className="h-6 w-20 bg-muted rounded"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-8 flex-1 bg-muted rounded"></div>
                    <div className="h-8 flex-1 bg-muted rounded"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="projects" className="py-20 bg-secondary/20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Explore my latest  projects showcasing web development, networking, and AI innovation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleProjects.map((project) => {
            const clickUrl = project.demoUrl && project.demoUrl !== '#' ? project.demoUrl : (project.githubUrl && project.githubUrl !== '#' ? project.githubUrl : undefined)
            const onCardClick = () => {
              if (clickUrl) window.open(clickUrl, '_blank')
            }
            return (
            <Card
              key={project.id}
              className="project-card bg-card border-border hover:border-primary/50 overflow-hidden group cursor-pointer"
              onClick={onCardClick}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  onError={(e) => {
                    const el = e.currentTarget as HTMLImageElement
                    if (el.src.includes("placeholder.svg")) return
                    el.src = "/placeholder.svg"
                  }}
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30">
                    {project.category}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <CardTitle className="text-xl text-card-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">{project.description}</CardDescription>
              </CardHeader>

              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {(project.tags ?? []).map((tag, tagIndex) => (
                    <Badge key={tagIndex} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-2">
                  {project.demoUrl && project.demoUrl !== "#" && (
                    <Button
                      size="sm"
                      className="flex-1 bg-primary hover:bg-primary/90"
                      onClick={() => window.open(project.demoUrl, "_blank")}
                    >
                      <span className="mr-2">👁️</span>
                      Live Demo
                    </Button>
                  )}
                  {project.githubUrl && project.githubUrl !== "#" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 bg-transparent"
                      onClick={() => window.open(project.githubUrl, "_blank")}
                    >
                      <span className="mr-2">💻</span>
                      Code
                    </Button>
                  )}
                  {(!project.demoUrl || project.demoUrl === "#") &&
                    (!project.githubUrl || project.githubUrl === "#") && (
                      <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90" disabled>
                        <span className="mr-2">👁️</span>
                        Coming Soon
                      </Button>
                    )}
                </div>
              </CardContent>
            </Card>
          )})}
        </div>

  {visibleProjects.length === 0 && !isLoading && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No featured projects yet. Check back soon!</p>
          </div>
        )}

        <div className="text-center mt-12">
          <Button size="lg" variant="outline" className="px-8 py-3 bg-transparent">
            View All Projects
            <span className="ml-2">🔗</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
