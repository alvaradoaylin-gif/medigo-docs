import { HeartPulse, Menu, X } from "lucide-react"
import { useState } from "react"

export default function Header() {
  const [open, setOpen] = useState(false)

const links = [
  { label: "Inicio", href: "#inicio" },
  { label: "Perfil", href: "#perfil" },
  { label: "Emergencia", href: "#emergencia" },
  { label: "Medicamentos", href: "#medicamentos" },
  { label: "Tarjeta", href: "#emergency-pass" },
  { label: "Documentos", href: "#documentos" },
  { label: "About", href: "#about" },
]

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <a href="#inicio" className="flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-medical text-white shadow-soft">
            <HeartPulse size={24} />
          </div>

          <div>
            <p className="text-lg font-black leading-none tracking-tight">MediGo Docs</p>
            <p className="text-xs font-bold text-slate-500">Salud personal organizada</p>
          </div>
        </a>

        <nav className="hidden items-center gap-2 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm font-bold text-slate-600 transition hover:bg-slate-100 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#emergencia" className="hidden btn-danger lg:inline-flex">
          Modo emergencia
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-slate-200 bg-white lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-5 py-4 lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-bold text-slate-700 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}