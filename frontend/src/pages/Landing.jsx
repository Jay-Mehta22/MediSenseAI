function Landing() {
  return (
    <div className="min-h-screen bg-[#07111f] text-white flex flex-col items-center justify-center">
      
      <h1 className="text-6xl font-bold mb-6">
        MediSense AI
      </h1>

      <p className="text-xl text-gray-300 mb-8">
        AI-Powered Preventive Healthcare & Insurance Analytics Platform
      </p>

      <div className="flex gap-6">
        <a
          href="/login"
          className="bg-cyan-500 px-6 py-3 rounded-xl text-lg font-semibold hover:bg-cyan-400 transition"
        >
          Get Started
        </a>

        <a
          href="/dashboard"
          className="border border-cyan-500 px-6 py-3 rounded-xl text-lg font-semibold hover:bg-cyan-500/20 transition"
        >
          Dashboard
        </a>
      </div>

    </div>
  );
}

export default Landing;