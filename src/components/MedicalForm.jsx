import { AlertCircle, Save, UserRound } from "lucide-react"

export default function MedicalForm({ data, setData, errors, onValidate }) {
  function handleChange(event) {
    const { name, value } = event.target

    setData((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function ErrorText({ field }) {
    if (!errors[field]) return null

    return (
      <p className="mt-2 flex items-center gap-1 text-sm font-bold text-red-500">
        <AlertCircle size={14} />
        {errors[field]}
      </p>
    )
  }

  return (
    <section id="perfil" className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-10 max-w-3xl">
          <span className="badge mb-4">
            <UserRound size={16} />
            Paso 1
          </span>

          <h2 className="section-title">Crea tu ficha médica personal.</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Captura datos médicos importantes una sola vez para generar documentos útiles en emergencias o consultas.
          </p>
        </div>

        <div className="reveal reveal-delay-1 glass-card rounded-[2rem] p-6 shadow-premium md:p-8">
          <div className="mb-8">
            <h3 className="text-2xl font-black">Datos personales</h3>
            <p className="mt-1 text-sm font-bold text-slate-500">Información básica para identificar a la persona.</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className="label">Nombre completo</label>
              <input className="input" name="fullName" value={data.fullName} onChange={handleChange} placeholder="Ej. Ana López Martínez" />
              <ErrorText field="fullName" />
            </div>

            <div>
              <label className="label">Fecha de nacimiento</label>
              <input className="input" name="birthDate" type="date" value={data.birthDate} onChange={handleChange} />
              <ErrorText field="birthDate" />
            </div>

            <div>
              <label className="label">Tipo de sangre</label>
              <select className="input" name="bloodType" value={data.bloodType} onChange={handleChange}>
                <option value="">Selecciona</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="No lo sé">No lo sé</option>
              </select>
              <ErrorText field="bloodType" />
            </div>

            <div>
              <label className="label">Teléfono</label>
              <input className="input" name="phone" value={data.phone} onChange={handleChange} placeholder="Ej. 6861234567" />
              <ErrorText field="phone" />
            </div>

            <div>
              <label className="label">Correo</label>
              <input className="input" name="email" value={data.email} onChange={handleChange} placeholder="Ej. correo@gmail.com" />
              <ErrorText field="email" />
            </div>

            <div>
              <label className="label">Ciudad</label>
              <input className="input" name="city" value={data.city} onChange={handleChange} placeholder="Ej. Mexicali" />
              <ErrorText field="city" />
            </div>

            <div className="lg:col-span-3">
              <label className="label">Dirección opcional</label>
              <input className="input" name="address" value={data.address} onChange={handleChange} placeholder="Ej. Colonia o dirección de referencia" />
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="text-2xl font-black">Información médica</h3>
            <p className="mt-1 text-sm font-bold text-slate-500">Escribe datos separados por coma cuando aplique.</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div>
              <label className="label">Alergias</label>
              <textarea className="input min-h-[110px] resize-none" name="allergies" value={data.allergies} onChange={handleChange} placeholder="Ej. Penicilina, mariscos o Ninguna" />
              <ErrorText field="allergies" />
            </div>

            <div>
              <label className="label">Medicamentos actuales</label>
              <textarea className="input min-h-[110px] resize-none" name="medications" value={data.medications} onChange={handleChange} placeholder="Ej. Insulina, loratadina o Ninguno" />
              <ErrorText field="medications" />
            </div>

            <div>
              <label className="label">Condiciones médicas</label>
              <textarea className="input min-h-[110px] resize-none" name="conditions" value={data.conditions} onChange={handleChange} placeholder="Ej. Asma, diabetes, hipertensión o Ninguna" />
              <ErrorText field="conditions" />
            </div>

            <div>
              <label className="label">Cirugías o antecedentes</label>
              <textarea className="input min-h-[110px] resize-none" name="surgeries" value={data.surgeries} onChange={handleChange} placeholder="Ej. Apendicitis 2020 o Ninguna" />
            </div>
          </div>

          <div className="mt-10 border-t border-slate-200 pt-8">
            <h3 className="text-2xl font-black">Contactos importantes</h3>
            <p className="mt-1 text-sm font-bold text-slate-500">Datos útiles para emergencias o seguimiento médico.</p>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="label">Contacto de emergencia</label>
              <input className="input" name="emergencyName" value={data.emergencyName} onChange={handleChange} placeholder="Ej. María López" />
              <ErrorText field="emergencyName" />
            </div>

            <div>
              <label className="label">Teléfono de emergencia</label>
              <input className="input" name="emergencyPhone" value={data.emergencyPhone} onChange={handleChange} placeholder="Ej. 6869876543" />
              <ErrorText field="emergencyPhone" />
            </div>

            <div>
              <label className="label">Médico de confianza</label>
              <input className="input" name="doctorName" value={data.doctorName} onChange={handleChange} placeholder="Ej. Dr. Pérez" />
            </div>

            <div>
              <label className="label">Teléfono del médico</label>
              <input className="input" name="doctorPhone" value={data.doctorPhone} onChange={handleChange} placeholder="Ej. 6860000000" />
            </div>

            <div className="lg:col-span-2">
              <label className="label">Seguro médico</label>
              <input className="input" name="insurance" value={data.insurance} onChange={handleChange} placeholder="Ej. IMSS, ISSSTE, seguro privado o Ninguno" />
            </div>

            <div className="lg:col-span-2">
              <label className="label">Notas importantes</label>
              <input className="input" name="notes" value={data.notes} onChange={handleChange} placeholder="Ej. No administrar ibuprofeno, usa lentes, etc." />
            </div>
          </div>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 md:flex-row md:items-center">
            <p className="text-sm font-bold text-slate-500">
              Los datos se guardan automáticamente en este navegador.
            </p>

            <button onClick={onValidate} className="btn-primary inline-flex items-center gap-2">
              <Save size={18} />
              Validar ficha médica
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}