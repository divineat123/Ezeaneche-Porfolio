const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Designs", href: "#designs" },
  { label: "Flyers", href: "#flyers" },
  { label: "Writing", href: "#writing" },
  { label: "Proofreading", href: "#proofreading" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  function handleClick(e, href) {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) target.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b-2 border-pink-400 shadow-sm">
      <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap gap-2 justify-center">
        {NAV_LINKS.map(({ label, href }) => (
          <a
            key={href}
            href={href}
            onClick={(e) => handleClick(e, href)}
            className="px-3 py-1 rounded-full text-sm font-semibold text-purple-700 hover:bg-pink-100 transition-colors"
          >
            {label}
          </a>
        ))}
      </div>
    </nav>
  );
}
