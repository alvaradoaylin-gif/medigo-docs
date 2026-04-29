import { Download, FileHeart, FileText, Stethoscope } from "lucide-react"
import { downloadConsultationPDF, downloadEmergencyPDF } from "../utils/pdf"
import { getAgeFromDate } from "../utils/health"

export default function Documents({ data, onValidate }) {
  function handleEmergencyPDF() {
    if (!onValidate()) return
    downloadEmergencyPDF(data)
  }

  function handleConsultationPDF() {
    if (!onValidate()) return
    downloadConsultationPDF(data)
  }

  return (
    <section id="documentos" className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-10 max-w-3xl">
          <span className="badge mb-4">
            <FileText size={16} />
            Documentos
          </span>

          <h2 className="section-title">Genera documentos médicos útiles.</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            La app convierte tu información en dos formatos claros, descargables y listos para usar.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          <div className="reveal reveal-delay-1 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-premium">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-red-100 text-red-600">
                <FileHeart />
              </div>

              <div>
                <h3 className="text-2xl font-black">Ficha Médica de Emergencia</h3>
                <p className="text-sm font-bold text-slate-500">Documento 1</p>
              </div>
            </div>

            <div className="rounded-3xl bg-red-50 p-6">
              <p className="text-sm font-black text-red-600">Vista previa</p>
              <h4 className="mt-2 text-3xl font-black text-ink">{data.fullName || "Nombre de la persona"}</h4>

              <div className="mt-6 grid gap-3 text-sm md:grid-cols-2">
                <p><strong>Sangre:</strong> {data.bloodType || "Pendiente"}</p>
                <p><strong>Edad:</strong> {data.birthDate ? `${getAgeFromDate(data.birthDate)} años` : "Pendiente"}</p>
                <p><strong>Alergias:</strong> {data.allergies || "Pendiente"}</p>
                <p><strong>Contacto:</strong> {data.emergencyName || "Pendiente"}</p>
              </div>
            </div>

            <button onClick={handleEmergencyPDF} className="btn-danger mt-6 inline-flex w-full items-center justify-center gap-2">
              <Download size={18} />
              Descargar ficha de emergencia
            </button>
          </div>

          <div className="reveal reveal-delay-2 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-premium">
            <div className="mb-5 flex items-center gap-3">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-100 text-medical">
                <Stethoscope />
              </div>

              <div>
                <h3 className="text-2xl font-black">Resumen Médico para Consulta</h3>
                <p className="text-sm font-bold text-slate-500">Documento 2</p>
              </div>
            </div>

            <div className="rounded-3xl bg-sky-50 p-6">
              <p className="text-sm font-black text-sky-700">Vista previa</p>
              <h4 className="mt-2 text-3xl font-black text-ink">Resumen clínico</h4>

              <div className="mt-6 grid gap-3 text-sm">
                <p><strong>Medicamentos:</strong> {data.medications || "Pendiente"}</p>
                <p><strong>Condiciones:</strong> {data.conditions || "Pendiente"}</p>
                <p><strong>Cirugías:</strong> {data.surgeries || "No especificado"}</p>
                <p><strong>Médico:</strong> {data.doctorName || "No especificado"}</p>
              </div>
            </div>

            <button onClick={handleConsultationPDF} className="btn-primary mt-6 inline-flex w-full items-center justify-center gap-2">
              <Download size={18} />
              Descargar resumen médico
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}