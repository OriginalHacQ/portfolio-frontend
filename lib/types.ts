export interface Project {
  id: string
  title: string
  description: string
  image: string
  tags: string[]
  category: string
  demoUrl: string
  githubUrl: string
  featured: boolean
  createdAt: string
  updatedAt: string
  video?: string
  documents?: Array<{
    name: string
    path: string
  }>
}

export interface User {
  id: string
  email: string
  name: string
  role: "admin" | "user"
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}
