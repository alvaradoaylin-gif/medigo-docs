import { useEffect, useState } from "react"
import Header from "./components/Header"
import Hero from "./components/Hero"
import HealthDashboard from "./components/HealthDashboard"
import MedicalForm from "./components/MedicalForm"
import EmergencyMode from "./components/EmergencyMode"
import MedicationControl from "./components/MedicationControl"
import EmergencyPass from "./components/EmergencyPass"
import Documents from "./components/Documents"
import About from "./components/About"
import UserManual from "./components/UserManual"
import Footer from "./components/Footer"
import { validateMedicalData, hasErrors } from "./utils/validations"

const initialData = {
  fullName: "",
  birthDate: "",
  bloodType: "",
  phone: "",
  email: "",
  city: "",
  address: "",
  allergies: "",
  medications: "",
  conditions: "",
  surgeries: "",
  insurance: "",
  doctorName: "",
  doctorPhone: "",
  emergencyName: "",
  emergencyPhone: "",
  notes: "",
}

export default function App() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem("medigo-data")
    return saved ? JSON.parse(saved) : initialData
  })

  const [errors, setErrors] = useState({})
  const [notice, setNotice] = useState("")

  useEffect(() => {
    localStorage.setItem("medigo-data", JSON.stringify(data))
  }, [data])

  function showNotice(message) {
    setNotice(message)

    setTimeout(() => {
      setNotice("")
    }, 3000)
  }

  function handleValidate() {
    const validationErrors = validateMedicalData(data)
    setErrors(validationErrors)

    if (hasErrors(validationErrors)) {
      showNotice("Revisa los campos marcados antes de generar documentos.")
      return false
    }

    showNotice("Ficha médica validada correctamente.")
    return true
  }

  return (
    <div className="min-h-screen bg-soft">
      <Header />

      {notice && (
        <div className="success-pop fixed left-1/2 top-24 z-[60] w-[90%] max-w-md -translate-x-1/2 rounded-3xl bg-ink px-5 py-4 text-center font-bold text-white shadow-premium">
          {notice}
        </div>
      )}

      <main>
        <Hero />

        <HealthDashboard data={data} />

        <MedicalForm
          data={data}
          setData={setData}
          errors={errors}
          onValidate={handleValidate}
        />

        <EmergencyMode data={data} />

        <MedicationControl />

        <EmergencyPass data={data} />

        <Documents
          data={data}
          onValidate={handleValidate}
        />

        <About />

        <UserManual />
      </main>

      <Footer />
    </div>
  )
}