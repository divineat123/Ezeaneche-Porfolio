export default function AboutSection() {
  return (
    <section id="about" className="py-16 px-6 bg-white">
      <div className="max-w-3xl mx-auto">
        <div className="rounded-3xl bg-white shadow-xl p-8 border border-purple-100">
          <h2 className="text-3xl font-bold mb-4 text-purple-700">About Me</h2>
          <div className="flex items-center gap-6 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shrink-0">
              ED
            </div>
            <p className="text-gray-700 leading-relaxed">
              Hi! I&apos;m Ezeaneche Divine — a creative professional who help brands and individuals create clean, engaging visuals and well-written content that attracts attention and communicates clearly. I specialize in social media design, flyers, and content writing.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
