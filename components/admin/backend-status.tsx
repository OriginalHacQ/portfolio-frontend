"use client"

import { useEffect, useMemo, useState } from "react"

type Status = "local" | "connected" | "error"

export function BackendStatus() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL
  const [status, setStatus] = useState<Status>(() => (apiUrl ? "error" : "local"))
  const [message, setMessage] = useState<string>("")

  const base = useMemo(() => {
    if (!apiUrl) return "localStorage"
    try {
      // Strip trailing /api for a clearer base display
      return apiUrl.replace(/\/?api\/?$/, "").replace(/\/?$/, "")
    } catch {
      return apiUrl
    }
  }, [apiUrl])

  useEffect(() => {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3000)

    async function check() {
      if (!apiUrl) {
        setStatus("local")
        setMessage("No API URL set")
        return
      }
      try {
        const res = await fetch(`${apiUrl}/projects`, { cache: "no-store", signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        setStatus("connected")
        setMessage("OK")
      } catch (e: any) {
        setStatus("error")
        setMessage(e?.message || "Failed")
      } finally {
        clearTimeout(timeout)
      }
    }

    check()
    return () => {
      controller.abort()
      clearTimeout(timeout)
    }
  }, [apiUrl])

  const color = status === "connected" ? "text-green-600 bg-green-500/10 border-green-500/30" : status === "local" ? "text-amber-600 bg-amber-500/10 border-amber-500/30" : "text-red-600 bg-red-500/10 border-red-500/30"
  const label = status === "connected" ? "Connected" : status === "local" ? "Local" : "Offline"

  return (
    <span
      title={message || undefined}
      className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-md border text-xs ${color}`}
    >
      <span aria-hidden>🖥️</span>
      <span className="font-medium">API:</span>
      <span>{label}</span>
      <span className="text-muted-foreground/70">·</span>
      <span className="max-w-[160px] truncate" title={base}>{base}</span>
    </span>
  )
}
