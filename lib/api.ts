"use client"

import type { Project } from "./types"

const API_URL = process.env.NEXT_PUBLIC_API_URL || ""
// Derive backend origin for serving uploaded assets (e.g., /uploads/*)
const API_BASE = API_URL ? API_URL.replace(/\/api\/?$/, "") : ""

function assetUrl(p?: string): string {
  if (!p) return ""
  if (/^https?:\/\//i.test(p)) return p
  const clean = p.startsWith("/") ? p : `/${p}`
  return API_BASE ? `${API_BASE}${clean}` : clean
}

function mapBackendProject(p: any): Project {
  return {
    id: p._id ?? p.id ?? "",
    title: p.title ?? "",
    description: p.description ?? "",
    image: assetUrl(p.image) || "",
    tags: Array.isArray(p.technologies) ? p.technologies : Array.isArray(p.tags) ? p.tags : [],
    category: p.category ?? "",
    demoUrl: p.liveUrl ?? p.demoUrl ?? "",
    githubUrl: p.githubUrl ?? "",
    featured: !!p.featured,
    createdAt: String(p.createdAt ?? new Date().toISOString()),
    updatedAt: String(p.updatedAt ?? p.createdAt ?? new Date().toISOString()),
    video: p.video ? assetUrl(p.video) : undefined,
    documents: Array.isArray(p.documents)
      ? p.documents.map((d: any) => ({ name: String(d.name ?? ""), path: assetUrl(d.path ?? "") }))
      : undefined,
  }
}

function mapToBackendFields(body: Record<string, any>): Record<string, any> {
  const out: Record<string, any> = {}
  for (const [k, v] of Object.entries(body)) {
    if (v === undefined) continue
    if (k === "id") continue
    if (k === "tags") out["technologies"] = v
    else if (k === "demoUrl") out["liveUrl"] = v
    else out[k] = v
  }
  return out
}

function ensureApi() {
  if (!API_URL) throw new Error("API URL not configured. Set NEXT_PUBLIC_API_URL.")
}

export async function apiGetProjects(): Promise<Project[]> {
  ensureApi()
  const res = await fetch(`${API_URL}/api/projects`, { cache: "no-store" })
  if (!res.ok) throw new Error(`Failed to fetch projects: ${res.status}`)
  const data = await res.json()
  return Array.isArray(data) ? data.map(mapBackendProject) : []
}

type FilesArg = { image?: File; video?: File; documents?: File[] }

export async function apiAddProject(
  project: Omit<Project, "id" | "createdAt" | "updatedAt"> & Record<string, any>,
  files?: FilesArg,
): Promise<Project> {
  ensureApi()
  const hasFiles = !!(files?.image || files?.video || (files?.documents && files.documents.length))
  let res: Response
  if (hasFiles) {
    const form = new FormData()
    const payload = mapToBackendFields(project)
    Object.entries(payload).forEach(([k, v]) => {
      if (k === "image" || k === "video" || k === "documents") return
      const val = typeof v === "object" ? JSON.stringify(v) : String(v ?? "")
      form.append(k, val)
    })
    if (files?.image) form.append("image", files.image)
    if (files?.video) form.append("video", files.video)
    files?.documents?.forEach((f) => form.append("documents", f))
  res = await fetch(`${API_URL}/api/projects`, { method: "POST", body: form })
  } else {
    const payload = mapToBackendFields(project)
  res = await fetch(`${API_URL}/api/projects`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  }
  if (!res.ok) throw new Error(`Failed to add project: ${res.status}`)
  const data = await res.json()
  return mapBackendProject(data)
}

export async function apiUpdateProject(id: string, updates: Partial<Project> & Record<string, any>, files?: FilesArg) {
  ensureApi()
  const hasFiles = !!(files?.image || files?.video || (files?.documents && files.documents.length))
  let res: Response
  if (hasFiles) {
    const form = new FormData()
    const payload = mapToBackendFields(updates)
    Object.entries(payload).forEach(([k, v]) => {
      if (k === "image" || k === "video" || k === "documents") return
      const val = typeof v === "object" ? JSON.stringify(v) : String(v ?? "")
      form.append(k, val)
    })
    if (files?.image) form.append("image", files.image)
    if (files?.video) form.append("video", files.video)
    files?.documents?.forEach((f) => form.append("documents", f))
  res = await fetch(`${API_URL}/api/projects/${id}`, { method: "PUT", body: form })
  } else {
    const payload = mapToBackendFields(updates)
  res = await fetch(`${API_URL}/api/projects/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    })
  }
  if (!res.ok) throw new Error(`Failed to update project: ${res.status}`)
  const data = await res.json()
  return mapBackendProject(data)
}

export async function apiDeleteProject(id: string): Promise<boolean> {
  ensureApi()
  const res = await fetch(`${API_URL}/api/projects/${id}`, { method: "DELETE" })
  if (res.status === 404) return true
  if (!res.ok) throw new Error(`Failed to delete project: ${res.status}`)
  return true
}