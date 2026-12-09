
import { useState } from "react";

const Contact = () => {
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    message: string;
    type: "success" | "error";
  } | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const showToast = (
    message: string,
    type: "success" | "error"
  ) => {
    setToast({ message, type });

    window.setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setToast(null);

    try {
      const response = await fetch("http://127.0.0.1:8000/api/contact/", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorMessage =
          data.name?.[0] ||
          data.email?.[0] ||
          data.message?.[0] ||
          "Unable to send your message.";

        throw new Error(errorMessage);
      }

      setFormData({
        name: "",
        email: "",
        message: "",
      });

      showToast(
        "Your message has been sent successfully!",
        "success"
      );
    } catch (error) {
      showToast(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="w-full mt-16 md:mt-24 mb-16 scroll-mt-24"
    >
      <div className="content-container">

        {/* Toast Notification */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className={`fixed top-6 right-6 z-[9999] max-w-[90vw] sm:max-w-md px-6 py-4 rounded-xl shadow-2xl border backdrop-blur-md flex items-center gap-3 animate-[slideIn_0.3s_ease-out] ${
              toast.type === "success"
                ? "bg-green-950/95 border-green-500/40 text-green-300"
                : "bg-red-950/95 border-red-500/40 text-red-300"
            }`}
          >
            <span className="text-xl">
              {toast.type === "success" ? "✓" : "!"}
            </span>

            <p className="text-sm font-medium">
              {toast.message}
            </p>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="ml-2 text-lg opacity-70 hover:opacity-100"
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        {/* Contact Banner */}
        <div className="relative overflow-hidden rounded-xl border border-purple-400/20 bg-[#171124] px-8 py-10 md:px-12 md:py-14 min-h-[200px] md:min-h-[240px] flex items-center">

          <div className="absolute -top-24 right-10 w-64 h-64 rounded-full bg-purple-600/10 blur-[100px] pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8 w-full">

            <div>
              <p className="text-purple-400 text-sm tracking-[4px] uppercase mb-4">
                Let's Connect
              </p>

              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-[40px] font-bold leading-tight text-white">
                GOT A PROJECT
                <br className="sm:hidden" /> IN MIND?
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowForm(!showForm)}
              aria-expanded={showForm}
              className="group flex items-center justify-center gap-4 w-fit px-6 py-4 rounded-lg border-2 border-purple-400/60 text-white text-base sm:text-lg font-semibold transition-all duration-300 hover:bg-purple-600 hover:border-purple-600 hover:scale-105"
            >
              {showForm ? "CLOSE FORM" : "CONTACT ME"}

              <span className="text-2xl transition-transform duration-300 group-hover:translate-x-2">
                {showForm ? "×" : "→"}
              </span>
            </button>

          </div>
        </div>

        {/* Animated Contact Form */}
        <div
          aria-hidden={!showForm}
          inert={!showForm}
          className={`overflow-hidden transition-all duration-700 ease-in-out ${
            showForm
              ? "max-h-[1200px] opacity-100 mt-12"
              : "max-h-0 opacity-0 mt-0"
          }`}
        >
          <div className="max-w-[750px] mx-auto py-6">

            <div className="mb-10">
              <p className="text-purple-400 text-sm tracking-[4px] uppercase mb-4">
                Get In Touch
              </p>

              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Send Me a{" "}
                <span className="text-purple-400">Message.</span>
              </h2>

              <p className="text-gray-400 mt-4">
                Have an opportunity or an interesting idea? Let's talk.
              </p>
            </div>

            {/* Contact Form */}
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">

              {/* Name */}
              <div className="flex flex-col gap-3">
                <label htmlFor="userName" className="text-gray-300 text-sm">
                  Your Name
                </label>

                <input
                  id="userName"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-purple-400 outline-none py-4 text-white placeholder:text-gray-600 transition"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-3">
                <label htmlFor="userEmail" className="text-gray-300 text-sm">
                  Your Email
                </label>

                <input
                  id="userEmail"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  required
                  className="w-full bg-transparent border-b border-white/20 focus:border-purple-400 outline-none py-4 text-white placeholder:text-gray-600 transition"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-3">
                <label htmlFor="userMessage" className="text-gray-300 text-sm">
                  Your Message
                </label>

                <textarea
                  id="userMessage"
                  name="message"
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="w-full resize-none bg-transparent border-b border-white/20 focus:border-purple-400 outline-none py-4 text-white placeholder:text-gray-600 transition"
                />
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading}
                className="group w-fit flex items-center gap-4 px-8 py-4 rounded-lg bg-purple-600 text-white font-semibold transition-all duration-300 hover:bg-purple-500 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "SENDING..." : "SEND MESSAGE"}

                <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                  {loading ? "..." : "→"}
                </span>
              </button>

            </form>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Contact;
