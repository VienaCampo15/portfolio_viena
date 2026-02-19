import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import ProjectModal from "../components/ProjectModal";
import { technicalProjects } from "../data/technicalProjects";
import type { Project } from "../types/project";

const TechnicalProjects = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleProjectClick = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header Section */}
      <section className="relative px-6 py-6 md:py-8 overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-indigo-500/10 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-4"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-1">
              <span className="bg-gradient-to-r from-purple-400 via-indigo-400 to-blue-400 bg-clip-text text-transparent">
                IT Specialist
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-indigo-400 font-medium mb-2">
              at Resolv Global
            </p>
            <p className="text-slate-400 text-sm mb-1">
              February 2025 – January 2026
            </p>
            <p className="text-slate-300 max-w-3xl mx-auto mt-3 leading-relaxed text-sm md:text-base">
              Level 2 IT support for 200+ users with 95%+ SLA compliance. 
              Managed VPN infrastructure, firewalls, VoIP systems, and Active Directory. 
              Optimized deployments and improved service reliability through automation and best practices.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center gap-4 mt-4"
          >
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
            >
              ← Back to Home
            </Link>
            <Link
              to="/frontend"
              className="px-4 py-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 transition-colors"
            >
              View Frontend Projects →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 py-10 bg-slate-900/30">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
          >
            Projects & Responsibilities
          </motion.h2>
          {(() => {
            const filteredProjects = technicalProjects.filter(project => project.id !== "resolv-global");
            return filteredProjects.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-slate-400 text-lg">No projects available yet.</p>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                {filteredProjects.map((project, index) => (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="h-full"
                  >
                    <ProjectCard 
                      project={project} 
                      onClick={() => handleProjectClick(project)}
                    />
                  </motion.div>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Key Skills & Technologies Section */}
      <section className="px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold mb-8 text-center"
          >
            Key Technical Skills
          </motion.h2>
          
          {/* Skills List - Vertical Timeline Style */}
          <div className="max-w-4xl mx-auto space-y-6 mb-8">
            {/* Network Security */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative flex gap-6 items-start group"
            >
              {/* Icon with connecting line */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-indigo-600/20 border-2 border-indigo-500/40 flex items-center justify-center group-hover:border-indigo-400 group-hover:bg-indigo-500/30 transition-all duration-300">
                  <svg className="w-7 h-7 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div className="w-0.5 h-full bg-gradient-to-b from-indigo-500/30 to-transparent mt-2 flex-grow min-h-[60px] last:hidden"></div>
              </div>
              
              {/* Content */}
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-indigo-300 transition-colors">
                  Network Security
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  VPN deployment (OpenVPN, WireGuard), firewall administration (pfSense, Fortinet), network segmentation, and security policy enforcement
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">OpenVPN</span>
                  <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">WireGuard</span>
                  <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">pfSense</span>
                  <span className="px-3 py-1 rounded-lg bg-indigo-500/10 text-indigo-400 text-xs font-medium border border-indigo-500/20">Fortinet</span>
                </div>
              </div>
            </motion.div>

            {/* VoIP Systems */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative flex gap-6 items-start group"
            >
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-2 border-purple-500/40 flex items-center justify-center group-hover:border-purple-400 group-hover:bg-purple-500/30 transition-all duration-300">
                  <svg className="w-7 h-7 text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <div className="w-0.5 h-full bg-gradient-to-b from-purple-500/30 to-transparent mt-2 flex-grow min-h-[60px] last:hidden"></div>
              </div>
              
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-purple-300 transition-colors">
                  VoIP Systems
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  SIP protocol analysis, Wireshark packet capture, QoS configuration, and VoIP troubleshooting (40% reduction in support tickets)
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">SIP Protocol</span>
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">Wireshark</span>
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">QoS</span>
                  <span className="px-3 py-1 rounded-lg bg-purple-500/10 text-purple-400 text-xs font-medium border border-purple-500/20">Asterisk</span>
                </div>
              </div>
            </motion.div>

            {/* System Administration */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="relative flex gap-6 items-start group"
            >
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-2 border-blue-500/40 flex items-center justify-center group-hover:border-blue-400 group-hover:bg-blue-500/30 transition-all duration-300">
                  <svg className="w-7 h-7 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div className="w-0.5 h-full bg-gradient-to-b from-blue-500/30 to-transparent mt-2 flex-grow min-h-[60px] last:hidden"></div>
              </div>
              
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-blue-300 transition-colors">
                  System Administration
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  Active Directory, Group Policy, MDM solutions, PowerShell/Bash automation, and deployment optimization (35% time reduction)
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">Active Directory</span>
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">Group Policy</span>
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">PowerShell</span>
                  <span className="px-3 py-1 rounded-lg bg-blue-500/10 text-blue-400 text-xs font-medium border border-blue-500/20">MDM</span>
                </div>
              </div>
            </motion.div>

            {/* User Support */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="relative flex gap-6 items-start group"
            >
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 border-2 border-green-500/40 flex items-center justify-center group-hover:border-green-400 group-hover:bg-green-500/30 transition-all duration-300">
                  <svg className="w-7 h-7 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex-1 pt-1">
                <h3 className="text-xl font-semibold text-white mb-2 group-hover:text-green-300 transition-colors">
                  User Support
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-3">
                  Level 2 support for 200+ users with 95%+ SLA compliance, ticketing systems, and knowledge base documentation
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">Level 2 Support</span>
                  <span className="px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">SLA Management</span>
                  <span className="px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">Ticketing Systems</span>
                  <span className="px-3 py-1 rounded-lg bg-green-500/10 text-green-400 text-xs font-medium border border-green-500/20">200+ Users</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tools & Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8"
          >
            <h3 className="text-lg font-semibold mb-4 text-center text-slate-300">Tools & Technologies</h3>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "OpenVPN / WireGuard",
                "pfSense / Fortinet",
                "SIP / VoIP (Asterisk)",
                "Wireshark Analysis",
                "Windows Server 2019/2022",
                "macOS (Monterey/Ventura)",
                "Active Directory / GPO",
                "PowerShell / Bash",
                "MDM Solutions",
                "Network Monitoring",
                "SSL/TLS / IPSec",
                "System Imaging"
              ].map((tool, index) => (
                <motion.span
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: 0.6 + index * 0.05 }}
                  className="
                    px-4 py-2 rounded-full
                    bg-indigo-500/10 text-indigo-400
                    border border-indigo-500/20
                    text-sm font-medium
                    hover:bg-indigo-500/20 hover:border-indigo-500/40
                    transition-all duration-300
                  "
                >
                  {tool}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />

      {/* CTA Section */}
      <section className="px-6 py-12 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col gap-4"
          >
            <h2 className="text-2xl md:text-3xl font-bold">
              Interested in working together?
            </h2>
            <p className="text-slate-400 text-sm md:text-base">
              Let's build something amazing together. Get in touch and let's discuss your project!
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-2">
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

export default TechnicalProjects;
