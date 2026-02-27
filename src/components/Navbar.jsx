import { useNavigate } from "react-router-dom"

export default function Navbar() {
  const navigate = useNavigate()

  return (
    <nav className="w-full bg-white shadow-sm px-8 py-4 flex items-center justify-between">
      
      {/* Left Logo */}
      <div 
        onClick={() => navigate("/home")}
        className="text-2xl font-bold cursor-pointer"
      >
        PinkGuard
      </div>

      {/* Center Search */}
      <div className="hidden md:block w-1/3">
        <input
          type="text"
          placeholder="Search features..."
          className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Right Buttons */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => navigate("/")}
          className="text-gray-600 hover:text-black"
        >
          Log in
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          className="bg-primary text-white px-4 py-2 rounded-full hover:opacity-90 transition"
        >
          Dashboard
        </button>
      </div>

    </nav>
  )
}