"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { X, Plus, Save, Loader2 } from "lucide-react"
import type { Project } from "@/lib/types"

interface ProjectFormProps {
  project?: Project
  onSave: (
    projectData: Omit<Project, "id" | "createdAt" | "updatedAt">,
    files?: { image?: File; video?: File; documents?: File[] }
  ) => Promise<void>
  onCancel: () => void
  isLoading?: boolean
}

export function ProjectForm({ project, onSave, onCancel, isLoading = false }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    title: project?.title || "",
    description: project?.description || "",
    image: project?.image || "",
    category: project?.category || "",
    demoUrl: project?.demoUrl || "",
    githubUrl: project?.githubUrl || "",
  featured: project?.featured ?? true,
    tags: project?.tags || [],
  })

  const [files, setFiles] = useState<{
    image?: File
    video?: File
    documents?: File[]
  }>({})

  const [previews, setPreviews] = useState({
    image: project?.image || "",
    video: project?.video || "",
  })

  const [newTag, setNewTag] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.title.trim()) {
      setError("Project title is required")
      return
    }

    if (!formData.description.trim()) {
      setError("Project description is required")
      return
    }

    if (!formData.category.trim()) {
      setError("Project category is required")
      return
    }

    try {
      await onSave(formData, files)
    } catch (err) {
      setError("Failed to save project")
    }
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }))
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault()
      addTag()
    }
  }

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="text-card-foreground">{project ? "Edit Project" : "Add New Project"}</CardTitle>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="title" className="text-card-foreground">
                Project Title *
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Enter project title"
                className="bg-background border-border"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageFile" className="text-card-foreground">
                Project Image
              </Label>
              <Input
                id="imageFile"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    setFiles((prev) => ({ ...prev, image: file }))
                    setPreviews((prev) => ({ ...prev, image: URL.createObjectURL(file) }))
                  }
                }}
                className="bg-background border-border"
              />
              {previews.image && (
                <img src={previews.image} alt="Preview" className="mt-2 rounded shadow w-full max-h-48 object-cover" />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="documentsFile" className="text-card-foreground">
                Project Documents
              </Label>
              <Input
                id="documentsFile"
                type="file"
                accept=".pdf,.zip,.doc,.docx"
                multiple
                onChange={(e) => {
                  const filesList = e.target.files
                  if (filesList) {
                    setFiles((prev) => ({ ...prev, documents: Array.from(filesList) }))
                  }
                }}
                className="bg-background border-border"
              />
              {files.documents && files.documents.length > 0 && (
                <div className="mt-2">
                  <p className="text-sm text-muted-foreground">
                    {files.documents.length} document(s) selected
                  </p>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="videoFile" className="text-card-foreground">
                Project Video
              </Label>
              <Input
                id="videoFile"
                type="file"
                accept="video/*"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) {
                    setFiles((prev) => ({ ...prev, video: file }))
                    setPreviews((prev) => ({ ...prev, video: URL.createObjectURL(file) }))
                  }
                }}
                className="bg-background border-border"
              />
              {previews.video && (
                <video src={previews.video} controls autoPlay muted className="mt-2 rounded shadow w-full max-h-64" />
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category" className="text-card-foreground">
                Category *
              </Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                placeholder="e.g., Machine Learning, Data Visualization"
                className="bg-background border-border"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-card-foreground">
              Description *
            </Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your project..."
              className="bg-background border-border min-h-[100px]"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image" className="text-card-foreground">
              Image URL
            </Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData((prev) => ({ ...prev, image: e.target.value }))}
              placeholder="https://example.com/image.jpg or /local-image.jpg"
              className="bg-background border-border"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="demoUrl" className="text-card-foreground">
                Demo URL
              </Label>
              <Input
                id="demoUrl"
                value={formData.demoUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, demoUrl: e.target.value }))}
                placeholder="https://demo.example.com"
                className="bg-background border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="githubUrl" className="text-card-foreground">
                GitHub URL
              </Label>
              <Input
                id="githubUrl"
                value={formData.githubUrl}
                onChange={(e) => setFormData((prev) => ({ ...prev, githubUrl: e.target.value }))}
                placeholder="https://github.com/username/repo"
                className="bg-background border-border"
              />
            </div>
          </div>

          <div className="space-y-4">
            <Label className="text-card-foreground">Tags</Label>
            <div className="flex gap-2">
              <Input
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Add a tag..."
                className="bg-background border-border"
              />
              <Button type="button" onClick={addTag} size="sm" variant="outline">
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            {formData.tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {formData.tags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="bg-muted text-muted-foreground">
                    {tag}
                    <button type="button" onClick={() => removeTag(tag)} className="ml-2 hover:text-destructive">
                      <X className="w-3 h-3" />
                    </button>
                  </Badge>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <Switch
              id="featured"
              checked={formData.featured}
              onCheckedChange={(checked) => setFormData((prev) => ({ ...prev, featured: checked }))}
            />
            <Label htmlFor="featured" className="text-card-foreground">
              Featured Project (show on homepage)
            </Label>
          </div>

          <div className="flex gap-4 pt-4">
            <Button type="submit" className="bg-primary hover:bg-primary/90" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {project ? "Update Project" : "Create Project"}
                </>
              )}
            </Button>

            <Button type="button" variant="outline" onClick={onCancel} disabled={isLoading} className="bg-transparent">
              Cancel
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
