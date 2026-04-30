const DESIGNS = [
  { id: 1, label: "Business Promo", gradient: "from-fuchsia-500 to-indigo-600" },
  { id: 2, label: "Fashion Sale", gradient: "from-pink-500 to-orange-400" },
  { id: 3, label: "Event Ad", gradient: "from-cyan-500 to-blue-600" },
  { id: 4, label: "Food & Lifestyle", gradient: "from-green-400 to-teal-600" },
];

export default function SocialDesignsSection() {
  return (
    <section id="designs" className="py-16 px-6 bg-purple-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">Social Media Designs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {DESIGNS.map(({ id, label, gradient }) => (
            <div
              key={id}
              className={`rounded-2xl p-6 text-white shadow-lg bg-gradient-to-br ${gradient} min-h-52 flex items-end font-bold text-xl`}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
