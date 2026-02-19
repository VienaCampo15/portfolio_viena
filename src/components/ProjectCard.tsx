import { motion } from "framer-motion";
import type { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
  onClick?: () => void;
}

const ProjectCard = ({ project, onClick }: ProjectCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      viewport={{ once: true }}
      whileHover={{ y: -5, scale: 1.02 }}
      onClick={onClick}
      className="
        group
        relative overflow-hidden rounded-xl
        bg-slate-800/60 backdrop-blur-sm
        border border-slate-700/40
        shadow-md hover:shadow-lg hover:border-slate-600/60
        transition-all duration-300
        p-6 flex flex-col gap-4
        cursor-pointer
        h-full
      "
    >
      {/* Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 hover:opacity-100 transition" />

      <h3 className="text-xl font-semibold text-white relative z-10 group-hover:text-indigo-300 transition-colors">
        {project.title}
      </h3>

      <p className="text-slate-400 relative z-10 text-sm leading-relaxed flex-1">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 relative z-10">
        {project.techStack.map((tech) => (
          <span
            key={tech}
            className="
              text-sm px-3 py-1 rounded-full
              bg-indigo-500/10 text-indigo-400
              border border-indigo-500/20
              font-medium
            "
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="flex gap-4 mt-auto relative z-10">
        <span className="text-sm text-slate-500 font-medium">
          Click for details →
        </span>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
