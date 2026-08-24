import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { events, restaurants, stores } from '../data/kioskData';

const navItems = [
  { key: 'Inicio', icon: '⌂', label: 'Inicio' },
  { key: 'Actividades', icon: '⚡', label: 'Actividades' },
  { key: 'Tiendas', icon: '♧', label: 'Tiendas' },
  { key: 'Comida', icon: '☕', label: 'Comida' },
  { key: 'Eventos', icon: '☆', label: 'Eventos' },
  { key: 'Ofertas', icon: '%', label: 'Ofertas' },
];

const featureTiles = [
  { key: 'Actividades', title: 'Actividades', subtitle: 'Go Park, Salta y Plaza', image: '/activity-gokart.png' },
  { key: 'Tiendas', title: 'Tiendas', subtitle: 'Moda, tecnología y más', image: '/kiosk-mall-hero.png' },
  { key: 'Comida', title: 'Plaza Wynwood', subtitle: 'Gastronomía y encuentros', image: '/activity-plaza.png' },
  { key: 'Eventos', title: 'Eventos', subtitle: 'Planes para disfrutar', image: '/activity-salta.png' },
];

const activities = [
  { title: 'Go Park', eyebrow: 'Adrenalina sobre ruedas', description: 'Siente la velocidad y reta a tu grupo en la pista.', image: '/activity-gokart.png', icon: '🏁', action: 'Ver experiencia' },
  { title: 'Salta', eyebrow: 'Diversión en movimiento', description: 'Trampolines, saltos y energía para toda la familia.', image: '/activity-salta.png', icon: '⚡', action: 'Conocer Salta' },
  { title: 'Plaza Wynwood', eyebrow: 'Encuentros y sabores', description: 'Restaurantes, eventos y un ambiente para compartir.', image: '/activity-plaza.png', icon: '✦', action: 'Explorar la plaza' },
];

function RestaurantCard({ restaurant }) {
  const [menuUrl, setMenuUrl] = useState(restaurant.menuPath);
  useEffect(() => setMenuUrl(`${window.location.origin}${restaurant.menuPath}`), [restaurant.menuPath]);

  return <article className="overflow-hidden rounded-2xl border border-white/10 bg-white shadow-lg">
    <img src="/activity-plaza.png" alt="Ambiente de Plaza Wynwood" className="h-28 w-full object-cover" />
    <div className="p-5">
      <h3 className="text-xl font-black text-slate-900">{restaurant.name}</h3>
      {restaurant.offer && <p className="mt-2 inline-flex rounded-full bg-amber-200 px-3 py-1 text-xs font-black text-amber-950">{restaurant.offer}</p>}
      <p className="mt-2 text-sm font-bold text-fuchsia-700">{restaurant.cuisine}</p>
      <p className="mt-2 text-sm text-slate-500">{restaurant.location}</p>
      <div className="mt-5 flex items-end justify-between gap-3">
        <a href={restaurant.menuPath} className="rounded-xl bg-[#160721] px-4 py-3 text-sm font-black text-white transition hover:bg-fuchsia-600">Ver menú →</a>
        <div className="rounded-lg border border-slate-200 p-1.5"><QRCodeSVG value={menuUrl} size={58} level="M" /></div>
      </div>
    </div>
  </article>;
}

function InfoCard({ item, kind }) {
  const image = kind === 'Eventos' ? '/activity-salta.png' : '/kiosk-mall-hero.png';
  return <article className="overflow-hidden rounded-2xl bg-white shadow-lg">
    <img src={image} alt="Wynwood Park" className="h-28 w-full object-cover" />
    <div className="p-5">
      <h3 className="text-xl font-black text-slate-900">{item.name}</h3>
      {item.offer && <p className="mt-2 inline-flex rounded-full bg-amber-200 px-3 py-1 text-xs font-black text-amber-950">{item.offer}</p>}
      <p className="mt-3 text-sm font-bold text-fuchsia-700">{item.date || item.category}</p>
      <p className="mt-2 text-sm leading-6 text-slate-600">{item.detail || item.location}</p>
      <p className="mt-4 text-xs font-bold tracking-wide text-slate-400 uppercase">{item.location}</p>
    </div>
  </article>;
}

export default function KioskCarousel() {
  const [section, setSection] = useState('Inicio');
  const [searchOpen, setSearchOpen] = useState(false);
  const offers = [...restaurants.filter((item) => item.offer).map((item) => ({ ...item, type: 'Comida' })), ...stores.filter((item) => item.offer).map((item) => ({ ...item, type: 'Tiendas' })), ...events.filter((item) => item.offer).map((item) => ({ ...item, type: 'Eventos' }))];
  const open = (key) => { setSection(key); setSearchOpen(false); };
  const heading = section === 'Comida' ? 'Plaza Wynwood' : section;

  return <section aria-label="Kiosco virtual de Wynwood Park">
    <nav className="sticky top-0 z-20 flex min-h-14 bg-[#160721] text-white shadow-lg sm:min-h-19 sm:justify-center">
      {navItems.map((item) => <button key={item.key} type="button" onClick={() => open(item.key)} className={`min-w-0 flex-1 border-r border-white/10 px-1 py-1 text-center transition hover:bg-white/10 sm:min-w-21 sm:flex-none sm:px-3 sm:py-2 ${section === item.key ? 'bg-fuchsia-600' : ''}`}>
        <span className="mx-auto flex h-5 items-center justify-center text-base font-black sm:h-7 sm:text-xl">{item.icon}</span><span className="mt-0.5 block truncate text-[8px] font-bold tracking-tight uppercase sm:mt-1 sm:text-[10px] sm:tracking-wide">{item.label}</span>
      </button>)}
      <button type="button" onClick={() => setSearchOpen((value) => !value)} className="min-w-0 flex-1 border-r border-white/10 px-1 py-1 text-center transition hover:bg-white/10 sm:min-w-21 sm:flex-none sm:px-3 sm:py-2"><span className="text-base sm:text-xl">⌕</span><span className="mt-0.5 block truncate text-[8px] font-bold tracking-tight uppercase sm:mt-1 sm:text-[10px] sm:tracking-wide">Buscar</span></button>
    </nav>

    {searchOpen && <div className="bg-white px-6 py-4"><input autoFocus type="search" placeholder="Busca una actividad, tienda o restaurante" className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none focus:ring-2 focus:ring-fuchsia-500" /></div>}

    {section === 'Inicio' ? <>
      <section className="relative min-h-105 overflow-hidden sm:min-h-135">
        <img src="/activity-plaza.png" alt="Plaza Wynwood de noche" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#160721]/95 via-[#160721]/45 to-transparent" />
        <div className="relative flex min-h-105 max-w-xl flex-col justify-end px-7 py-10 text-white sm:min-h-135 sm:px-12 sm:py-14">
          <p className="text-sm font-black tracking-[0.25em] text-fuchsia-300 uppercase">Bienvenido a</p>
          <h1 className="mt-3 text-5xl font-black tracking-tight sm:text-7xl">WYNWOOD<br />PARK</h1>
          <p className="mt-5 max-w-sm text-lg leading-7 text-white/85">Velocidad, saltos, sabores y experiencias para compartir.</p>
        </div>
      </section>
      <section className="bg-[#f8f3fa] px-6 py-9 sm:px-10 sm:py-12">
        <p className="text-sm font-black tracking-[0.2em] text-fuchsia-700 uppercase">Descubre Wynwood</p>
        <h2 className="mt-1 text-3xl font-black text-[#160721]">¿Qué deseas vivir hoy?</h2>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {featureTiles.map((tile) => <button key={tile.key} type="button" onClick={() => open(tile.key)} className="group relative min-h-55 overflow-hidden rounded-2xl text-left shadow-lg transition hover:-translate-y-1">
            <img src={tile.image} alt={tile.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#160721]/90 to-transparent" />
            <div className="absolute inset-x-6 bottom-5 text-white"><span className="text-2xl font-black">{tile.title}</span><span className="mt-1 block text-sm text-white/85">{tile.subtitle}</span></div>
          </button>)}
        </div>
      </section>
    </> : <section className="bg-[#f8f3fa] px-6 py-9 sm:px-10 sm:py-12">
      <button type="button" onClick={() => open('Inicio')} className="mb-5 text-sm font-bold text-fuchsia-700">← Volver al inicio</button>
      <div className="mb-8 border-b border-fuchsia-200 pb-5"><p className="text-sm font-black tracking-[0.2em] text-fuchsia-700 uppercase">Wynwood Park</p><h1 className="mt-1 text-4xl font-black text-[#160721]">{heading}</h1>{section === 'Comida' && <p className="mt-2 text-slate-600">Escanea el QR para ver el menú.</p>}</div>
      {section === 'Actividades' && <div className="grid gap-5 md:grid-cols-3">{activities.map((activity) => <article key={activity.title} className="group relative min-h-110 overflow-hidden rounded-3xl shadow-xl"><img src={activity.image} alt={activity.title} className="absolute inset-0 h-full w-full object-cover transition duration-500 group-hover:scale-105" /><div className="absolute inset-0 bg-gradient-to-t from-[#160721] via-[#160721]/40 to-transparent" /><div className="absolute inset-x-6 bottom-6 text-white"><span className="text-2xl">{activity.icon}</span><p className="mt-3 text-xs font-black tracking-[0.16em] text-fuchsia-300 uppercase">{activity.eyebrow}</p><h2 className="mt-1 text-3xl font-black">{activity.title}</h2><p className="mt-2 text-sm leading-6 text-white/85">{activity.description}</p><button type="button" className="mt-5 rounded-xl bg-fuchsia-600 px-4 py-3 text-sm font-black">{activity.action} →</button></div></article>)}</div>}
      {section === 'Comida' && <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{restaurants.map((restaurant) => <RestaurantCard key={restaurant.slug} restaurant={{ ...restaurant, menuPath: `/menu/${restaurant.slug}` }} />)}</div>}
      {section === 'Tiendas' && <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{stores.map((item) => <InfoCard key={item.name} item={item} kind="Tiendas" />)}</div>}
      {section === 'Eventos' && <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{events.map((item) => <InfoCard key={item.name} item={item} kind="Eventos" />)}</div>}
      {section === 'Ofertas' && <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">{offers.map((item) => item.type === 'Comida' ? <RestaurantCard key={item.slug} restaurant={{ ...item, menuPath: `/menu/${item.slug}` }} /> : <InfoCard key={`${item.type}-${item.name}`} item={item} kind={item.type} />)}</div>}
    </section>}
  </section>;
}


