import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { events, restaurants, stores } from '../data/kioskData';

const categories = [
  { name: 'Eventos', icon: '✦', description: 'Qué está pasando hoy', tone: 'from-violet-500 to-indigo-600' },
  { name: 'Comida', icon: '🍽', description: 'Sabores para cada momento', tone: 'from-orange-400 to-rose-500' },
  { name: 'Tiendas', icon: '⌘', description: 'Moda, hogar y mucho más', tone: 'from-sky-400 to-cyan-600' },
];

const slides = [
  { category: 'Evento destacado', title: 'Noches de verano', description: 'Música en vivo, experiencias para toda la familia y sorpresas cada viernes.', action: 'Ver agenda', target: 'Eventos', accent: 'from-violet-600 via-fuchsia-500 to-pink-500', art: '♫' },
  { category: 'Sabores', title: 'Ruta gastronómica', description: 'Conoce nuestros restaurantes y escanea un QR para abrir cada menú.', action: 'Explorar restaurantes', target: 'Comida', accent: 'from-orange-500 via-rose-500 to-pink-600', art: '✦' },
  { category: 'Oferta de la semana', title: 'Hasta 30% de descuento', description: 'Descubre las marcas participantes y aprovecha beneficios exclusivos.', action: 'Ver ofertas', target: 'Tiendas', accent: 'from-emerald-500 via-teal-500 to-cyan-600', art: '%' },
];

function RestaurantCard({ restaurant }) {
  const [menuUrl, setMenuUrl] = useState(restaurant.menuPath);

useEffect(() => {
    setMenuUrl(`${window.location.origin}${restaurant.menuPath}`);
  }, [restaurant.menuPath]);

  return (
    <article className="flex min-h-60 flex-col justify-between rounded-3xl border border-white/10 bg-slate-900 p-5 shadow-lg">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${restaurant.accent} text-lg font-black text-white`}>⌁</span>
          <h3 className="mt-3 text-xl font-black text-white">{restaurant.name}</h3>
          {restaurant.offer && <p className="mt-2 inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-slate-950">{restaurant.offer}</p>}
          <p className="mt-2 text-sm text-cyan-200">{restaurant.cuisine}</p>
          <p className="mt-3 text-sm text-slate-400">{restaurant.location}</p>
        </div>
        <div className="shrink-0 rounded-xl bg-white p-2">
          <QRCodeSVG value={menuUrl} size={72} level="M" aria-label={`Código QR para el menú de ${restaurant.name}`} />
        </div>
      </div>
      <a href={restaurant.menuPath} className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-cyan-300/50 px-4 text-sm font-bold text-cyan-200 transition hover:bg-cyan-300 hover:text-slate-950">
        Ver menú <span className="ml-2" aria-hidden="true">→</span>
      </a>
    </article>
  );
}

function CategoryContent({ category }) {
  if (category === 'Comida') {
    return (
      <div className="grid gap-4 lg:grid-cols-3">
        {restaurants.map((restaurant) => <RestaurantCard key={restaurant.slug} restaurant={{ ...restaurant, menuPath: `/menu/${restaurant.slug}` }} />)}
      </div>
    );
  }

  const entries = category === 'Eventos' ? events : stores;
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {entries.map((entry) => (
        <article key={entry.name} className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-lg">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-300/15 text-xl font-black text-cyan-200">{entry.icon}</span>
          <h3 className="mt-5 text-xl font-black text-white">{entry.name}</h3>
          {entry.offer && <p className="mt-3 inline-flex rounded-full bg-amber-300 px-3 py-1 text-xs font-black text-slate-950">{entry.offer}</p>}
          <p className="mt-2 text-sm font-semibold text-cyan-200">{entry.date || entry.category}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{entry.detail || entry.location}</p>
          <p className="mt-4 text-xs font-medium tracking-wide text-slate-500 uppercase">{entry.location}</p>
        </article>
      ))}
    </div>
  );
}

export default function KioskCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState(null);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, []);

  const showPrevious = () => setActiveSlide((current) => (current - 1 + slides.length) % slides.length);
  const showNext = () => setActiveSlide((current) => (current + 1) % slides.length);
  const selectCategory = (category) => {
    setActiveCategory(category);
    window.setTimeout(() => document.getElementById('category-content')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 0);
  };
  const slide = slides[activeSlide];

  return (
    <section className="space-y-8" aria-label="Información destacada del centro comercial">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {categories.map((category) => {
          const isActive = activeCategory === category.name;
          return <button key={category.name} type="button" onClick={() => selectCategory(category.name)} className={`group min-h-36 rounded-3xl bg-gradient-to-br ${category.tone} p-5 text-left shadow-lg transition duration-200 hover:-translate-y-1 focus:outline-none focus:ring-4 focus:ring-white/70 ${isActive ? 'ring-4 ring-white/80' : ''}`} aria-pressed={isActive}>
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/20 text-2xl font-black text-white">{category.icon}</span>
            <span className="mt-4 block text-lg font-black text-white">{category.name}</span>
            <span className="mt-1 block text-xs font-medium leading-4 text-white/80">{category.description}</span>
          </button>;
        })}
      </div>

      <article className={`relative min-h-105 overflow-hidden rounded-[2rem] bg-gradient-to-br ${slide.accent} p-7 shadow-2xl sm:p-10`} aria-live="polite">
        <div className="absolute -right-8 -top-16 text-[16rem] font-black leading-none text-white/10">{slide.art}</div>
        <div className="relative flex min-h-80 max-w-xl flex-col items-start justify-end">
          <p className="text-sm font-bold tracking-[0.2em] text-white/80 uppercase">{slide.category}</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight text-white sm:text-6xl">{slide.title}</h2>
          <p className="mt-4 max-w-md text-base leading-7 text-white/90 sm:text-lg">{slide.description}</p>
          <button type="button" onClick={() => selectCategory(slide.target)} className="mt-7 mb-16 min-h-14 rounded-2xl bg-white px-6 text-base font-black text-slate-900 shadow-md transition hover:scale-105 focus:outline-none focus:ring-4 focus:ring-slate-900/30">
            {slide.action} <span aria-hidden="true">→</span>
          </button>
        </div>
        <div className="absolute inset-x-7 bottom-7 flex items-center justify-between sm:inset-x-10 sm:bottom-10">
          <div className="flex gap-2" aria-label="Seleccionar diapositiva">
            {slides.map((item, index) => <button key={item.title} type="button" onClick={() => setActiveSlide(index)} className={`h-3 rounded-full transition ${index === activeSlide ? 'w-8 bg-white' : 'w-3 bg-white/45 hover:bg-white/75'}`} aria-label={`Mostrar: ${item.title}`} aria-current={index === activeSlide ? 'true' : undefined} />)}
          </div>
          <div className="flex gap-2">
            <button type="button" onClick={showPrevious} className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-2xl text-white transition hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Diapositiva anterior">‹</button>
            <button type="button" onClick={showNext} className="flex h-12 w-12 items-center justify-center rounded-full bg-black/20 text-2xl text-white transition hover:bg-black/35 focus:outline-none focus:ring-2 focus:ring-white" aria-label="Diapositiva siguiente">›</button>
          </div>
        </div>
      </article>

      {activeCategory && (
        <section id="category-content" className="scroll-mt-6 rounded-[2rem] border border-white/10 bg-slate-950/50 p-6 sm:p-8" aria-live="polite">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm font-bold tracking-[0.18em] text-cyan-300 uppercase">Explora</p>
              <h2 className="mt-1 text-3xl font-black text-white">{activeCategory}</h2>
            </div>
            {activeCategory === 'Comida' && <p className="max-w-sm text-sm text-slate-400">Escanea el QR de un restaurante para abrir su menú en tu teléfono.</p>}
          </div>
          <CategoryContent category={activeCategory} />
        </section>
      )}
    </section>
  );
}





