const FLYERS = [
  { id: 1, label: "Grand Opening Flyer", gradient: "from-orange-400 to-pink-500" },
  { id: 2, label: "Church Program Flyer", gradient: "from-cyan-400 to-blue-500" },
  { id: 3, label: "Concert Night Flyer", gradient: "from-violet-500 to-fuchsia-600" },
];

export default function FlyerSection() {
  return (
    <section id="flyers" className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">Flyer Samples</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FLYERS.map(({ id, label, gradient }) => (
            <div
              key={id}
              className={`rounded-2xl p-10 bg-gradient-to-r ${gradient} text-white font-bold text-xl shadow-lg min-h-40 flex items-end`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
