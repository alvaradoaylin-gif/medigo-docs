export function validateMedicalData(data) {
  const errors = {}

  if (!data.fullName.trim()) errors.fullName = "Completa el nombre completo"
  if (!data.birthDate) errors.birthDate = "Selecciona la fecha de nacimiento"
  if (!data.bloodType) errors.bloodType = "Selecciona el tipo de sangre"

  if (!data.phone.trim() || data.phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Agrega un teléfono válido"
  }

  if (!data.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Ingresa un correo válido"
  }

  if (!data.city.trim()) errors.city = "Agrega la ciudad"

  if (!data.allergies.trim()) {
    errors.allergies = "Indica alergias o escribe Ninguna"
  }

  if (!data.medications.trim()) {
    errors.medications = "Indica medicamentos o escribe Ninguno"
  }

  if (!data.conditions.trim()) {
    errors.conditions = "Indica condiciones médicas o escribe Ninguna"
  }

  if (!data.emergencyName.trim()) {
    errors.emergencyName = "Agrega un contacto de emergencia"
  }

  if (!data.emergencyPhone.trim() || data.emergencyPhone.replace(/\D/g, "").length < 10) {
    errors.emergencyPhone = "Agrega un teléfono de emergencia válido"
  }

  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}