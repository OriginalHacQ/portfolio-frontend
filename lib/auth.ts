"use client"

import type { User } from "./types"
import { getAuthState, saveAuthState, clearAuthState } from "./storage"

// Demo admin credentials (in production, use proper hashing)
const DEMO_ADMIN = {
  email: "mirthfulmickgh12@gmail.com",
  password: "1030",
  user: {
    id: "1",
    email: "mirthfulmickgh12@gmail.com",
    name: "Portfolio Admin",
    role: "admin" as const,
  },
}

export class AuthService {
  static async login(email: string, password: string): Promise<{ success: boolean; user?: User; error?: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (email === DEMO_ADMIN.email && password === DEMO_ADMIN.password) {
      const authState = {
        user: DEMO_ADMIN.user,
        isAuthenticated: true,
        token: "demo-jwt-token",
        expiresAt: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      }

      saveAuthState(authState)
      return { success: true, user: DEMO_ADMIN.user }
    }

    return { success: false, error: "Invalid credentials" }
  }

  static logout(): void {
    clearAuthState()
  }

  static getCurrentUser(): User | null {
    const authState = getAuthState()

    if (!authState || !authState.isAuthenticated) {
      return null
    }

    // Check if token is expired
    if (authState.expiresAt && Date.now() > authState.expiresAt) {
      clearAuthState()
      return null
    }

    return authState.user
  }

  static isAuthenticated(): boolean {
    return this.getCurrentUser() !== null
  }

  static isAdmin(): boolean {
    const user = this.getCurrentUser()
    return user?.role === "admin"
  }
}
