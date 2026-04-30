export default function CoverSection() {
  return (
    <section
      id="cover"
      className="min-h-screen flex items-center relative overflow-hidden bg-linear-to-br from-pink-500 via-purple-600 to-indigo-700 px-0"
    >
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 rounded-full bg-yellow-300 opacity-30 blur-3xl" />
      <div className="absolute bottom-16 right-16 w-56 h-56 rounded-full bg-pink-300 opacity-30 blur-3xl" />
      <div className="absolute top-1/2 left-1/4 w-32 h-32 rounded-full bg-cyan-300 opacity-20 blur-2xl" />

      {/* MAIN WRAPPER (FIXED RESPONSIVE LAYOUT) */}
      <div className="relative z-10 w-full flex flex-col md:flex-row items-center justify-between gap-10 px-6 md:px-20">

        {/* TEXT */}
        <div className="text-white text-center md:text-left max-w-xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            Canva Designer & Content Writer Portfolio
          </h1>

          <p className="text-2xl md:text-3xl font-bold mb-3 text-yellow-200">
            Ezeaneche Divine
          </p>

          <p className="text-lg md:text-xl text-pink-100">
            Creative visuals. Powerful words. Real results.
          </p>
        </div>

        {/* IMAGE (RIGHT ON DESKTOP, CENTER ON MOBILE) */}
        <div className="relative flex justify-center md:justify-end w-full">

          {/* glow */}
          <div className="absolute w-55 sm:w-75 md:w-87.5 h-55 sm:h-75 md:h-87.5 bg-purple-400 blur-3xl opacity-30 rounded-full"></div>

          <img
            src="https://res.cloudinary.com/drcmeivdx/image/upload/v1777563275/6021410339745893407_nsmoz4.jpg"
            alt="Divine"
            className="relative z-10 w-55 sm:w-65 md:w-100 object-cover drop-shadow-2xl"
          />
        </div>

      </div>
    </section>
  );
}