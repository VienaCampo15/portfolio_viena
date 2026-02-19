import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import TechBadge from "../components/TechBadge";
import FeatureCard from "../components/FeatureCard";

const About = () => {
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
                About Me
              </span>
            </h1>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              Frontend Developer specialized in React and TypeScript,
              with a strong background in IT operations and systems management.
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

      {/* About Content */}
      <section className="px-6 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
              bg-slate-800/60 backdrop-blur-sm
              border border-slate-700/40
              rounded-xl p-8
              shadow-lg mb-8
            "
          >
            <h2 className="text-2xl font-semibold mb-4 text-white">
              Professional Background
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                I am a Frontend Developer specialized in React and TypeScript,
                focused on building clean, maintainable, and scalable applications.
              </p>
              <p>
                My technical background in IT operations and systems management
                strengthens my debugging skills, system-level understanding,
                and cross-functional collaboration. This unique combination allows me
                to approach frontend development with a deeper understanding of how
                applications work at the infrastructure level.
              </p>
              <p>
                I value clean architecture, reusable components, performance optimization,
                and continuous improvement. I enjoy working in dynamic environments
                where technology, problem-solving, and user experience intersect.
              </p>
            </div>
          </motion.div>

          {/* Frontend Experience Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-semibold mb-6 text-white">
              Frontend Experience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                }
                title="Foqqus Platform"
                description="Contributed to frontend improvements using React and TypeScript. Refactored components for better maintainability and optimized performance across key user flows."
                delay={0.1}
              />
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                }
                title="Ocpensionados Website"
                description="Developed and maintained a responsive website using JavaScript, HTML, and CSS, improving usability and cross-device compatibility."
                delay={0.2}
              />
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                }
                title="Personal Portfolio"
                description="Modern portfolio built with React, TypeScript, and Tailwind CSS. Features reusable components, animation with Framer Motion, and scalable architecture."
                delay={0.3}
              />
            </div>
          </motion.div>

          {/* Technical Experience Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-semibold mb-6 text-white">
              Technical Experience
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                }
                title="Corporate VPN Deployment"
                description="Implemented secure remote access solutions for distributed teams, configuring VPN environments and ensuring encrypted connectivity."
                delay={0.1}
              />
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                }
                title="VoIP & Network Troubleshooting"
                description="Diagnosed and resolved VoIP and SIP-related connectivity issues, analyzing logs and network configurations to ensure service stability."
                delay={0.2}
              />
              <FeatureCard
                icon={
                  <svg className="w-full h-full" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
                  </svg>
                }
                title="System & Infrastructure Optimization"
                description="Provided technical analysis and optimization for Windows and Mac environments, improving deployment efficiency and system reliability."
                delay={0.3}
              />
            </div>
          </motion.div>

          {/* Professional Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-semibold mb-6 text-white">
              Professional Experience
            </h2>
            <div className="space-y-6">
              {/* Foqqus Experience */}
              <div className="
                bg-slate-800/60 backdrop-blur-sm
                border border-slate-700/40
                rounded-xl p-6
                shadow-lg
              ">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Full Stack Developer (Frontend-Focused)
                    </h3>
                    <p className="text-indigo-400 font-medium">StartUp Foqqus</p>
                  </div>
                  <span className="text-slate-400 text-sm mt-2 md:mt-0">
                    June 2023 – December 2025
                  </span>
                </div>
                <ul className="space-y-2 text-slate-300 text-sm list-disc list-inside">
                  <li>Developed and maintained frontend features using React and Next.js</li>
                  <li>Implemented user interfaces based on Figma designs, ensuring UI consistency and responsiveness</li>
                  <li>Refactored components to improve performance, usability, and maintainability</li>
                  <li>Integrated REST APIs and collaborated with backend developers</li>
                  <li>Used TypeScript to improve code reliability and maintainability</li>
                  <li>Supported deployments and environment configuration in VPS-based setups</li>
                </ul>
              </div>

              {/* Resolv Global Experience */}
              <div className="
                bg-slate-800/60 backdrop-blur-sm
                border border-slate-700/40
                rounded-xl p-6
                shadow-lg
              ">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      IT Specialist
                    </h3>
                    <p className="text-indigo-400 font-medium">Resolv Global</p>
                  </div>
                  <span className="text-slate-400 text-sm mt-2 md:mt-0">
                    February 2025 – January 2026
                  </span>
                </div>
                <ul className="space-y-2 text-slate-300 text-sm list-disc list-inside">
                  <li>Provided Level 2 IT support for internal users in a corporate environment (200+ users)</li>
                  <li>Supported internal web-based platforms and assisted with frontend-related troubleshooting</li>
                  <li>Managed user accounts, access control, and system configurations</li>
                  <li>Worked with networking components including VPNs, firewalls, and VoIP systems</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Core Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="
              bg-slate-800/60 backdrop-blur-sm
              border border-slate-700/40
              rounded-xl p-8
              shadow-lg
            "
          >
            <h3 className="text-xl font-semibold mb-4 text-white">
              Core Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              <TechBadge label="React" />
              <TechBadge label="Next.js" />
              <TechBadge label="TypeScript" />
              <TechBadge label="JavaScript" />
              <TechBadge label="HTML5" />
              <TechBadge label="CSS3" />
              <TechBadge label="Tailwind CSS" />
              <TechBadge label="REST APIs" />
              <TechBadge label="Git" />
              <TechBadge label="Figma" />
              <TechBadge label="Firebase" />
              <TechBadge label="SQL" />
              <TechBadge label="Networking" />
              <TechBadge label="Security" />
              <TechBadge label="VoIP" />
              <TechBadge label="System Deployment" />
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-8 text-center flex flex-col sm:flex-row justify-center gap-4"
          >
            <Link
              to="/frontend"
              className="
                inline-block px-6 py-3 rounded-xl
                bg-gradient-to-r from-indigo-500 to-purple-500
                text-white font-medium
                hover:from-indigo-600 hover:to-purple-600
                shadow-lg hover:shadow-xl
                transition-all duration-300
              "
            >
              View Frontend Projects →
            </Link>
            <Link
              to="/technical"
              className="
                inline-block px-6 py-3 rounded-xl
                border-2 border-slate-600 text-slate-300
                hover:border-indigo-500 hover:text-indigo-400
                bg-slate-800/50 hover:bg-slate-700/50
                font-medium
                transition-all duration-300
              "
            >
              View Technical Projects →
            </Link>
            <Link
              to="/contact"
              className="
                inline-block px-6 py-3 rounded-xl
                border-2 border-slate-600 text-slate-300
                hover:border-indigo-500 hover:text-indigo-400
                bg-slate-800/50 hover:bg-slate-700/50
                font-medium
                transition-all duration-300
              "
            >
              Get In Touch →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-2xl md:text-3xl font-bold">
              Ready to work together?
            </h2>
            <p className="text-slate-400">
              Let's build something amazing together. Get in touch and let's discuss your project!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-4">
              <Link
                to="/contact"
                className="
                  px-6 py-3 rounded-xl
                  bg-gradient-to-r from-indigo-500 to-purple-500
                  text-white font-medium
                  hover:from-indigo-600 hover:to-purple-600
                  shadow-lg hover:shadow-xl
                  transition-all duration-300
                  text-center
                "
              >
                Get In Touch
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default About;
