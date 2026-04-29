import { Download, IdCard, QrCode } from "lucide-react"
import { useRef } from "react"
import html2canvas from "html2canvas"
import { getAgeFromDate, getEmergencyId } from "../utils/health"

function VisualQR({ id }) {
  const text = id || "MEDIGO"
  const seed = text.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0)

  return (
    <div
      style={{
        width: "125px",
        height: "125px",
        background: "#ffffff",
        borderRadius: "18px",
        padding: "11px",
        display: "grid",
        gridTemplateColumns: "repeat(9, 1fr)",
        gap: "4px",
        boxShadow: "0 14px 32px rgba(15, 23, 42, 0.22)",
      }}
    >
      {Array.from({ length: 81 }).map((_, index) => {
        const active =
          index % 2 === 0 ||
          index % 7 === 0 ||
          (index + seed) % 6 === 0 ||
          [0, 1, 2, 9, 18, 6, 7, 8, 17, 26, 54, 63, 72, 73, 74].includes(index)

        return (
          <div
            key={index}
            style={{
              borderRadius: "4px",
              background: active ? "#0f172a" : "#e2e8f0",
            }}
          />
        )
      })}
    </div>
  )
}

export default function EmergencyPass({ data }) {
  const passRef = useRef(null)
  const emergencyId = getEmergencyId(data)

  async function downloadPassPNG() {
    if (!passRef.current) return

    const canvas = await html2canvas(passRef.current, {
      backgroundColor: "#f8fafc",
      scale: 3,
      useCORS: true,
    })

    const image = canvas.toDataURL("image/png")
    const link = document.createElement("a")
    link.href = image
    link.download = "MediGo_Emergency_Pass.png"
    link.click()
  }

  return (
    <section id="emergency-pass" className="px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="reveal mb-10 max-w-3xl">
          <span className="badge mb-4">
            <IdCard size={16} />
            Emergency Pass
          </span>

          <h2 className="section-title">Tarjeta visual de emergencia.</h2>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            Genera una credencial en PNG con datos esenciales, código visual e información de contacto.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.55fr] lg:items-center">
          <div className="overflow-x-auto rounded-[2rem] bg-white p-5 shadow-premium">
            <div
              ref={passRef}
              style={{
                width: "820px",
                height: "540px",
                borderRadius: "34px",
                overflow: "hidden",
                background: "linear-gradient(135deg, #07111f 0%, #0f172a 48%, #082f49 100%)",
                position: "relative",
                color: "#ffffff",
                fontFamily: "Inter, Arial, sans-serif",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  width: "310px",
                  height: "310px",
                  borderRadius: "999px",
                  background: "rgba(14, 165, 233, 0.28)",
                  filter: "blur(20px)",
                  right: "-110px",
                  top: "-120px",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  width: "330px",
                  height: "330px",
                  borderRadius: "999px",
                  background: "rgba(239, 68, 68, 0.22)",
                  filter: "blur(20px)",
                  left: "-140px",
                  bottom: "-140px",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  inset: "24px",
                  borderRadius: "28px",
                  border: "2px solid rgba(255,255,255,0.12)",
                  padding: "28px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "28px" }}>
                  <div>
                    <div
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "10px",
                        background: "#ef4444",
                        color: "#ffffff",
                        padding: "10px 16px",
                        borderRadius: "999px",
                        fontWeight: "950",
                        fontSize: "17px",
                        letterSpacing: "0.4px",
                      }}
                    >
                      MEDIGO EMERGENCY PASS
                    </div>

                    <p
                      style={{
                        margin: "28px 0 7px",
                        color: "#93c5fd",
                        fontSize: "15px",
                        fontWeight: "950",
                        textTransform: "uppercase",
                        letterSpacing: "2px",
                      }}
                    >
                      Nombre completo
                    </p>

                    <h3
                      style={{
                        margin: 0,
                        fontSize: "44px",
                        lineHeight: "0.95",
                        fontWeight: "950",
                        maxWidth: "470px",
                        textTransform: "capitalize",
                        wordBreak: "break-word",
                      }}
                    >
                      {data.fullName || "Nombre pendiente"}
                    </h3>

                    <div style={{ display: "flex", gap: "14px", marginTop: "24px" }}>
                      <div
                        style={{
                          width: "150px",
                          background: "#ffffff",
                          color: "#0f172a",
                          padding: "16px",
                          borderRadius: "22px",
                        }}
                      >
                        <p style={{ margin: 0, color: "#ef4444", fontWeight: "950", fontSize: "14px" }}>SANGRE</p>
                        <p style={{ margin: "6px 0 0", fontWeight: "950", fontSize: "38px" }}>
                          {data.bloodType || "--"}
                        </p>
                      </div>

                      <div
                        style={{
                          width: "150px",
                          background: "#ffffff",
                          color: "#0f172a",
                          padding: "16px",
                          borderRadius: "22px",
                        }}
                      >
                        <p style={{ margin: 0, color: "#0284c7", fontWeight: "950", fontSize: "14px" }}>EDAD</p>
                        <p style={{ margin: "6px 0 0", fontWeight: "950", fontSize: "38px" }}>
                          {data.birthDate ? getAgeFromDate(data.birthDate) : "--"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: "center" }}>
                    <VisualQR id={emergencyId} />

                    <div
                      style={{
                        marginTop: "12px",
                        background: "#ffffff",
                        color: "#0f172a",
                        borderRadius: "999px",
                        padding: "8px 13px",
                        fontWeight: "950",
                        fontSize: "13px",
                      }}
                    >
                      {emergencyId}
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px" }}>
                  <div style={{ background: "#ffffff", color: "#0f172a", borderRadius: "22px", padding: "16px" }}>
                    <p style={{ margin: 0, color: "#ef4444", fontSize: "13px", fontWeight: "950" }}>ALERGIAS</p>
                    <p style={{ margin: "8px 0 0", fontSize: "18px", fontWeight: "950", wordBreak: "break-word" }}>
                      {data.allergies || "No especificadas"}
                    </p>
                  </div>

                  <div style={{ background: "#ffffff", color: "#0f172a", borderRadius: "22px", padding: "16px" }}>
                    <p style={{ margin: 0, color: "#0284c7", fontSize: "13px", fontWeight: "950" }}>MEDICAMENTOS</p>
                    <p style={{ margin: "8px 0 0", fontSize: "18px", fontWeight: "950", wordBreak: "break-word" }}>
                      {data.medications || "No especificados"}
                    </p>
                  </div>

                  <div style={{ background: "#ffffff", color: "#0f172a", borderRadius: "22px", padding: "16px" }}>
                    <p style={{ margin: 0, color: "#10b981", fontSize: "13px", fontWeight: "950" }}>CONTACTO SOS</p>
                    <p style={{ margin: "8px 0 0", fontSize: "18px", fontWeight: "950", wordBreak: "break-word" }}>
                      {data.emergencyName || "Pendiente"}
                    </p>
                    <p style={{ margin: "4px 0 0", fontSize: "15px", fontWeight: "800", color: "#475569" }}>
                      {data.emergencyPhone || "Sin teléfono"}
                    </p>
                  </div>
                </div>

                <div
                  style={{
                    background: "#ef4444",
                    borderRadius: "22px",
                    padding: "15px 18px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "20px",
                  }}
                >
                  <div>
                    <p style={{ margin: 0, fontSize: "13px", fontWeight: "950" }}>NOTA IMPORTANTE</p>
                    <p style={{ margin: "5px 0 0", fontSize: "16px", fontWeight: "800", wordBreak: "break-word" }}>
                      {data.notes || "Consultar ficha médica completa y contactar al número de emergencia."}
                    </p>
                  </div>

                  <p style={{ margin: 0, fontSize: "14px", fontWeight: "950", whiteSpace: "nowrap" }}>
                    MEDIGO DOCS
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-7 shadow-premium">
            <div className="grid h-14 w-14 place-items-center rounded-2xl bg-sky-50 text-medical">
              <IdCard size={28} />
            </div>

            <h3 className="mt-5 text-3xl font-black">Tarjeta lista para descargar</h3>

            <p className="mt-3 leading-7 text-slate-600">
              Esta tarjeta tiene tamaño compacto, colores sólidos y estructura de credencial para guardarla como imagen.
            </p>

            <button
              onClick={downloadPassPNG}
              className="btn-danger mt-6 inline-flex w-full items-center justify-center gap-2"
            >
              <Download size={18} />
              Descargar tarjeta PNG
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}