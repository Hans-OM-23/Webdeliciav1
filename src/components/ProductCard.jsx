import React from 'react';

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h2 className="text-lg font-bold">{product.name}</h2>
        <p className="text-sm text-gray-600">{product.category}</p>
        <p className="text-blue-600 font-bold mt-2">${product.price.toFixed(2)}</p>
        <button onClick={() => onAddToCart(product.id)} className="mt-3 w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}