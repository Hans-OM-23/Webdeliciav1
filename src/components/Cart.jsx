import React from 'react';

export default function Cart({ items, onRemove }) {
  const total = items.reduce((s, i) => s + i.price * i.quantity, 0);
  return (
    <div className="p-4 bg-white shadow-md rounded-lg">
      <h3 className="text-xl font-semibold mb-4">Resumen</h3>
      <ul className="mb-4">
        {items.length === 0 ? <li className="text-gray-600">Carrito vacío</li> : items.map(item => (
          <li key={item.id} className="flex justify-between items-center mb-2">
            <span>{item.name} x {item.quantity}</span>
            <div className="flex items-center space-x-2">
              <span className="font-bold">${(item.price * item.quantity).toFixed(2)}</span>
              <button onClick={() => onRemove(item.id)} className="text-red-500 hover:underline">Eliminar</button>
            </div>
          </li>
        ))}
      </ul>
      <div className="flex justify-between items-center mb-4">
        <span className="font-bold">Total</span>
        <span className="font-bold text-lg">${total.toFixed(2)}</span>
      </div>
      <button onClick={() => alert('Checkout pendiente de integración con Firebase')} className="w-full bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">Finalizar Compra</button>
    </div>
  );
}