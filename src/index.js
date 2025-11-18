import { Navbar } from "./components/Navbar.js";
import { ProductList } from "./components/ProductList.js";
import { Cart } from "./components/Cart.js";

const app = document.getElementById("app");

const products = [
  { id: "p1", name: "Pastel de Chocolate", category: "Pasteles", price: 15.99, image: "https://via.placeholder.com/400x300" },
  { id: "p2", name: "Pan Integral", category: "Panadería", price: 3.99, image: "https://via.placeholder.com/400x300" },
  { id: "p3", name: "Croissant", category: "Panadería", price: 2.5, image: "https://via.placeholder.com/400x300" }
];

let cart = [];

function render() {
  app.innerHTML = `
    ${Navbar()}
    <main class="container mx-auto p-4">
      <section id="catalog" class="mb-8">
        <h1 class="text-2xl font-bold mb-4">Catálogo de Productos</h1>
        ${ProductList(products)}
      </section>

      <aside id="cart" class="mb-8">
        <h2 class="text-2xl font-bold mb-4">Carrito</h2>
        ${Cart(cart)}
      </aside>
    </main>
  `;
  attachHandlers();
}

function attachHandlers() {
  document.querySelectorAll("[data-add-to-cart]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.addToCart;
      const prod = products.find(p => p.id === id);
      const existing = cart.find(i => i.id === id);
      if (existing) existing.quantity += 1;
      else cart.push({ id: prod.id, name: prod.name, quantity: 1, price: prod.price });
      render();
    });
  });

  document.querySelectorAll("[data-remove-from-cart]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.removeFromCart;
      cart = cart.filter(i => i.id !== id);
      render();
    });
  });

  const finishBtn = document.getElementById("finish-order");
  if (finishBtn) {
    finishBtn.addEventListener("click", () => {
      alert("Checkout pendiente de integración con backend (Firebase).");
    });
  }
}

render();
