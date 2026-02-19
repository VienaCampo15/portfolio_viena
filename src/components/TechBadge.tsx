interface TechBadgeProps {
  label: string;
}

const TechBadge = ({ label }: TechBadgeProps) => {
  return (
    <span className="
      px-3 py-1 rounded-full
      bg-indigo-500/10 text-indigo-400
      border border-indigo-500/20
      text-sm font-medium
      hover:bg-indigo-500/20 transition-colors
    ">
      {label}
    </span>
  );
};

export default TechBadge;
