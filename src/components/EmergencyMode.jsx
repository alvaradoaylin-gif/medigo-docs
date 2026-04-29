import { AlertTriangle, Copy, Phone, ShieldAlert } from "lucide-react"
import { useState } from "react"
import { buildEmergencyText, getAgeFromDate, getEmergencyId } from "../utils/health"

export default function EmergencyMode({ data }) {
  const [copied, setCopied] = useState(false)

  async function copyEmergencyInfo() {
    await navigator.clipboard.writeText(buildEmergencyText(data))
    setCopied(true)

    setTimeout(() => {
      setCopied(false)
    }, 1800)
  }

  return (
    <section id="emergencia" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-10 max-w-3xl">
          <span className="badge mb-4">
            <ShieldAlert size={16} />
            Modo emergencia
          </span>

          <h2 className="section-title">Información vital en pantalla grande.</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Esta vista muestra los datos más importantes de forma clara para que puedan consultarse rápido en una situación urgente.
          </p>
        </div>

        <div className="reveal reveal-delay-1 overflow-hidden rounded-[2.5rem] bg-red-500 shadow-premium">
          <div className="grid gap-0 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="p-8 text-white md:p-10">
              <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-white/15 px-4 py-2 font-black">
                <AlertTriangle size={18} />
                EMERGENCIA MÉDICA
              </div>

              <p className="text-sm font-black text-red-100">Nombre</p>
              <h3 className="mt-2 text-4xl font-black leading-tight md:text-6xl">
                {data.fullName || "Nombre pendiente"}
              </h3>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-white/15 p-5">
                  <p className="text-sm font-bold text-red-100">Tipo de sangre</p>
                  <p className="mt-1 text-5xl font-black">{data.bloodType || "--"}</p>
                </div>

                <div className="rounded-3xl bg-white/15 p-5">
                  <p className="text-sm font-bold text-red-100">Edad</p>
                  <p className="mt-1 text-5xl font-black">
                    {data.birthDate ? getAgeFromDate(data.birthDate) : "--"}
                  </p>
                </div>
              </div>

              <p className="mt-6 rounded-2xl bg-white px-4 py-3 text-sm font-black text-red-600">
                ID: {getEmergencyId(data)}
              </p>
            </div>

            <div className="bg-white p-8 md:p-10">
              <div className="grid gap-5">
                <div className="rounded-3xl bg-red-50 p-5">
                  <p className="text-sm font-black text-red-600">Alergias</p>
                  <p className="mt-2 text-2xl font-black text-ink">{data.allergies || "No especificadas"}</p>
                </div>

                <div className="rounded-3xl bg-sky-50 p-5">
                  <p className="text-sm font-black text-sky-700">Medicamentos</p>
                  <p className="mt-2 text-xl font-black text-ink">{data.medications || "No especificados"}</p>
                </div>

                <div className="rounded-3xl bg-emerald-50 p-5">
                  <p className="text-sm font-black text-emerald-700">Condiciones médicas</p>
                  <p className="mt-2 text-xl font-black text-ink">{data.conditions || "No especificadas"}</p>
                </div>

                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm font-black text-slate-500">Contacto de emergencia</p>
                  <p className="mt-2 text-2xl font-black text-ink">{data.emergencyName || "Pendiente"}</p>
                  <p className="mt-1 text-lg font-bold text-slate-600">{data.emergencyPhone || "Sin teléfono"}</p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row">
                  <a
                    href={data.emergencyPhone ? `tel:${data.emergencyPhone}` : "#"}
                    className="btn-danger inline-flex flex-1 items-center justify-center gap-2"
                  >
                    <Phone size={18} />
                    Llamar contacto
                  </a>

                  <button onClick={copyEmergencyInfo} className="btn-secondary inline-flex flex-1 items-center justify-center gap-2">
                    <Copy size={18} />
                    {copied ? "Copiado" : "Copiar datos"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-sm font-bold text-slate-500">
          En una emergencia real, siempre se debe contactar a servicios médicos profesionales.
        </p>
      </div>
    </section>
  )
}