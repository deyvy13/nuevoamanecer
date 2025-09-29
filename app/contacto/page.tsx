"use client"

import type React from "react"
import { useState } from "react"
import { MapPin, Phone, Mail, Send } from "lucide-react"
import Image from "next/image"

export default function ContactoPage() {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    asunto: "",
    mensaje: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulación de envío de formulario
    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitSuccess(true)
      setFormData({
        nombre: "",
        email: "",
        telefono: "",
        asunto: "",
        mensaje: "",
      })

      // Resetear mensaje de éxito después de 5 segundos
      setTimeout(() => {
        setSubmitSuccess(false)
      }, 5000)
    }, 1500)
  }

  return (
    <div className="container py-12 md:py-16 lg:py-20 px-4 md:px-6">
      <div className="max-w-3xl mx-auto mb-12 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
          <span className="text-red-700">Contáctanos</span>
        </h1>
        {/* <p className="text-lg text-gray-600">
          Estamos aquí para responder a tus preguntas y ayudarte en lo que necesites
        </p> */}
      </div>

      <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto items-center">
        <div>
          <h2 className="text-2xl font-bold mb-6">Información de Contacto</h2>

          <div className="space-y-6">
            <div className="flex items-start">
              <div className="bg-red-100 p-3 rounded-full mr-4">
                <MapPin className="h-6 w-6 text-red-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Dirección</h3>
                <p className="text-gray-700">Curaubamba</p>
                <p className="text-gray-700">Pataz, Perú</p>
                {/* <p className="text-gray-700">CP 12345</p> */}
              </div>
            </div>

            <div className="flex items-start">
              <div className="bg-red-100 p-3 rounded-full mr-4">
                <Mail className="h-6 w-6 text-red-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Email</h3>
                <p className="text-gray-700">com.campesinanuevoamanecer@gmail.com</p>
                {/* <p className="text-gray-700">ventas@empresa.com</p> */}
              </div>
            </div>

            {/* <div className="flex items-start">
              <div className="bg-red-100 p-3 rounded-full mr-4">
                <Phone className="h-6 w-6 text-red-700" />
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Teléfono</h3>
                <p className="text-gray-700">+123 456 7890</p>
                <p className="text-gray-700">+123 456 7891</p>
              </div>
            </div> */}
          </div>

          {/* <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4">Horario de Atención</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="mb-2">
                <span className="font-semibold">Lunes a Viernes:</span> 8:00 AM - 6:00 PM
              </p>
              <p className="mb-2">
                <span className="font-semibold">Sábados:</span> 9:00 AM - 2:00 PM
              </p>
              <p>
                <span className="font-semibold">Domingos y Festivos:</span> Cerrado
              </p>
            </div>
          </div> */}
        </div>

        {/* Imagen a la derecha */}
        <div className="flex justify-center md:justify-end">
          <Image
            src="/logo-icon-comunidad-campesina-nuevo-amanecer.png"
            alt="Logo Comunidad Campesina Nuevo Amanecer"
            width={400}
            height={400}
            className="max-w-full h-auto object-contain"
          />
        </div>
      </div>

      <div className="mt-16 max-w-5xl mx-auto">
        <h2 className="text-2xl font-bold mb-6 text-center">Nuestra Ubicación</h2>
        <div className="aspect-[16/9] w-full bg-gray-200 rounded-lg overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d961407.8593265084!2d-78.39458194263457!3d-7.999843158565308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91ae41f942cc6719%3A0xa51f942c7e669a63!2sCuraubamba!5e1!3m2!1ses-419!2spe!4v1755451779122!5m2!1ses-419!2spe"
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  )
}
