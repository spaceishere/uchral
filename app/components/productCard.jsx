export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition">
      <img src={product.image} alt={product.title} className="h-40 mx-auto object-contain" />

      <h2 className="mt-3  text-sm">{product.title}</h2>

      <p className="text-blue-500 font-bold mt-2">${product.price}</p>
    </div>
  );
}
