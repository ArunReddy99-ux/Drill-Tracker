// Simple Card components
export function Card({ children, className = "" }) {
  return (
    <div className={`bg-white shadow rounded-lg ${className}`.trim()}>
      {children}
    </div>
  );
}
export function CardHeader({ children }) {
  return <div className="p-4 border-b">{children}</div>;
}
export function CardTitle({ children }) {
  return <h2 className="text-lg font-bold">{children}</h2>;
}
export function CardDescription({ children, className = "" }) {
  return (
    <div className={`text-sm text-gray-500 ${className}`.trim()}>
      {children}
    </div>
  );
}
export function CardContent({ children, className = "" }) {
  return <div className={`p-4 ${className}`.trim()}>{children}</div>;
}
export function CardFooter({ children, className = "" }) {
  return <div className={`p-4 border-t ${className}`.trim()}>{children}</div>;
}
