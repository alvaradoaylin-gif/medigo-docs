import { HeartPulse } from "lucide-react"

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white px-5 py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-medical text-white">
            <HeartPulse size={22} />
          </div>

          <div>
            <p className="font-black">MediGo Docs</p>
            <p className="text-sm font-bold text-slate-500">Información médica personal organizada</p>
          </div>
        </div>

        <p className="text-sm font-bold text-slate-500">
          Proyecto de Desarrollo Web · Examen Parcial 2
        </p>
      </div>
    </footer>
  )
}