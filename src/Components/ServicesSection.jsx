const SERVICES = [
  {
    id: 1,
    name: "Social Media Design",
    description: "Eye-catching Instagram posts, stories, and banners designed in Canva to grow your brand presence.",
    icon: "🎨",
  },
  {
    id: 2,
    name: "Flyer Design",
    description: "Professional promotional flyers for events, businesses, and announcements — print or digital ready.",
    icon: "📄",
  },
  {
    id: 3,
    name: "Content Writing",
    description: "Engaging captions, blog intros, product descriptions, and newsletters that connect with your audience.",
    icon: "✍️",
  },
  {
    id: 4,
    name: "Proofreading",
    description: "Thorough grammar, clarity, and style corrections to make your writing polished and professional.",
    icon: "🔍",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-16 px-6 bg-purple-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SERVICES.map(({ id, name, description, icon }) => (
            <div
              key={id}
              className="rounded-2xl bg-white shadow p-6 border border-purple-100 flex gap-4 items-start"
            >
              <span className="text-3xl">{icon}</span>
              <div>
                <h3 className="font-bold text-lg text-purple-800 mb-1">{name}</h3>
                <p className="text-gray-600 text-sm">{description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
