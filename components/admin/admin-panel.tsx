"use client"

import { useState } from "react"
import { X, Settings, ImageIcon, Type, Palette, Users, Calendar } from "lucide-react"
import { useAdmin } from "./admin-provider"

export function AdminPanel() {
  const { closeAdminPanel, updateCredentials } = useAdmin()
  const [activeTab, setActiveTab] = useState("general")
  const [newUsername, setNewUsername] = useState("")
  const [newPassword, setNewPassword] = useState("")

  const tabs = [
    { id: "general", label: "General", icon: Settings },
    { id: "content", label: "Contenido", icon: Type },
    { id: "images", label: "Imágenes", icon: ImageIcon },
    { id: "colors", label: "Colores", icon: Palette },
    { id: "team", label: "Directiva", icon: Users },
    { id: "timeline", label: "Línea de Tiempo", icon: Calendar },
  ]

  const handleUpdateCredentials = () => {
    if (newUsername && newPassword) {
      updateCredentials(newUsername, newPassword)
      setNewUsername("")
      setNewPassword("")
      alert("Credenciales actualizadas correctamente")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-2xl font-bold text-black">Panel de Administración</h2>
          <button onClick={closeAdminPanel} className="text-gray-500 hover:text-gray-700">
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar */}
          <div className="w-64 bg-gray-50 border-r p-4">
            <nav className="space-y-2">
              {tabs.map((tab) => {
                const Icon = tab.icon
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-left transition-colors ${
                      activeTab === tab.id ? "bg-red-100 text-red-700 font-medium" : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                    {tab.label}
                  </button>
                )
              })}
            </nav>
          </div>

          {/* Content */}
          <div className="flex-1 p-6 overflow-y-auto">
            {activeTab === "general" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Configuración General</h3>

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h4 className="font-medium text-black mb-4">Cambiar Credenciales de Acceso</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nuevo Usuario</label>
                      <input
                        type="text"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Nuevo nombre de usuario"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Nueva Contraseña</label>
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500"
                        placeholder="Nueva contraseña"
                      />
                    </div>
                  </div>
                  <button
                    onClick={handleUpdateCredentials}
                    className="mt-4 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
                  >
                    Actualizar Credenciales
                  </button>
                </div>
              </div>
            )}

            {activeTab === "content" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Gestión de Contenido</h3>
                <p className="text-gray-600">Aquí podrás editar todos los textos y contenidos de la página.</p>
                {/* Aquí irían los controles para editar contenido */}
              </div>
            )}

            {activeTab === "images" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Gestión de Imágenes</h3>
                <p className="text-gray-600">Aquí podrás subir y gestionar todas las imágenes de la página.</p>
                {/* Aquí irían los controles para gestionar imágenes */}
              </div>
            )}

            {activeTab === "colors" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Personalización de Colores</h3>
                <p className="text-gray-600">Aquí podrás cambiar la paleta de colores de la página.</p>
                {/* Aquí irían los controles para cambiar colores */}
              </div>
            )}

            {activeTab === "team" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Gestión de Directiva</h3>
                <p className="text-gray-600">Aquí podrás agregar, editar o eliminar miembros de la directiva.</p>
                {/* Aquí irían los controles para gestionar la directiva */}
              </div>
            )}

            {activeTab === "timeline" && (
              <div className="space-y-6">
                <h3 className="text-xl font-semibold text-black">Línea de Tiempo</h3>
                <p className="text-gray-600">Aquí podrás gestionar los eventos de la línea de tiempo de la empresa.</p>
                {/* Aquí irían los controles para gestionar la línea de tiempo */}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
