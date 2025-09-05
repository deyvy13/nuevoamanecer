"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"
import { LoginModal } from "./login-modal"
import { AdminPanel } from "./admin-panel"

interface AdminContextType {
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
  openAdminPanel: () => void
  closeAdminPanel: () => void
  showAdminPanel: boolean
  updateCredentials: (newUsername: string, newPassword: string) => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showAdminPanel, setShowAdminPanel] = useState(false)
  const [credentials, setCredentials] = useState({
    username: "admin_nuevo_amanecer2025",
    password: "$adminCCNA2025$",
  })

  useEffect(() => {
    // Cargar credenciales desde localStorage
    const savedCredentials = localStorage.getItem("admin_credentials")
    if (savedCredentials) {
      setCredentials(JSON.parse(savedCredentials))
    }

    // Verificar si hay una sesión activa
    const isLoggedIn = localStorage.getItem("admin_logged_in") === "true"
    setIsAuthenticated(isLoggedIn)
  }, [])

  const login = (username: string, password: string): boolean => {
    if (username === credentials.username && password === credentials.password) {
      setIsAuthenticated(true)
      localStorage.setItem("admin_logged_in", "true")
      setShowLoginModal(false)
      return true
    }
    return false
  }

  const logout = () => {
    setIsAuthenticated(false)
    localStorage.removeItem("admin_logged_in")
    setShowAdminPanel(false)
  }

  const openAdminPanel = () => {
    if (isAuthenticated) {
      setShowAdminPanel(true)
    } else {
      setShowLoginModal(true)
    }
  }

  const closeAdminPanel = () => {
    setShowAdminPanel(false)
  }

  const updateCredentials = (newUsername: string, newPassword: string) => {
    const newCredentials = { username: newUsername, password: newPassword }
    setCredentials(newCredentials)
    localStorage.setItem("admin_credentials", JSON.stringify(newCredentials))
  }

  return (
    <AdminContext.Provider
      value={{
        isAuthenticated,
        login,
        logout,
        openAdminPanel,
        closeAdminPanel,
        showAdminPanel,
        updateCredentials,
      }}
    >
      {children}
      {showLoginModal && <LoginModal onClose={() => setShowLoginModal(false)} />}
      {showAdminPanel && <AdminPanel />}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
