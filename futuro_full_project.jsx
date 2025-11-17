// Futuro Next.js Projekt – komplett kopierbar
// Du kannst diesen gesamten Ordner 1:1 auf deinen PC kopieren
// und anschließend zu GitHub hochladen.

// =============================
// package.json
// =============================
{
  "name": "futuro-shop",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.0.0",
    "react": "18.2.0",
    "react-dom": "18.2.0",
    "framer-motion": "10.16.4",
    "lucide-react": "0.263.0"
  },
  "devDependencies": {
    "tailwindcss": "4.0.0",
    "postcss": "8.4.31",
    "autoprefixer": "10.4.16",
    "typescript": "5.2.2"
  }
}

// =============================
// tailwind.config.js
// =============================
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {}
  },
  plugins: []
};

// =============================
// postcss.config.js
// =============================
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {}
  }
};

// =============================
// app/globals.css
// =============================
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  @apply bg-black text-white;
}

// =============================
// app/layout.tsx
// =============================
import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen bg-black text-white">{children}</body>
    </html>
  );
}

// =============================
// app/page.tsx
// =============================
import Navbar from "@/components/Navbar";
import Shop from "@/components/Shop";

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="p-6">
        <Shop />
      </main>
    </div>
  );
}

// =============================
// components/Logo.tsx
// =============================
export default function Logo() {
  return <div className="text-white text-3xl font-bold select-none">FUTURO</div>;
}

// =============================
// components/Navbar.tsx
// =============================
import { Search, Sparkles } from "lucide-react";
import Logo from "@/components/Logo";

export default function Navbar() {
  return (
    <div className="flex justify-between items-center px-6 py-4 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <Logo />
      <div className="flex items-center gap-4">
        <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-2">
          <Search size={18} className="text-white/60" />
          <input
            type="text"
            placeholder="Suchen..."
            className="bg-transparent text-white ml-2 outline-none placeholder-white/40"
          />
        </div>
        <div className="flex items-center gap-2 text-white/80 text-sm">
          <Sparkles size={18} /> 30 Tage später zahlen
        </div>
      </div>
    </div>
  );
}

// =============================
// components/Shop.tsx
// ===== LOGO-BEFEHLE (COPY-PASTE READY) =====
// Du kannst jede Gift Card mit einem Markenlogo aus Unsplash generieren.
// Beispiel-Logos für alle Marken:
// Steam: "https://source.unsplash.com/200x200/?steam,logo,icon"
// PlayStation: "https://source.unsplash.com/200x200/?playstation,ps5,logo"
// Xbox: "https://source.unsplash.com/200x200/?xbox,logo"
// Nintendo: "https://source.unsplash.com/200x200/?nintendo,switch,logo"
// Netflix: "https://source.unsplash.com/200x200/?netflix,logo"
// Spotify: "https://source.unsplash.com/200x200/?spotify,logo"
// Amazon: "https://source.unsplash.com/200x200/?amazon,logo"
// Apple: "https://source.unsplash.com/200x200/?apple,logo"
// Google Play: "https://source.unsplash.com/200x200/?google,play,logo"
// Roblox: "https://source.unsplash.com/200x200/?roblox,logo"
// Fortnite: "https://source.unsplash.com/200x200/?fortnite,logo"
// EA: "https://source.unsplash.com/200x200/?ea,logo"
// Disney+: "https://source.unsplash.com/200x200/?disney,logo"
// Uber: "https://source.unsplash.com/200x200/?uber,logo"
// Adidas: "https://source.unsplash.com/200x200/?adidas,logo"
// H&M: "https://source.unsplash.com/200x200/?h&m,logo"
// Zalando: "https://source.unsplash.com/200x200/?zalando,logo"
// crypto.com: "https://source.unsplash.com/200x200/?crypto,logo"
// Bitpanda: "https://source.unsplash.com/200x200/?bitcoin,logo"
// =============================
// =============================
"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import PurchaseModal from "@/components/modals/PurchaseModal";

export default function Shop() {
  const [selected, setSelected] = useState<any>(null);

  const cards = [
    {
      name: "Steam",
      logo: "https://source.unsplash.com/200x200/?steam,logo",
      category: "Gaming",
    },
    {
      name: "PlayStation",
      logo: "https://source.unsplash.com/200x200/?playstation,logo",
      category: "Gaming",
    },
  ];

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {cards.map((card) => (
          <motion.div
            key={card.name}
            whileHover={{ scale: 1.05 }}
            className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-4 flex flex-col items-center cursor-pointer transition"
            onClick={() => setSelected(card)}
          >
            <img
              src={card.logo}
              className="w-20 h-20 object-contain mb-3"
              alt={card.name}
            />
            <div className="text-white font-semibold">{card.name}</div>
            <div className="text-white/60 text-sm">{card.category}</div>
          </motion.div>
        ))}
      </div>

      {selected && <PurchaseModal card={selected} onClose={() => setSelected(null)} />}
    </>
  );
}

// =============================
// components/modals/PurchaseModal.tsx
// =============================
"use client";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function PurchaseModal({ card, onClose }: any) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-xl flex items-center justify-center p-4 z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        className="bg-white/5 border border-white/10 rounded-3xl p-6 w-full max-w-lg text-white"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold">{card.name}</h2>
          <button onClick={onClose} className="text-white/60 hover:text-white">X</button>
        </div>

        <div className="flex justify-center mb-6">
          <img src={card.logo} alt={card.name} className="w-32 h-32 object-contain" />
        </div>

        <div className="space-y-4">
          <select className="w-full p-3 bg-white/10 rounded-full border border-white/20 text-white">
            {[5, 10, 25, 50, 100, 200, 500].map((v) => (
              <option key={v} value={v} className="text-black">
                €{v}
              </option>
            ))}
          </select>

          <button className="w-full bg-white text-black rounded-full py-3 font-semibold hover:bg-white/80 transition">
            Kaufen
          </button>

          <div className="text-center text-white/60 text-sm flex items-center justify-center gap-2">
            <Sparkles size={16} /> 30 Tage später zahlen
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
