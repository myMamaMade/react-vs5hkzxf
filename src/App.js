import React, { useMemo, useState } from "react";

// --- Brand info ---
const BRAND = {
  name: "my MamaMade",
  tagline: "Feels like home.",
  colors: {
    bg: "#F9F6F3",
    brown: "#6F4E37",
    ink: "#1F1B16",
    accent: "#7A4CFF",
    soft: "#EDE7E1",
  },
};

// --- Product data ---
const CATEGORIES = [
  { id: "all", label: "Toate" },
  { id: "gentle", label: "Gentle Beginnings" },
  { id: "cozy", label: "Cozy Moments" },
  { id: "dream", label: "Dream Land" },
  { id: "everlasting", label: "Everlasting" },
];

const PRODUCTS = [
  {
    id: "gb-01",
    title: "Swaddle tricotat – Almond",
    category: "gentle",
    price: 220,
    size: "80×80 cm",
    material: "Bouclé mohair–lână–acrilic",
    color: "Almond",
    image:
      "https://images.unsplash.com/photo-1605128226118-4dd5cde3a3af?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Textură aerată, perfectă pentru primele luni. Delicat pe pielea bebelușului.",
  },
  {
    id: "cz-01",
    title: "Pătură – Cozy Grey",
    category: "cozy",
    price: 340,
    size: "100×100 cm",
    material: "Bouclé mohair–lână–acrilic",
    color: "Warm Grey",
    image:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Țesătură densă pentru seri liniștite. Ideală pentru pătuț sau cărucior.",
  },
  {
    id: "dl-01",
    title: "Pătură – Dreamy Sage",
    category: "dream",
    price: 360,
    size: "90×110 cm",
    material: "Bouclé mohair–lână–acrilic",
    color: "Sage Green",
    image:
      "https://images.unsplash.com/photo-1604335399105-a0d7f7d1ea36?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Culori calmante pentru somn ușor. Se spală ușor, se usucă rapid.",
  },
  {
    id: "ev-01",
    title: "Pătură – Everlasting Taupe",
    category: "everlasting",
    price: 520,
    size: "100×120 cm",
    material: "Fibră premium (ediție de vârf)",
    color: "Taupe",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop",
    blurb:
      "Vârful de gamă: durabilitate și finețe. Cadoul memorabil.",
  },
];

export default function App() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [cart, setCart] = useState([]);
  const [focus, setFocus] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const filtered = useMemo(() => {
    return PRODUCTS.filter(
      (p) =>
        (cat === "all" || p.category === cat) &&
        (query.trim() === "" ||
          p.title.toLowerCase().includes(query.toLowerCase()))
    );
  }, [cat, query]);

  const subtotal = useMemo(
    () => cart.reduce((s, i) => s + i.price * i.qty, 0),
    [cart]
  );

  const addToCart = (p) => {
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.id === p.id);
      if (idx > -1) {
        const copy = [...prev];
        copy[idx] = { ...copy[idx], qty: copy[idx].qty + 1 };
        return copy;
      }
      return [...prev, { id: p.id, title: p.title, price: p.price, qty: 1 }];
    });
    setDrawerOpen(true);
  };

  const removeItem = (id) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  const changeQty = (id, delta) =>
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id
            ? { ...i, qty: Math.max(1, i.qty + delta) }
            : i
        )
        .filter((i) => i.qty > 0)
    );

  return (
    <div
      className="min-h-screen"
      style={{ background: BRAND.colors.bg, color: BRAND.colors.ink }}
    >
      <header
        className="sticky top-0 z-40 backdrop-blur bg-white/70 border-b"
        style={{ borderColor: BRAND.colors.soft }}
      >
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ background: BRAND.colors.brown }}
            >
              <span className="text-white text-sm font-semibold">MM</span>
            </div>
            <div>
              <div
                className="font-semibold tracking-tight"
                style={{ color: BRAND.colors.brown }}
              >
                {BRAND.name}
              </div>
              <div className="text-xs opacity-70">{BRAND.tagline}</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input
              placeholder="Caută pături, culori, materiale…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="px-3 py-2 rounded-lg border w-64 outline-none"
              style={{ borderColor: BRAND.colors.soft }}
            />
            <button
              onClick={() => setDrawerOpen(true)}
              className="rounded-full px-3 py-2 border"
              style={{ borderColor: BRAND.colors.soft }}
            >
              Coș ({cart.reduce((s, i) => s + i.qty, 0)})
            </button>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <h2 className="text-2xl font-semibold mb-6">Colecții</h2>
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <article
              key={p.id}
              className="group rounded-2xl overflow-hidden border hover:shadow-md transition"
              style={{ borderColor: BRAND.colors.soft }}
            >
              <button
                onClick={() => setFocus(p)}
                className="text-left w-full"
              >
                <div className="relative">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-60 object-cover"
                  />
                </div>
                <div className="px-4 pt-4 pb-3">
                  <h3 className="font-medium leading-snug">{p.title}</h3>
                  <p className="text-sm opacity-70 mt-1">{p.blurb}</p>
                  <div className="mt-3 flex items-center justify-between">
                    <div className="font-semibold">{p.price} RON</div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        addToCart(p);
                      }}
                      className="px-3 py-1.5 rounded-lg text-sm text-white"
                      style={{ background: BRAND.colors.accent }}
                    >
                      Adaugă în coș
                    </button>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </section>

      <footer
        className="border-t"
        style={{ borderColor: BRAND.colors.soft }}
      >
        <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-3 gap-6 text-sm">
          <div>
            <div
              className="font-semibold"
              style={{ color: BRAND.colors.brown }}
            >
              {BRAND.name}
            </div>
            <p className="mt-2 opacity-80">
              Handmade • România • @myMamaMade
            </p>
          </div>
          <div>
            <div className="font-semibold">Asistență</div>
            <ul className="mt-2 space-y-1 opacity-80">
              <li>Îngrijire & materiale</li>
              <li>Livrare & retur</li>
              <li>Garanție calitate</li>
            </ul>
          </div>
          <div>
            <div className="font-semibold">Contact</div>
            <ul className="mt-2 space-y-1 opacity-80">
              <li>Email: care@mymamamade.com</li>
              <li>WhatsApp: 0775 137 836</li>
              <li>Instagram: @myMamaMade</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
