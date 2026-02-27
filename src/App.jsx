import { Routes, Route, useNavigate } from "react-router-dom"
import Dashboard from "./page/Dashboard"
import Login from "./page/Login"
import Navbar from "./components/Navbar"

function Home() {
  const navigate = useNavigate()

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-softpink flex flex-col items-center justify-center text-center px-6">
        <h1 className="text-5xl font-bold text-primary">
          PinkGuard 💗
        </h1>

        <p className="mt-4 text-gray-600 text-lg max-w-xl">
          Your Health. Your Cycle. Your Control.
        </p>

        <button
          onClick={() => navigate("/dashboard")}
          className="mt-6 bg-primary text-white px-6 py-3 rounded-xl shadow-lg hover:scale-105 transition"
        >
          Start Tracking
        </button>
      </div>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/home" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  )
}

export default App
