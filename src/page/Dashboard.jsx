export default function Dashboard() {
  return (
    <div className="min-h-screen bg-softpink p-6">
      <h1 className="text-3xl font-bold text-primary">
        Welcome to Your Dashboard 💗
      </h1>

      <div className="mt-6 grid md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg">Period Tracker</h2>
          <p className="text-gray-500 mt-2">
            Track your cycle and ovulation.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg">PCOS Risk Check</h2>
          <p className="text-gray-500 mt-2">
            Assess hormonal symptoms.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="font-semibold text-lg">Health Monitor</h2>
          <p className="text-gray-500 mt-2">
            Track thyroid & anemia symptoms.
          </p>
        </div>
      </div>
    </div>
  )
}