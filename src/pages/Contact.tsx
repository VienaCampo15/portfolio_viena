import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aquí puedes agregar la lógica para enviar el formulario
    console.log("Form submitted:", formData);
    alert("¡Gracias por tu mensaje! Te responderé pronto.");
    setFormData({ name: "", email: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header Section */}
      <section className="relative px-6 py-16 md:py-24 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Get In Touch
              </span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Interested in working together or discussing opportunities?
              Feel free to reach out. I'm always open to new projects and collaborations.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center mb-8"
          >
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
            >
              ← Back to Home
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="px-6 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="
                bg-slate-800/60 backdrop-blur-sm
                border border-slate-700/40
                rounded-xl p-6
                shadow-lg
              "
            >
              <h2 className="text-2xl font-semibold mb-6 text-white">
                Send a Message
              </h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="
                      w-full px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      text-white placeholder-slate-500
                      focus:outline-none focus:border-indigo-500/50
                      transition-colors
                    "
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="
                      w-full px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      text-white placeholder-slate-500
                      focus:outline-none focus:border-indigo-500/50
                      transition-colors
                    "
                    placeholder="your.email@example.com"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-slate-300 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="
                      w-full px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      text-white placeholder-slate-500
                      focus:outline-none focus:border-indigo-500/50
                      transition-colors resize-none
                    "
                    placeholder="Tell me about your project or just say hello!"
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="
                    mt-2 px-6 py-3 rounded-xl
                    bg-gradient-to-r from-indigo-500 to-purple-500
                    text-white font-medium
                    hover:from-indigo-600 hover:to-purple-600
                    shadow-lg hover:shadow-xl
                    transition-all duration-300
                  "
                >
                  Send Message
                </motion.button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex flex-col gap-6"
            >
              <div
                className="
                  bg-slate-800/60 backdrop-blur-sm
                  border border-slate-700/40
                  rounded-xl p-6
                  shadow-lg
                "
              >
                <h2 className="text-2xl font-semibold mb-6 text-white">
                  Let's Connect
                </h2>
                <p className="text-slate-400 mb-6 leading-relaxed">
                  I'm always interested in hearing about new opportunities,
                  interesting projects, or just connecting with fellow developers.
                  Feel free to reach out through any of these channels.
                </p>

                <div className="flex flex-col gap-4">
                  <motion.a
                    href="mailto:vienacampo15@gmail.com"
                    whileHover={{ x: 5 }}
                    className="
                      flex items-center gap-3
                      px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      hover:border-indigo-500/50 hover:bg-slate-800/70
                      transition-all duration-300
                      group
                    "
                  >
                    <svg
                      className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    <span className="text-slate-300 group-hover:text-white">
                      vienacampo15@gmail.com
                    </span>
                  </motion.a>

                  <motion.a
                    href="https://www.linkedin.com/in/viena-campo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="
                      flex items-center gap-3
                      px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      hover:border-indigo-500/50 hover:bg-slate-800/70
                      transition-all duration-300
                      group
                    "
                  >
                    <svg
                      className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.065 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                    <span className="text-slate-300 group-hover:text-white">
                      LinkedIn
                    </span>
                  </motion.a>

                  <motion.a
                    href="tel:+573045613418"
                    whileHover={{ x: 5 }}
                    className="
                      flex items-center gap-3
                      px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      hover:border-indigo-500/50 hover:bg-slate-800/70
                      transition-all duration-300
                      group
                    "
                  >
                    <svg
                      className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                      />
                    </svg>
                    <span className="text-slate-300 group-hover:text-white">
                      +57 304 561 3418
                    </span>
                  </motion.a>

                  <motion.a
                    href="https://github.com/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ x: 5 }}
                    className="
                      flex items-center gap-3
                      px-4 py-3 rounded-lg
                      bg-slate-900/50 border border-slate-700/50
                      hover:border-indigo-500/50 hover:bg-slate-800/70
                      transition-all duration-300
                      group
                    "
                  >
                    <svg
                      className="w-5 h-5 text-indigo-400 group-hover:text-indigo-300"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        fillRule="evenodd"
                        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <span className="text-slate-300 group-hover:text-white">
                      GitHub
                    </span>
                  </motion.a>
                </div>
              </div>

              {/* Additional Info */}
              <div
                className="
                  bg-slate-800/60 backdrop-blur-sm
                  border border-slate-700/40
                  rounded-xl p-6
                  shadow-lg
                "
              >
                <h3 className="text-lg font-semibold mb-3 text-white">
                  Response Time
                </h3>
                <p className="text-slate-400 text-sm">
                  I typically respond within 24-48 hours. For urgent matters,
                  feel free to reach out via LinkedIn.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
