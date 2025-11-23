export default function Card({ title, children }) {
  return (
    <div className="p-4 bg-white rounded-lg shadow-sm border">
      <div className="text-sm text-gray-600 mb-2">{title}</div>
      {children}
    </div>
  );
}
