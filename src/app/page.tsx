const yellowShades = [
  { name: "Cream", hex: "#FFFDD0" },
  { name: "Lemon chiffon", hex: "#FFFACD" },
  { name: "Light yellow", hex: "#FFFFE0" },
  { name: "Lemon", hex: "#FFF44F" },
  { name: "Canary", hex: "#FFEF00" },
  { name: "Yellow", hex: "#FEFE33" },
  { name: "Goldenrod", hex: "#DAA520" },
  { name: "Gold", hex: "#FFD700" },
  { name: "Amber", hex: "#FFBF00" },
  { name: "Mustard", hex: "#FFDB58" },
  { name: "Saffron", hex: "#F4C430" },
  { name: "Corn", hex: "#FBEC5D" },
  { name: "Sunflower", hex: "#FFDA03" },
  { name: "Honey", hex: "#EB9605" },
  { name: "Olive", hex: "#BAB86C" },
  { name: "Ochre", hex: "#CC7722" },
  { name: "Marigold", hex: "#EAA221" },
  { name: "Dandelion", hex: "#F0E130" },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-amber-50">
      <header className="border-b border-amber-200/60 bg-amber-100/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <h1 className="text-2xl font-bold tracking-tight text-amber-900 sm:text-3xl">
            Shades of Yellow
          </h1>
          <p className="mt-1 text-amber-800/80">
            A palette of yellow tones for your next project.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {yellowShades.map((shade) => (
            <div
              key={shade.hex}
              className="group overflow-hidden rounded-xl border border-amber-200/50 bg-white shadow-sm transition hover:shadow-md"
            >
              <div
                className="h-24 w-full transition group-hover:scale-[1.02]"
                style={{ backgroundColor: shade.hex }}
              />
              <div className="border-t border-amber-100 bg-white px-3 py-2">
                <p className="font-medium text-amber-900">{shade.name}</p>
                <p className="font-mono text-xs text-amber-700/80">
                  {shade.hex}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="mt-16 border-t border-amber-200/60 bg-amber-100/50 py-6">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-amber-800/70">
          Landing page · Built with Next.js
        </div>
      </footer>
    </div>
  );
}
