import { motion } from "framer-motion";

interface StatCardProps {
  value: string;
  label: string;
  delay?: number;
}

const StatCard = ({ value, label, delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay }}
      className="
        text-center
        bg-slate-800/50
        backdrop-blur-sm
        border border-slate-700/40
        rounded-lg p-5
        shadow-sm hover:shadow-md hover:border-slate-600/60
        transition-all duration-300
      "
    >
      <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-slate-400 text-xs font-medium">
        {label}
      </div>
    </motion.div>
  );
};

export default StatCard;
