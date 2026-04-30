import { useState } from "react";

const INITIAL_FORM = { name: "", email: "", message: "" };
const INITIAL_ERRORS = { name: null, email: null, message: null };

export default function ContactSection() {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState(INITIAL_ERRORS);
  const [submitted, setSubmitted] = useState(false);

  function validate(fields) {
    return {
      name: fields.name.trim() === "" ? "Name is required." : null,
      email: fields.email.trim() === "" ? "Email is required." : null,
      message: fields.message.trim() === "" ? "Message is required." : null,
    };
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear the error for this field as the user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    const newErrors = validate(form);
    const hasErrors = Object.values(newErrors).some(Boolean);
    if (hasErrors) {
      setErrors(newErrors);
      return;
    }
    setSubmitted(true);
    setForm(INITIAL_FORM);
    setErrors(INITIAL_ERRORS);
  }

  return (
    <section id="contact" className="py-16 px-6 bg-linear-to-br from-purple-50 to-pink-50">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold mb-2 text-purple-700">Contact Me</h2>
        <p className="text-gray-500 mb-8">I&apos;m available for freelance work — let&apos;s create something great together!</p>

        {/* Contact info */}
        <div className="flex flex-wrap gap-4 mb-10">
          <a
            href="mailto:hello@example.com"
            className="flex items-center gap-2 bg-white rounded-xl px-5 py-3 shadow border border-purple-100 text-purple-700 font-medium hover:bg-purple-50 transition"
          >
            <span>📧</span>
            <span>hello@example.com</span>
          </a>
          <a
            href="https://wa.me/8118625529"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white rounded-xl px-5 py-3 shadow border border-green-100 text-green-700 font-medium hover:bg-green-50 transition"
          >
            <span>💬</span>
            <span>WhatsApp: +234 811 862 5529</span>
          </a>
          <span className="flex items-center gap-2 bg-green-100 rounded-xl px-5 py-3 text-green-700 font-semibold">
            ✅ Available for freelance work
          </span>
        </div>

        {/* Contact form */}
        {submitted ? (
          <div className="rounded-2xl bg-green-50 border border-green-200 p-8 text-center">
            <p className="text-2xl mb-2">🎉</p>
            <p className="text-green-700 font-bold text-lg">Message sent successfully!</p>
            <p className="text-gray-500 mt-1">Thanks for reaching out — I&apos;ll get back to you soon.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-4 text-purple-600 underline text-sm hover:text-purple-800"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="bg-white rounded-2xl shadow p-8 border border-purple-100 space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-1">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Your name"
                className={`w-full rounded-lg border px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  errors.name ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              {errors.name && (
                <p className="mt-1 text-sm text-red-500">{errors.name}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-1">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="your@email.com"
                className={`w-full rounded-lg border px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  errors.email ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-1">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                className={`w-full rounded-lg border px-4 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400 resize-none ${
                  errors.message ? "border-red-400 bg-red-50" : "border-gray-200"
                }`}
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-linear-to-r from-purple-500 to-pink-500 text-white font-bold py-3 rounded-xl hover:opacity-90 transition"
            >
              Send Message
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
