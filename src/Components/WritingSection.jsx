const SAMPLES = [
  {
    id: 1,
    type: "Instagram Caption",
    excerpt:
      "Glow up season is here ✨ Your skin deserves the best — try our new hydrating serum and feel the difference in just 7 days. Shop now via the link in bio! #SkincareRoutine #GlowUp",
  },
  {
    id: 2,
    type: "Blog Intro",
    excerpt:
      "There's something about the open road that calls to the adventurous soul. Whether you're chasing waterfalls in the highlands or exploring hidden coastal towns, every journey tells a story worth sharing.",
  },
  {
    id: 3,
    type: "Product Description",
    excerpt:
      "Introducing the UltraComfort Desk Chair — engineered for those who spend long hours creating. With lumbar support, adjustable armrests, and breathable mesh, it's the upgrade your workspace has been waiting for.",
  },
  {
    id: 4,
    type: "Email Newsletter",
    excerpt:
      "This month we're celebrating YOU — our loyal community. As a thank-you, enjoy 20% off your next order with code THANKYOU20. Valid through the end of the month. Don't miss out!",
  },
];

export default function WritingSection() {
  return (
    <section id="writing" className="py-16 px-6 bg-pink-50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">Content Writing Samples</h2>
        <div className="space-y-5">
          {SAMPLES.map(({ id, type, excerpt }) => (
            <div key={id} className="rounded-2xl bg-white shadow p-6 border border-pink-100">
              <span className="inline-block mb-3 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white text-xs font-bold uppercase tracking-wide">
                {type}
              </span>
              <p className="text-gray-700 leading-relaxed">{excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
