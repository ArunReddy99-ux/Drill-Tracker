// Simple Button component
export function Button({
  children,
  asChild = false,
  className = "",
  ...props
}) {
  const base =
    "px-4 py-2 rounded bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all ";
  if (asChild && children) return children;
  return (
    <button className={`${base} ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
