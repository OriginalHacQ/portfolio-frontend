"use client"

import type { Project } from "./types"

const PROJECTS_KEY = "portfolio_projects"
const AUTH_KEY = "portfolio_auth"

// Default projects data
const defaultProjects: Project[] = [
  {
    id: "1",
    title: "AI-Powered Sales Forecasting",
    description:
      "Machine learning model that predicts sales trends with 94% accuracy using ensemble methods and time series analysis.",
    image: "/ai-sales-forecasting-dashboard-with-colorful-chart.jpg",
    tags: ["Python", "TensorFlow", "Pandas", "Plotly"],
    category: "Machine Learning",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Interactive Climate Visualization",
    description:
      "Beautiful D3.js visualization showing global temperature changes over the past century with animated transitions.",
    image: "/interactive-climate-data-visualization-with-animat.jpg",
    tags: ["D3.js", "JavaScript", "CSS", "SVG"],
    category: "Data Visualization",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Customer Segmentation Analysis",
    description:
      "Unsupervised learning approach to identify customer segments using K-means clustering and RFM analysis.",
    image: "/customer-segmentation-analysis-with-colorful-clust.jpg",
    tags: ["Python", "Scikit-learn", "Seaborn", "Jupyter"],
    category: "Analytics",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Real-time Sentiment Dashboard",
    description:
      "Live sentiment analysis of social media data with beautiful real-time charts and emoji-based indicators.",
    image: "/real-time-sentiment-analysis-dashboard-with-emoji-.jpg",
    tags: ["React", "Node.js", "NLP", "WebSocket"],
    category: "NLP",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Neural Network Playground",
    description:
      "Interactive web app for visualizing how neural networks learn, with adjustable parameters and real-time training.",
    image: "/neural-network-visualization-with-colorful-nodes-a.jpg",
    tags: ["TensorFlow.js", "React", "Canvas", "WebGL"],
    category: "Deep Learning",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Predictive Maintenance System",
    description:
      "IoT sensor data analysis to predict equipment failures before they happen, saving 40% in maintenance costs.",
    image: "/iot-predictive-maintenance-dashboard-with-sensor-d.jpg",
    tags: ["Python", "IoT", "Time Series", "AWS"],
    category: "IoT Analytics",
    demoUrl: "#",
    githubUrl: "#",
    featured: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
]

// Initialize storage with default data if empty
export function initializeStorage() {
  if (typeof window === "undefined") return

  const existingProjects = localStorage.getItem(PROJECTS_KEY)
  if (!existingProjects) {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(defaultProjects))
  }
}

// Project storage functions
export async function getProjects(): Promise<Project[]> {
  if (typeof window === "undefined") return defaultProjects
  const stored = localStorage.getItem(PROJECTS_KEY)
  return stored ? JSON.parse(stored) : defaultProjects
}

export function saveProjects(projects: Project[]): void {
  if (typeof window === "undefined") return
  localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects))
}

export async function addProject(project: Omit<Project, "id" | "createdAt" | "updatedAt">, files?: {
  image?: File
  video?: File
  documents?: File[]
}): Promise<Project> {
  // Local-only fallback storage
  const newProject: Project = {
    ...project,
    id: Date.now().toString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }

  const projects = await getProjects()
  projects.unshift(newProject)
  saveProjects(projects)

  return newProject
}

export async function updateProject(id: string, updates: Partial<Project>, files?: {
  image?: File
  video?: File
  documents?: File[]
}): Promise<Project | null> {
  // Local-only fallback storage
  const projects = await getProjects()
  const index = projects.findIndex((p) => p.id === id)

  if (index === -1) return null

  projects[index] = {
    ...projects[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  }

  saveProjects(projects)
  return projects[index]
}

export async function deleteProject(id: string): Promise<boolean> {
  // Local-only fallback storage
  const projects = await getProjects()
  const filteredProjects = projects.filter((p) => p.id !== id)

  if (filteredProjects.length === projects.length) return false

  saveProjects(filteredProjects)
  return true
}

// Auth storage functions
export function getAuthState() {
  if (typeof window === "undefined") return null

  const stored = localStorage.getItem(AUTH_KEY)
  return stored ? JSON.parse(stored) : null
}

export function saveAuthState(authState: any) {
  if (typeof window === "undefined") return
  localStorage.setItem(AUTH_KEY, JSON.stringify(authState))
}

export function clearAuthState() {
  if (typeof window === "undefined") return
  localStorage.removeItem(AUTH_KEY)
}
