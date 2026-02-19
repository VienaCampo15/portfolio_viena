import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "../types/project";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

const ProjectModal = ({ project, isOpen, onClose }: ProjectModalProps) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="
                relative w-full max-w-2xl max-h-[90vh]
                bg-slate-900 border border-slate-700
                rounded-xl shadow-2xl
                flex flex-col
              "
            >
              {/* Close Button */}
              <button
                onClick={onClose}
                className="
                  absolute top-4 right-4 z-10
                  w-8 h-8 flex items-center justify-center
                  rounded-lg bg-slate-800 hover:bg-slate-700
                  text-slate-400 hover:text-white
                  transition-colors
                "
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              {/* Header - Fixed */}
              <div className="p-6 md:p-8 pb-2 border-b border-slate-700 flex-shrink-0">
                <div className="pr-10">
                  <h2 className="text-3xl font-bold text-white mb-2">
                    {project.title}
                  </h2>
                  {project.company && (
                    <p className="text-xl text-indigo-400 font-medium mb-1">
                      {project.position}
                    </p>
                  )}
                  {project.company && (
                    <p className="text-slate-400">{project.company}</p>
                  )}
                  {project.startDate && project.endDate && (
                    <p className="text-slate-500 text-sm mt-2 mb-0">
                      {project.startDate} – {project.endDate}
                    </p>
                  )}
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="flex-1 overflow-y-auto px-6 md:px-8 pt-3 pb-6 md:pb-8">
                {/* Description */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Overview
                  </h3>
                  <p className="text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Responsibilities */}
                {project.responsibilities && project.responsibilities.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-semibold text-white mb-3">
                      Key Responsibilities
                    </h3>
                    <ul className="space-y-2">
                      {project.responsibilities.map((responsibility, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 text-slate-300"
                        >
                          <span className="text-indigo-400 mt-1.5">•</span>
                          <span>{responsibility}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech Stack */}
                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-white mb-3">
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="
                          px-3 py-1 rounded-full
                          bg-indigo-500/10 text-indigo-400
                          border border-indigo-500/20
                          text-sm font-medium
                        "
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer with Links - Fixed */}
              {(project.githubUrl || project.demoUrl) && (
                <div className="px-6 md:px-8 py-3 border-t border-slate-700 bg-slate-900 flex-shrink-0">
                  <div className="flex gap-4">
                    {project.githubUrl && project.githubUrl !== "#" && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          px-4 py-2 rounded-lg
                          bg-slate-800 hover:bg-slate-700
                          text-indigo-400 hover:text-indigo-300
                          font-medium transition-colors
                        "
                      >
                        View on GitHub →
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          px-4 py-2 rounded-lg
                          bg-gradient-to-r from-indigo-500 to-purple-500
                          hover:from-indigo-600 hover:to-purple-600
                          text-white font-medium
                          transition-all
                        "
                      >
                        View Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default ProjectModal;
