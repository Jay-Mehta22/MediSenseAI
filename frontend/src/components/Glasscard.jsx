function GlassCard({ title, value, color }) {
  return (
    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-lg">

      <h2 className="text-gray-400 text-lg">
        {title}
      </h2>

      <p className={`text-5xl font-bold mt-4 ${color}`}>
        {value}
      </p>

    </div>
  );
}

export default GlassCard;