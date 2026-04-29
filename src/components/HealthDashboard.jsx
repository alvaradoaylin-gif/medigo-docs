import { Activity, AlertTriangle, CalendarHeart, ContactRound, HeartPulse, ShieldCheck } from "lucide-react"
import { calculateProfileProgress, getAgeFromDate, getPreparednessLevel, getEmergencyId } from "../utils/health"

export default function HealthDashboard({ data }) {
  const progress = calculateProfileProgress(data)
  const level = getPreparednessLevel(progress)

  const cards = [
    {
      icon: <HeartPulse size={23} />,
      label: "Ficha médica",
      value: `${progress}%`,
      detail: level.label,
      color: level.color,
    },
    {
      icon: <Activity size={23} />,
      label: "Tipo de sangre",
      value: data.bloodType || "Pendiente",
      detail: "Dato crítico",
      color: "bg-red-100 text-red-700",
    },
    {
      icon: <ContactRound size={23} />,
      label: "Contacto SOS",
      value: data.emergencyName || "Pendiente",
      detail: data.emergencyPhone || "Sin teléfono",
      color: "bg-sky-100 text-sky-700",
    },
    {
      icon: <CalendarHeart size={23} />,
      label: "Edad",
      value: data.birthDate ? `${getAgeFromDate(data.birthDate)} años` : "Pendiente",
      detail: `ID: ${getEmergencyId(data)}`,
      color: "bg-violet-100 text-violet-700",
    },
  ]

  return (
    <section className="px-5 pb-10">
      <div className="mx-auto max-w-7xl">
        <div className="reveal rounded-[2rem] bg-white p-6 shadow-premium">
          <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <span className="badge mb-3">
                <ShieldCheck size={16} />
                Diagnóstico MediGo
              </span>

              <h2 className="text-3xl font-black tracking-[-0.04em] text-ink">
                Estado de tu información médica
              </h2>

              <p className="mt-2 text-slate-600">
                La app analiza si tu ficha cuenta con los datos más importantes para una emergencia.
              </p>
            </div>

            <span className={`rounded-full px-5 py-3 text-sm font-black ${level.color}`}>
              {level.label}
            </span>
          </div>

          <div className="mb-7">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-black text-slate-600">Ficha completada</p>
              <p className="text-sm font-black text-medical">{progress}%</p>
            </div>

            <div className="h-4 overflow-hidden rounded-full bg-slate-100">
              <div
                className={`h-full rounded-full transition-all duration-500 ${level.bar}`}
                style={{ width: `${progress}%` }}
              />
            </div>

            <p className="mt-3 text-sm font-bold text-slate-500">{level.message}</p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {cards.map((card, index) => (
              <div
                key={card.label}
                className={`premium-hover reveal reveal-delay-${index < 3 ? index + 1 : 3} rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5`}
              >
                <div className={`mb-4 grid h-12 w-12 place-items-center rounded-2xl ${card.color}`}>
                  {card.icon}
                </div>

                <p className="text-sm font-bold text-slate-500">{card.label}</p>
                <p className="mt-1 text-2xl font-black text-ink">{card.value}</p>
                <p className="mt-1 text-sm font-bold text-slate-500">{card.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-[1.5rem] bg-ink p-5 text-white">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-1 text-amber" />
              <p className="leading-7 text-slate-300">
                Esta app no sustituye una consulta médica. Su función es organizar información personal para que pueda consultarse de forma rápida y clara.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}