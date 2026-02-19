import { Link } from "react-router-dom";
import { motion } from "framer-motion";

interface PrimaryButtonProps {
  to: string;
  label: string;
  variant?: "primary" | "secondary";
  delay?: number;
}

const PrimaryButton = ({ to, label, variant = "primary", delay = 0 }: PrimaryButtonProps) => {
  const baseStyles =
    "px-6 py-3 rounded-xl font-medium text-center relative overflow-hidden transition-all duration-300";

  const variants = {
    primary: "bg-gradient-to-r from-indigo-500 to-purple-500 text-white hover:from-indigo-600 hover:to-purple-600 shadow-lg hover:shadow-xl",
    secondary: "border-2 border-slate-600 text-slate-300 hover:border-indigo-500 hover:text-indigo-400 bg-slate-800/50 hover:bg-slate-700/50",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Link to={to} className={`${baseStyles} ${variants[variant]} block`}>
        <span className="relative z-10">{label}</span>
        {variant === "primary" && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 opacity-0 hover:opacity-20"
            transition={{ duration: 0.3 }}
          />
        )}
      </Link>
    </motion.div>
  );
};

export default PrimaryButton;
