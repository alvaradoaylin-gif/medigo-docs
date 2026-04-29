import jsPDF from "jspdf"
import { getAgeFromDate, getEmergencyId } from "./health"

function addHeader(doc, title, subtitle, color = [14, 165, 233]) {
  doc.setFillColor(...color)
  doc.rect(0, 0, 210, 34, "F")

  doc.setTextColor(255, 255, 255)
  doc.setFont("helvetica", "bold")
  doc.setFontSize(18)
  doc.text(title, 14, 15)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text(subtitle, 14, 24)

  doc.setTextColor(15, 23, 42)
}

function addFooter(doc) {
  doc.setFontSize(9)
  doc.setTextColor(100, 116, 139)
  doc.text("Generado con MediGo Docs | Información médica personal organizada", 14, 287)
}

function addLine(doc, label, value, x, y) {
  doc.setFont("helvetica", "bold")
  doc.setTextColor(51, 65, 85)
  doc.text(label, x, y)

  doc.setFont("helvetica", "normal")
  doc.setTextColor(15, 23, 42)
  doc.text(String(value || "No especificado"), x, y + 6)
}

function addLongText(doc, label, value, x, y, width) {
  doc.setFont("helvetica", "bold")
  doc.setTextColor(15, 23, 42)
  doc.text(label, x, y)

  doc.setFont("helvetica", "normal")
  doc.setTextColor(51, 65, 85)
  doc.setFontSize(10)

  const lines = doc.splitTextToSize(value || "No especificado", width)
  doc.text(lines, x, y + 7)

  return y + 10 + lines.length * 5
}

export function downloadEmergencyPDF(data) {
  const doc = new jsPDF()

  addHeader(
    doc,
    "Ficha Médica de Emergencia",
    "Información vital para consulta rápida en caso de emergencia",
    [239, 68, 68]
  )

  doc.setFillColor(254, 242, 242)
  doc.roundedRect(14, 44, 182, 34, 4, 4, "F")

  doc.setFont("helvetica", "bold")
  doc.setFontSize(19)
  doc.setTextColor(127, 29, 29)
  doc.text(data.fullName || "Nombre de la persona", 22, 57)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(11)
  doc.text(`ID de emergencia: ${getEmergencyId(data)}`, 22, 68)

  let y = 94

  addLine(doc, "Edad", `${getAgeFromDate(data.birthDate) || "No especificada"} años`, 14, y)
  addLine(doc, "Tipo de sangre", data.bloodType, 75, y)
  addLine(doc, "Teléfono", data.phone, 136, y)

  y += 26

  doc.setFillColor(255, 255, 255)
  doc.roundedRect(14, y, 182, 45, 4, 4, "S")

  doc.setFont("helvetica", "bold")
  doc.setFontSize(14)
  doc.setTextColor(239, 68, 68)
  doc.text("Datos críticos", 22, y + 12)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(11)
  doc.setTextColor(15, 23, 42)
  doc.text(`Alergias: ${data.allergies || "No especificadas"}`, 22, y + 23)
  doc.text(`Medicamentos: ${data.medications || "No especificados"}`, 22, y + 32)
  doc.text(`Condiciones: ${data.conditions || "No especificadas"}`, 22, y + 41)

  y += 64

  addLine(doc, "Contacto de emergencia", data.emergencyName, 14, y)
  addLine(doc, "Teléfono de emergencia", data.emergencyPhone, 105, y)

  y += 28

  y = addLongText(doc, "Notas importantes", data.notes || "Sin notas adicionales", 14, y, 180)

  y += 12

  doc.setFillColor(240, 249, 255)
  doc.roundedRect(14, y, 182, 34, 4, 4, "F")

  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.setTextColor(3, 105, 161)
  doc.text("Uso recomendado", 22, y + 12)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text("Guardar este documento en el celular o imprimirlo para tener información médica básica disponible.", 22, y + 22)

  addFooter(doc)
  doc.save("MediGo_Ficha_Emergencia.pdf")
}

export function downloadConsultationPDF(data) {
  const doc = new jsPDF()

  addHeader(
    doc,
    "Resumen Médico para Consulta",
    "Documento organizado para compartir información antes o durante una consulta médica",
    [14, 165, 233]
  )

  let y = 48

  doc.setFont("helvetica", "bold")
  doc.setFontSize(17)
  doc.setTextColor(15, 23, 42)
  doc.text(data.fullName || "Nombre de la persona", 14, y)

  y += 10

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.setTextColor(71, 85, 105)
  doc.text(`Edad: ${getAgeFromDate(data.birthDate) || "No especificada"} años`, 14, y)
  doc.text(`Tipo de sangre: ${data.bloodType || "No especificado"}`, 70, y)
  doc.text(`Ciudad: ${data.city || "No especificada"}`, 130, y)

  y += 20

  addLine(doc, "Teléfono", data.phone, 14, y)
  addLine(doc, "Correo", data.email, 75, y)
  addLine(doc, "Seguro médico", data.insurance || "No especificado", 136, y)

  y += 30

  y = addLongText(doc, "Alergias", data.allergies, 14, y, 180)
  y = addLongText(doc, "Medicamentos actuales", data.medications, 14, y + 4, 180)
  y = addLongText(doc, "Condiciones médicas", data.conditions, 14, y + 4, 180)
  y = addLongText(doc, "Cirugías o antecedentes", data.surgeries || "No especificado", 14, y + 4, 180)

  if (y > 220) {
    addFooter(doc)
    doc.addPage()
    addHeader(doc, "Resumen Médico para Consulta", "Continuación", [14, 165, 233])
    y = 48
  }

  y = addLongText(doc, "Notas o síntomas importantes", data.notes || "Sin notas adicionales", 14, y + 4, 180)

  y += 8

  doc.setFillColor(240, 249, 255)
  doc.roundedRect(14, y, 182, 36, 4, 4, "F")

  doc.setFont("helvetica", "bold")
  doc.setFontSize(12)
  doc.setTextColor(3, 105, 161)
  doc.text("Médico de confianza", 22, y + 12)

  doc.setFont("helvetica", "normal")
  doc.setFontSize(10)
  doc.text(`Nombre: ${data.doctorName || "No especificado"}`, 22, y + 22)
  doc.text(`Teléfono: ${data.doctorPhone || "No especificado"}`, 100, y + 22)

  addFooter(doc)
  doc.save("MediGo_Resumen_Consulta.pdf")
}

export function downloadManualPDF() {
  const doc = new jsPDF()

  addHeader(
    doc,
    "Manual de Usuario - MediGo Docs",
    "Guía rápida para utilizar la aplicación",
    [15, 23, 42]
  )

  let y = 48

  const sections = [
    {
      title: "1. Objetivo",
      text: "MediGo Docs es una aplicación web diseñada para organizar información médica personal y generar documentos útiles para emergencias, consultas o viajes.",
    },
    {
      title: "2. Funciones principales",
      text: "La aplicación permite capturar datos personales, tipo de sangre, alergias, medicamentos, condiciones médicas, contactos de emergencia, médico de confianza y notas importantes.",
    },
    {
      title: "3. Documentos generados",
      text: "Documento 1: Ficha Médica de Emergencia. Documento 2: Resumen Médico para Consulta. Ambos archivos se generan en PDF con la información registrada.",
    },
    {
      title: "4. Modo emergencia",
      text: "El modo emergencia muestra en pantalla los datos críticos con letras grandes para que puedan consultarse rápidamente en una situación urgente.",
    },
    {
      title: "5. Validaciones",
      text: "La aplicación valida nombre completo, fecha de nacimiento, tipo de sangre, teléfono, correo, ciudad, alergias, medicamentos, condiciones médicas y contacto de emergencia.",
    },
    {
      title: "6. Uso recomendado",
      text: "Se recomienda completar toda la información, descargar los documentos generados y guardar la ficha de emergencia en el celular o imprimirla.",
    },
  ]

  sections.forEach((section) => {
    doc.setFont("helvetica", "bold")
    doc.setFontSize(13)
    doc.setTextColor(15, 23, 42)
    doc.text(section.title, 14, y)

    y += 8

    doc.setFont("helvetica", "normal")
    doc.setFontSize(10)
    doc.setTextColor(51, 65, 85)

    const lines = doc.splitTextToSize(section.text, 180)
    doc.text(lines, 14, y)

    y += lines.length * 6 + 10
  })

  addFooter(doc)
  doc.save("MediGo_Manual_Usuario.pdf")
}