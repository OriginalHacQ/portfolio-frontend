"use client"

import { useState, useEffect } from "react"
import type { Project } from "@/lib/types"
import { getProjects as lsGet, addProject as lsAdd, updateProject as lsUpdate, deleteProject as lsDelete, initializeStorage } from "@/lib/storage"
import { apiGetProjects, apiAddProject, apiUpdateProject, apiDeleteProject } from "@/lib/api"

export function useProjects() {
  const [projects, setProjects] = useState<Project[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const loadProjects = async () => {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      let projectsData: Project[] = []
      if (apiUrl) {
        try {
          projectsData = await apiGetProjects()
        } catch (e) {
          console.warn("API fetch failed, falling back to localStorage", e)
        }
      }
      if (!projectsData.length) {
        initializeStorage()
        projectsData = await lsGet()
      }
      setProjects(projectsData)
      setIsLoading(false)
    }
    
    loadProjects()
  }, [])

  const handleAddProject = async (
    projectData: Omit<Project, "id" | "createdAt" | "updatedAt">,
    files?: { image?: File; video?: File; documents?: File[] }
  ) => {
    try {
      setIsLoading(true)
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  if (apiUrl) await apiAddProject(projectData as any, files)
  else await lsAdd(projectData as any)
  const updatedProjects = apiUrl ? await apiGetProjects() : await lsGet()
      setProjects(updatedProjects)
  return updatedProjects[0]
    } catch (error) {
      console.error('Failed to add project:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleUpdateProject = async (
    id: string, 
    updates: Partial<Project>,
    files?: { image?: File; video?: File; documents?: File[] }
  ) => {
    try {
      setIsLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      if (apiUrl) await apiUpdateProject(id, updates as any, files)
      else await lsUpdate(id, updates as any)
      const updatedProjects = apiUrl ? await apiGetProjects() : await lsGet()
      setProjects(updatedProjects)
      return updatedProjects.find(p => p.id === id) || null
    } catch (error) {
      console.error('Failed to update project:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteProject = async (id: string) => {
    try {
      setIsLoading(true)
      const apiUrl = process.env.NEXT_PUBLIC_API_URL
      if (apiUrl) await apiDeleteProject(id)
      else await lsDelete(id)
      const updatedProjects = apiUrl ? await apiGetProjects() : await lsGet()
      setProjects(updatedProjects)
      return true
    } catch (error) {
      console.error('Failed to delete project:', error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }

  const refreshProjects = async () => {
    try {
      setIsLoading(true)
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  const updatedProjects = apiUrl ? await apiGetProjects() : await lsGet()
      setProjects(updatedProjects)
    } catch (error) {
      console.error('Failed to refresh projects:', error)
    } finally {
      setIsLoading(false)
    }
  }

  return {
    projects,
    isLoading,
    addProject: handleAddProject,
    updateProject: handleUpdateProject,
    deleteProject: handleDeleteProject,
    refreshProjects,
  }
}
