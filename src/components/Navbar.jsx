import React from 'react';

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-bold">DeliciaEcommerce</h1>
        <ul className="flex space-x-4">
          <li><a href="#catalog" className="hover:underline">Catálogo</a></li>
          <li><a href="#cart" className="hover:underline">Carrito</a></li>
          <li><a href="#" className="hover:underline">Login</a></li>
        </ul>
      </div>
    </nav>
  );
}