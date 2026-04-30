const SAMPLES = [
  {
    id: 1,
    before: "We helps business grow with amazing designs and contents that attract customer.",
    after: "We help businesses grow with amazing designs and content that attracts customers.",
  },
  {
    id: 2,
    before: "Our team are very experience in creating flyers and social media post for all kind of brand.",
    after: "Our team is highly experienced in creating flyers and social media posts for all kinds of brands.",
  },
];

export default function ProofreadingSection() {
  return (
    <section id="proofreading" className="py-16 px-6 bg-white">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold mb-8 text-purple-700">Proofreading Samples</h2>
        <div className="space-y-8">
          {SAMPLES.map(({ id, before, after }) => (
            <div key={id} className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-red-50 border border-red-200 p-6">
                <span className="block font-bold text-red-500 mb-2">Before</span>
                <p className="text-gray-700">{before}</p>
              </div>
              <div className="rounded-2xl bg-green-50 border border-green-200 p-6">
                <span className="block font-bold text-green-600 mb-2">After</span>
                <p className="text-gray-700">{after}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
