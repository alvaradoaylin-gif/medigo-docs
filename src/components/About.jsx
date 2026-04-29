import { Clock, FileCheck2, HeartHandshake, ShieldAlert } from "lucide-react"

export default function About() {
  const cards = [
    {
      icon: <ShieldAlert />,
      title: "Protege",
      text: "Organiza datos importantes como alergias, medicamentos y contacto de emergencia.",
    },
    {
      icon: <Clock />,
      title: "Ahorra tiempo",
      text: "Evita buscar información médica en momentos de presión o urgencia.",
    },
    {
      icon: <FileCheck2 />,
      title: "Genera",
      text: "Crea documentos PDF útiles para emergencias, consultas médicas o viajes.",
    },
    {
      icon: <HeartHandshake />,
      title: "Acompaña",
      text: "Sirve para estudiantes, familias, personas mayores, deportistas o personas que viajan.",
    },
  ]

  return (
    <section id="about" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal rounded-[2.5rem] bg-ink p-8 text-white shadow-premium md:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div>
              <span className="mb-5 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-black text-sky-200">
                About MediGo Docs
              </span>

              <h2 className="text-4xl font-black leading-tight tracking-[-0.05em] md:text-6xl">
                Una app útil, no solo un formulario.
              </h2>

              <p className="mt-6 text-lg leading-8 text-slate-300">
                MediGo Docs nace como una herramienta web para organizar información médica personal y convertirla en documentos claros, visuales y fáciles de consultar.
              </p>

              <p className="mt-4 leading-7 text-slate-300">
                La aplicación permite crear una ficha médica de emergencia y un resumen médico para consulta, ayudando a tener datos importantes disponibles cuando más se necesitan.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {cards.map((card) => (
                <div key={card.title} className="premium-hover rounded-[2rem] bg-white p-6 text-ink">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-sky-50 text-medical">
                    {card.icon}
                  </div>

                  <h3 className="text-xl font-black">{card.title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{card.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-[2rem] bg-white/10 p-6">
            <p className="text-xl font-black">Problema que resuelve</p>
            <p className="mt-3 leading-8 text-slate-300">
              Muchas personas no tienen su información médica básica organizada. En una emergencia, consulta o viaje, datos como alergias, medicamentos o contactos pueden ser difíciles de encontrar. MediGo Docs soluciona esto creando documentos claros y un modo emergencia visible desde cualquier dispositivo.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}