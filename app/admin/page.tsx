"use client"

import { useState } from "react"
import { ProtectedRoute } from "@/components/auth/protected-route"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminStats } from "@/components/admin/admin-stats"
import { ProjectsTable } from "@/components/admin/projects-table"
import { ProjectForm } from "@/components/admin/project-form"
import { useProjects } from "@/hooks/use-projects"
import type { Project } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("projects")
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [isFormLoading, setIsFormLoading] = useState(false)
  const { projects, isLoading, addProject, updateProject, deleteProject } = useProjects()

  const handleSaveProject = async (
    projectData: Omit<Project, "id" | "createdAt" | "updatedAt">,
    files?: { image?: File; video?: File; documents?: File[] }
  ) => {
    setIsFormLoading(true)

    try {
      if (editingProject) {
        await updateProject(editingProject.id, projectData, files)
      } else {
        await addProject(projectData, files)
      }

      setEditingProject(null)
      setActiveTab("projects")
    } catch (error) {
      console.error('Failed to save project:', error)
      // You might want to show a toast notification here
    } finally {
      setIsFormLoading(false)
    }
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setActiveTab("add-project")
  }

  const handleDeleteProject = async (projectId: string) => {
    await deleteProject(projectId)
  }

  const handleCancelForm = () => {
    setEditingProject(null)
    setActiveTab("projects")
  }

  const renderContent = () => {
    switch (activeTab) {
      case "projects":
        return (
          <div>
            <AdminStats projects={projects} />
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-semibold text-card-foreground">Projects</h2>
              <Button
                onClick={() => {
                  setEditingProject(null)
                  setActiveTab("add-project")
                }}
                className="bg-primary hover:bg-primary/90"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Project
              </Button>
            </div>
            <ProjectsTable projects={projects} onEdit={handleEditProject} onDelete={handleDeleteProject} />
          </div>
        )
      case "add-project":
        return (
          <div>
            <ProjectForm
              project={editingProject ?? undefined}
              onSave={handleSaveProject}
              onCancel={handleCancelForm}
              isLoading={isFormLoading}
            />
          </div>
        )
      case "analytics":
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">Analytics</h2>
            <p className="text-muted-foreground">Analytics dashboard coming soon.</p>
          </div>
        )
      case "settings":
        return (
          <div className="bg-card rounded-lg border border-border p-6">
            <h2 className="text-xl font-semibold text-card-foreground mb-4">Settings</h2>
            <p className="text-muted-foreground">Admin settings panel coming soon.</p>
          </div>
        )
      default:
        return null
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <ProtectedRoute requireAdmin>
      {/* Children prop is required for ProtectedRoute */}
      <>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="flex">
            <AdminSidebar activeTab={activeTab} onTabChange={setActiveTab} projectCount={projects.length} />
            <main className="flex-1 md:ml-64 p-6">{renderContent()}</main>
          </div>
        </div>
      </>
    </ProtectedRoute>
  )
}
