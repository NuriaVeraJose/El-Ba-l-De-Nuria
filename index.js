import React, { useMemo, useState } from "react";
import { ShoppingCart } from "lucide-react";

const STORE_NAME = "El Baúl de Nuria";
const PHONE_WHATSAPP = "+34685771544";

const PRODUCTS = [
  {
    id: "p1",
    title: "iPhone 11 128GB",
    price: 220,
    condition: "Usado - Muy buen estado",
    category: "Electrónica",
    image: "/iphone.jpg",
    description: "Funciona perfecto. Batería 85%. Incluye caja y cable.",
  },
  {
    id: "p2",
    title: "Sudadera Nike (M)",
    price: 18,
    condition: "Usado - Como nuevo",
    category: "Ropa",
    image: "/sudadera.jpg",
    description: "Sin manchas ni roturas. Color gris. Muy poco uso.",
  },
];

function formatCurrency(num) {
  return new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR" }).format(num);
}

export default function TiendaRapida() {
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState({});

  const filtered = useMemo(() => {
    return PRODUCTS.filter((p) =>
      [p.title, p.description, p.category, p.condition]
        .join(" ")
        .toLowerCase()
        .includes(query.toLowerCase())
    );
  }, [query]);

  const cartItems = useMemo(() => {
    return Object.entries(cart).map(([id, qty]) => {
      const item = PRODUCTS.find((p) => p.id === id);
      return { ...item, qty };
    });
  }, [cart]);

  const total = cartItems.reduce((acc, it) => acc + it.price * it.qty, 0);

  const addToCart = (id) => setCart((c) => ({ ...c, [id]: (c[id] || 0) + 1 }));
  const decFromCart = (id) =>
    setCart((c) => {
      const next = { ...c };
      if (!next[id]) return c;
      if (next[id] === 1) delete next[id];
      else next[id] -= 1;
      return next;
    });
  const removeFromCart = (id) =>
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });

  const waMessage = useMemo(() => {
    if (cartItems.length === 0) return "Hola, me interesa comprar";
    const lines = cartItems.map(
      (it) => `• ${it.title} x${it.qty} — ${formatCurrency(it.price * it.qty)}`
    );
    lines.push("");
    lines.push(`Total: ${formatCurrency(total)}`);
    return `Hola, quiero este pedido:%0A${encodeURIComponent(lines.join("%0A"))}`;
  }, [cartItems, total]);

  const whatsappLink = `https://wa.me/${PHONE_WHATSAPP.replace(/\D/g, "")}?text=${waMessage}`;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">{STORE_NAME}</h1>
        <div>
          <ShoppingCart className="inline mr-2" />
          {cartItems.length}
        </div>
      </header>

      <input
        placeholder="Buscar productos..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="border p-2 w-full mb-6"
      />

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map((p) => (
          <div key={p.id} className="border rounded-lg p-4 shadow">
            <img src={p.image} alt={p.title} className="h-40 w-full object-cover rounded" />
            <h2 className="text-lg font-semibold mt-2">{p.title}</h2>
            <p className="text-sm text-gray-600">{p.condition}</p>
            <p className="text-sm">{p.description}</p>
            <div className="flex justify-between items-center mt-3">
              <span className="font-bold">{formatCurrency(p.price)}</span>
              <button
                className="bg-blue-600 text-white px-3 py-1 rounded"
                onClick={() => addToCart(p.id)}
              >
                Agregar
              </button>
            </div>
          </div>
        ))}
      </div>

      <section className="mt-10 p-4 border-t">
        <h2 className="font-bold text-lg mb-4">Carrito</h2>
        {cartItems.length === 0 ? (
          <p>No hay productos en el carrito</p>
        ) : (
          <>
            {cartItems.map((it) => (
              <div key={it.id} className="flex justify-between items-center mb-2">
                <span>
                  {it.title} x{it.qty}
                </span>
                <div className="flex gap-2">
                  <button onClick={() => decFromCart(it.id)}>-</button>
                  <button onClick={() => addToCart(it.id)}>+</button>
                  <button onClick={() => removeFromCart(it.id)}>🗑</button>
                </div>
              </div>
            ))}
            <p className="mt-4 font-semibold">Total: {formatCurrency(total)}</p>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              className="block mt-4 bg-green-600 text-white p-2 text-center rounded"
            >
              Finalizar por WhatsApp
            </a>
          </>
        )}
      </section>
    </div>
  );
}