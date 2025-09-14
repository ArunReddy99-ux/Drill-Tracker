// Simple Badge component
export function Badge({ children, className = "", variant = "" }) {
  let base = "inline-block px-2 py-1 rounded text-xs font-semibold ";
  let variants = {
    outline: "border border-gray-300",
    secondary: "bg-gray-200 text-gray-800",
  };
  return (
    <span className={`${base} ${variants[variant] || ""} ${className}`.trim()}>
      {children}
    </span>
  );
}
