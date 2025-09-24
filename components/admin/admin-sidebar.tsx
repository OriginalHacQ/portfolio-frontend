"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { FolderOpen, Plus, BarChart3, Settings, Menu, X } from "lucide-react"
import { cn } from "@/lib/utils"

interface AdminSidebarProps {
  activeTab: string
  onTabChange: (tab: string) => void
  projectCount: number
}

export function AdminSidebar({ activeTab, onTabChange, projectCount }: AdminSidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false)

  const menuItems = [
    {
      id: "projects",
      label: "All Projects",
      icon: FolderOpen,
      badge: projectCount,
    },
    {
      id: "add-project",
      label: "Add Project",
      icon: Plus,
    },
    {
      id: "analytics",
      label: "Analytics",
      icon: BarChart3,
    },
    {
      id: "settings",
      label: "Settings",
      icon: Settings,
    },
  ]

  return (
    <>
      {/* Mobile menu button */}
      <Button
        variant="ghost"
        size="sm"
        className="fixed top-20 left-4 z-50 md:hidden bg-card border border-border"
        onClick={() => setIsCollapsed(!isCollapsed)}
      >
        {isCollapsed ? <Menu className="w-4 h-4" /> : <X className="w-4 h-4" />}
      </Button>

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-[73px] h-[calc(100vh-73px)] bg-card border-r border-border transition-transform duration-300 z-40",
          "w-64 md:translate-x-0",
          isCollapsed ? "-translate-x-full" : "translate-x-0",
        )}
      >
        <nav className="p-4 space-y-2">
          {menuItems.map((item) => (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={cn(
                "w-full justify-start text-left",
                activeTab === item.id
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-card-foreground hover:bg-muted/50",
              )}
              onClick={() => {
                onTabChange(item.id)
                setIsCollapsed(true) // Close mobile menu
              }}
            >
              <item.icon className="w-4 h-4 mr-3" />
              {item.label}
              {item.badge !== undefined && (
                <Badge variant="secondary" className="ml-auto bg-muted text-muted-foreground">
                  {item.badge}
                </Badge>
              )}
            </Button>
          ))}
        </nav>
      </aside>

      {/* Mobile overlay */}
      {!isCollapsed && (
        <div className="fixed inset-0 bg-black/50 z-30 md:hidden" onClick={() => setIsCollapsed(true)} />
      )}
    </>
  )
}
