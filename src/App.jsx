import React, { useState } from 'react';
import Navbar from './components/Navbar';
import ProductList from './components/ProductList';
import Cart from './components/Cart';

const initialProducts = [
    { id: 'p1', name: 'Pastel de Chocolate', category: 'Pasteles', price: 15.99, image: 'https://via.placeholder.com/400x300' },
    { id: 'p2', name: 'Pan Integral', category: 'Panadería', price: 3.99, image: 'https://via.placeholder.com/400x300' },
    { id: 'p3', name: 'Croissant', category: 'Panadería', price: 2.5, image: 'https://via.placeholder.com/400x300' },
];

export default function App() {
    const [products] = useState(initialProducts);
    const [cart, setCart] = useState([]);

    function addToCart(productId) {
        setCart(prev => {
            const existing = prev.find(i => i.id === productId);
            if (existing) {
                return prev.map(i => i.id === productId ? { ...i, quantity: i.quantity + 1 } : i);
            } else {
                const p = products.find(x => x.id === productId);
                return [...prev, { id: p.id, name: p.name, price: p.price, quantity: 1 }];
            }
        });
    }

    function removeFromCart(productId) {
        setCart(prev => prev.filter(i => i.id !== productId));
    }

    return (
        <div>
            <Navbar />
            <main className="container mx-auto p-4">
                <section id="catalog" className="mb-8">
                    <h1 className="text-2xl font-bold mb-4">Catálogo de Productos</h1>
                    <ProductList products={products} onAddToCart={addToCart} />
                </section>

                <aside id="cart" className="mb-8">
                    <h2 className="text-2xl font-bold mb-4">Carrito</h2>
                    <Cart items={cart} onRemove={removeFromCart} />
                </aside>
            </main>
        </div>
    );
}