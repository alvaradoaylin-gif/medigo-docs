export function getAgeFromDate(date) {
  if (!date) return ""

  const birth = new Date(date)
  const today = new Date()

  let age = today.getFullYear() - birth.getFullYear()
  const month = today.getMonth() - birth.getMonth()

  if (month < 0 || (month === 0 && today.getDate() < birth.getDate())) {
    age--
  }

  return age
}

export function splitList(text) {
  if (!text) return []

  return text
    .split(",")
    .map((item) => item.trim())
    .filter((item) => item.length > 0)
}

export function calculateProfileProgress(data) {
  const fields = [
    data.fullName,
    data.birthDate,
    data.bloodType,
    data.phone,
    data.email,
    data.city,
    data.allergies,
    data.medications,
    data.conditions,
    data.emergencyName,
    data.emergencyPhone,
    data.doctorName,
  ]

  const completed = fields.filter((field) => String(field || "").trim() !== "").length

  return Math.round((completed / fields.length) * 100)
}

export function getPreparednessLevel(progress) {
  if (progress >= 85) {
    return {
      label: "Muy preparado",
      color: "bg-emerald-100 text-emerald-700",
      bar: "bg-emerald-500",
      message: "Tu ficha médica contiene la mayoría de datos importantes para una emergencia.",
    }
  }

  if (progress >= 60) {
    return {
      label: "Preparación media",
      color: "bg-amber-100 text-amber-700",
      bar: "bg-amber-500",
      message: "Tu perfil ya tiene información útil, pero todavía faltan datos importantes.",
    }
  }

  return {
    label: "Incompleto",
    color: "bg-red-100 text-red-700",
    bar: "bg-red-500",
    message: "Faltan datos médicos esenciales para que el documento sea realmente útil.",
  }
}

export function getEmergencyId(data) {
  const name = data.fullName || "MEDIGO"
  const clean = name.replace(/\s/g, "").toUpperCase().slice(0, 4)
  const phone = data.phone || "0000"
  const lastDigits = phone.replace(/\D/g, "").slice(-4) || "0000"

  return `MDG-${clean}-${lastDigits}`
}

export function buildEmergencyText(data) {
  return `MediGo Docs - Ficha de emergencia
Nombre: ${data.fullName || "No especificado"}
Fecha de nacimiento: ${data.birthDate || "No especificada"}
Tipo de sangre: ${data.bloodType || "No especificado"}
Alergias: ${data.allergies || "No especificadas"}
Medicamentos: ${data.medications || "No especificados"}
Condiciones médicas: ${data.conditions || "No especificadas"}
Contacto de emergencia: ${data.emergencyName || "No especificado"}
Teléfono de emergencia: ${data.emergencyPhone || "No especificado"}
Notas importantes: ${data.notes || "Sin notas"}`
}