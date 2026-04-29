import { AlertTriangle, ArrowRight, FileHeart, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react"

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden px-5 py-20 lg:py-28">
      <div className="absolute left-[-120px] top-[-120px] h-80 w-80 rounded-full bg-sky-200 blur-3xl" />
      <div className="absolute bottom-[-140px] right-[-100px] h-96 w-96 rounded-full bg-emerald-200 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal">
          <span className="badge mb-6 pulse-soft">
            <ShieldCheck size={16} />
            Información vital lista cuando más importa
          </span>

          <h1 className="max-w-4xl text-5xl font-black leading-[0.95] tracking-[-0.06em] text-ink md:text-7xl">
            Tu ficha médica personal, clara y siempre lista.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            MediGo Docs organiza información médica importante y genera documentos útiles para emergencias, consultas, viajes o situaciones donde cada dato cuenta.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#perfil" className="btn-primary inline-flex items-center justify-center gap-2">
              Crear mi ficha
              <ArrowRight size={18} />
            </a>

            <a href="#emergencia" className="btn-secondary inline-flex items-center justify-center">
              Ver modo emergencia
            </a>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            <div className="glass-card premium-hover reveal reveal-delay-1 rounded-3xl p-5 shadow-soft">
              <p className="text-3xl font-black text-ink">2</p>
              <p className="text-sm font-bold text-slate-500">PDF médicos</p>
            </div>

            <div className="glass-card premium-hover reveal reveal-delay-2 rounded-3xl p-5 shadow-soft">
              <p className="text-3xl font-black text-ink">24/7</p>
              <p className="text-sm font-bold text-slate-500">Modo emergencia</p>
            </div>

            <div className="glass-card premium-hover reveal reveal-delay-3 rounded-3xl p-5 shadow-soft">
              <p className="text-3xl font-black text-ink">100%</p>
              <p className="text-sm font-bold text-slate-500">Responsive</p>
            </div>
          </div>
        </div>

        <div className="glass-card premium-hover float-animation reveal reveal-delay-2 rounded-[2rem] p-6 shadow-premium">
          <div className="rounded-[1.5rem] bg-ink p-6 text-white">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-bold text-sky-200">Vista de emergencia</p>
                <p className="text-2xl font-black">Datos críticos</p>
              </div>

              <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-500">
                <AlertTriangle />
              </div>
            </div>

            <div className="rounded-3xl bg-red-500 p-5">
              <p className="text-sm font-bold text-red-100">ALERTA MÉDICA</p>
              <p className="mt-1 text-4xl font-black">O+</p>
              <p className="mt-2 text-sm font-bold">Alergia: Penicilina</p>
            </div>

            <div className="mt-4 grid gap-3">
              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-ink">
                <FileHeart className="text-medical" />
                <div>
                  <p className="font-black">Ficha de emergencia</p>
                  <p className="text-sm text-slate-500">Lista para descargar</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-ink">
                <Stethoscope className="text-mint" />
                <div>
                  <p className="font-black">Resumen de consulta</p>
                  <p className="text-sm text-slate-500">Ordenado para el médico</p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 text-ink">
                <HeartPulse className="text-danger" />
                <div>
                  <p className="font-black">Contacto rápido</p>
                  <p className="text-sm text-slate-500">Información vital visible</p>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-sm font-bold text-slate-500">
            Diseñada para emergencias, consultas y viajes.
          </p>
        </div>
      </div>
    </section>
  )
}