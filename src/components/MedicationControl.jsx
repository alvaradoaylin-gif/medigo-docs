import { useEffect, useRef, useState } from "react"
import html2canvas from "html2canvas"
import { Download, Pill, Plus, Trash2 } from "lucide-react"

const initialMedication = {
  name: "",
  dose: "",
  frequency: "",
  time: "",
  reason: "",
  startDate: "",
}

export default function MedicationControl() {
  const [medication, setMedication] = useState(initialMedication)

  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem("medigo-medications-list")
    return saved ? JSON.parse(saved) : []
  })

  const imageRef = useRef(null)

  useEffect(() => {
    localStorage.setItem("medigo-medications-list", JSON.stringify(medications))
  }, [medications])

  function handleChange(event) {
    const { name, value } = event.target

    setMedication((current) => ({
      ...current,
      [name]: value,
    }))
  }

  function addMedication() {
    if (!medication.name.trim() || !medication.dose.trim() || !medication.frequency.trim()) {
      alert("Completa al menos nombre, dosis y frecuencia del medicamento.")
      return
    }

    setMedications((current) => [
      ...current,
      {
        ...medication,
        id: Date.now(),
      },
    ])

    setMedication(initialMedication)
  }

  function deleteMedication(id) {
    setMedications((current) => current.filter((item) => item.id !== id))
  }

  async function downloadMedicationPNG() {
    if (!imageRef.current) return

    const canvas = await html2canvas(imageRef.current, {
      backgroundColor: "#f8fafc",
      scale: 3,
      useCORS: true,
    })

    const image = canvas.toDataURL("image/png")
    const link = document.createElement("a")
    link.href = image
    link.download = "MediGo_Control_Medicamentos.png"
    link.click()
  }

  const previewMeds = medications.slice(0, 4)

  return (
    <section id="medicamentos" className="bg-white px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-10 max-w-3xl">
          <span className="badge mb-4">
            <Pill size={16} />
            Control de medicamentos
          </span>

          <h2 className="section-title">Control visual de medicamentos.</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Registra medicamentos y descarga una imagen PNG tipo tarjeta médica, con diseño limpio y fácil de leer.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="reveal glass-card rounded-[2rem] p-6 shadow-premium">
            <h3 className="mb-5 text-2xl font-black">Agregar medicamento</h3>

            <div className="grid gap-4">
              <div>
                <label className="label">Nombre del medicamento</label>
                <input
                  className="input"
                  name="name"
                  value={medication.name}
                  onChange={handleChange}
                  placeholder="Ej. Ibuprofeno"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="label">Dosis</label>
                  <input
                    className="input"
                    name="dose"
                    value={medication.dose}
                    onChange={handleChange}
                    placeholder="Ej. 1 tableta"
                  />
                </div>

                <div>
                  <label className="label">Frecuencia</label>
                  <input
                    className="input"
                    name="frequency"
                    value={medication.frequency}
                    onChange={handleChange}
                    placeholder="Ej. Cada 8 horas"
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="label">Hora</label>
                  <input
                    className="input"
                    name="time"
                    type="time"
                    value={medication.time}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label className="label">Fecha de inicio</label>
                  <input
                    className="input"
                    name="startDate"
                    type="date"
                    value={medication.startDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div>
                <label className="label">Motivo</label>
                <input
                  className="input"
                  name="reason"
                  value={medication.reason}
                  onChange={handleChange}
                  placeholder="Ej. Dolor, alergia, tratamiento"
                />
              </div>

              <button onClick={addMedication} className="btn-primary inline-flex items-center justify-center gap-2">
                <Plus size={18} />
                Agregar medicamento
              </button>
            </div>

            {medications.length > 0 && (
              <div className="mt-6 grid gap-3">
                {medications.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                    <div>
                      <p className="font-black text-ink">{item.name}</p>
                      <p className="text-sm font-bold text-slate-500">
                        {item.dose} · {item.frequency}
                      </p>
                    </div>

                    <button
                      onClick={() => deleteMedication(item.id)}
                      className="grid h-10 w-10 place-items-center rounded-xl bg-red-50 text-red-500 transition hover:bg-red-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="reveal reveal-delay-1">
            <div className="overflow-x-auto rounded-[2rem] bg-white p-5 shadow-premium">
              <div
                ref={imageRef}
                style={{
                  width: "820px",
                  minHeight: "560px",
                  borderRadius: "34px",
                  overflow: "hidden",
                  background: "#f8fafc",
                  position: "relative",
                  color: "#0f172a",
                  fontFamily: "Inter, Arial, sans-serif",
                  padding: "24px",
                }}
              >
                <div
                  style={{
                    background: "linear-gradient(135deg, #0ea5e9 0%, #0f172a 100%)",
                    borderRadius: "28px",
                    padding: "26px",
                    color: "#ffffff",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      width: "240px",
                      height: "240px",
                      borderRadius: "999px",
                      background: "rgba(255,255,255,0.14)",
                      right: "-80px",
                      top: "-110px",
                    }}
                  />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
                    <div>
                      <p style={{ margin: 0, color: "#bae6fd", fontSize: "17px", fontWeight: "950" }}>
                        MEDIGO DOCS
                      </p>

                      <h3 style={{ margin: "8px 0 0", fontSize: "38px", lineHeight: "0.95", fontWeight: "950" }}>
                        Control de Medicamentos
                      </h3>

                      <p style={{ margin: "12px 0 0", color: "#e0f2fe", fontSize: "17px", fontWeight: "700" }}>
                        Imagen médica para guardar o compartir
                      </p>
                    </div>

                    <div
                      style={{
                        width: "78px",
                        height: "78px",
                        borderRadius: "24px",
                        background: "#ffffff",
                        display: "grid",
                        placeItems: "center",
                        color: "#0ea5e9",
                        fontSize: "40px",
                        fontWeight: "950",
                      }}
                    >
                      Rx
                    </div>
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: previewMeds.length === 1 ? "1fr" : "1fr 1fr",
                    gap: "16px",
                    marginTop: "18px",
                  }}
                >
                  {previewMeds.length === 0 ? (
                    <div
                      style={{
                        gridColumn: "1 / -1",
                        background: "#ffffff",
                        border: "3px dashed #cbd5e1",
                        borderRadius: "26px",
                        padding: "52px",
                        textAlign: "center",
                      }}
                    >
                      <p style={{ margin: 0, fontSize: "28px", fontWeight: "950", color: "#334155" }}>
                        Sin medicamentos registrados
                      </p>
                      <p style={{ margin: "10px 0 0", fontSize: "17px", fontWeight: "800", color: "#64748b" }}>
                        Agrega medicamentos para generar tu imagen.
                      </p>
                    </div>
                  ) : (
                    previewMeds.map((item, index) => {
                      const colors = [
                        ["#e0f2fe", "#0284c7"],
                        ["#dcfce7", "#059669"],
                        ["#fef3c7", "#d97706"],
                        ["#fee2e2", "#dc2626"],
                      ]

                      const [bg, accent] = colors[index % colors.length]

                      return (
                        <div
                          key={item.id}
                          style={{
                            background: "#ffffff",
                            borderRadius: "26px",
                            padding: "22px",
                            boxShadow: "0 16px 34px rgba(15, 23, 42, 0.10)",
                            border: "1px solid #e2e8f0",
                          }}
                        >
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "14px" }}>
                            <div
                              style={{
                                width: "54px",
                                height: "54px",
                                borderRadius: "18px",
                                background: bg,
                                color: accent,
                                display: "grid",
                                placeItems: "center",
                                fontSize: "28px",
                                fontWeight: "950",
                              }}
                            >
                              +
                            </div>

                            <div
                              style={{
                                background: bg,
                                color: accent,
                                borderRadius: "999px",
                                padding: "8px 12px",
                                fontSize: "14px",
                                fontWeight: "950",
                              }}
                            >
                              {item.time || "Sin hora"}
                            </div>
                          </div>

                          <p style={{ margin: "18px 0 0", color: accent, fontSize: "15px", fontWeight: "950" }}>
                            MEDICAMENTO
                          </p>

                          <h4 style={{ margin: "6px 0 0", fontSize: "28px", lineHeight: "1", fontWeight: "950" }}>
                            {item.name}
                          </h4>

                          <div style={{ display: "grid", gap: "10px", marginTop: "18px" }}>
                            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                              <div style={{ width: "34px", height: "34px", borderRadius: "12px", background: "#f1f5f9", display: "grid", placeItems: "center" }}>
                                💊
                              </div>
                              <p style={{ margin: 0, fontSize: "18px", fontWeight: "900" }}>
                                {item.dose}
                              </p>
                            </div>

                            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                              <div style={{ width: "34px", height: "34px", borderRadius: "12px", background: "#f1f5f9", display: "grid", placeItems: "center" }}>
                                ⏱
                              </div>
                              <p style={{ margin: 0, fontSize: "18px", fontWeight: "900" }}>
                                {item.frequency}
                              </p>
                            </div>

                            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                              <div style={{ width: "34px", height: "34px", borderRadius: "12px", background: "#f1f5f9", display: "grid", placeItems: "center" }}>
                                📅
                              </div>
                              <p style={{ margin: 0, fontSize: "16px", fontWeight: "800", color: "#475569" }}>
                                Inicio: {item.startDate || "No especificado"}
                              </p>
                            </div>
                          </div>

                          <div
                            style={{
                              marginTop: "16px",
                              background: "#f8fafc",
                              borderRadius: "18px",
                              padding: "14px",
                            }}
                          >
                            <p style={{ margin: 0, color: "#64748b", fontSize: "13px", fontWeight: "950" }}>
                              MOTIVO
                            </p>
                            <p style={{ margin: "5px 0 0", fontSize: "16px", fontWeight: "900" }}>
                              {item.reason || "No especificado"}
                            </p>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>

                <div
                  style={{
                    marginTop: "18px",
                    background: "#ffffff",
                    borderRadius: "22px",
                    padding: "14px 18px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    border: "1px solid #e2e8f0",
                  }}
                >
                  <p style={{ margin: 0, fontSize: "13px", fontWeight: "850", color: "#475569" }}>
                    Esta imagen es informativa y no sustituye indicaciones médicas profesionales.
                  </p>

                  <p style={{ margin: 0, fontSize: "15px", fontWeight: "950", color: "#0ea5e9" }}>
                    MediGo Docs
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={downloadMedicationPNG}
              className="btn-primary mt-5 inline-flex w-full items-center justify-center gap-2"
            >
              <Download size={18} />
              Descargar control como PNG
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}