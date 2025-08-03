export function Card({ children, ...props }) {
  return <div className='rounded-xl bg-gray-800 p-4' {...props}>{children}</div>;
}export function CardContent({ children }) {
  return <div>{children}</div>;
}