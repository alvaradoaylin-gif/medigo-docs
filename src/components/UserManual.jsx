import { BookOpen, Download } from "lucide-react"
import { downloadManualPDF } from "../utils/pdf"

export default function UserManual() {
  return (
    <section id="manual" className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal rounded-[2rem] border border-slate-200 bg-white p-8 shadow-premium md:p-10">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="badge mb-4">
                <BookOpen size={16} />
                Manual de usuario
              </span>

              <h2 className="section-title">Manual integrado en la app.</h2>

              <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
                MediGo Docs genera su propio manual de usuario en PDF con objetivo, funciones, pasos de uso, documentos generados y validaciones.
              </p>
            </div>

            <button onClick={downloadManualPDF} className="btn-primary inline-flex items-center justify-center gap-2">
              <Download size={18} />
              Descargar manual PDF
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}