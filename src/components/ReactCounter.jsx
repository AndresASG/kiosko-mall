import { useState } from 'react';

/** Una isla de React: recibe datos desde Astro y mantiene su propio estado. */
export default function ReactCounter({ initialCount = 0, label = 'Contador React' }) {
  const [count, setCount] = useState(initialCount);

  return (
    <section className="rounded-2xl border border-cyan-400/30 bg-slate-800 p-6 shadow-lg shadow-cyan-950/20">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-widest text-cyan-300 uppercase">Isla interactiva</p>
          <h2 className="mt-1 text-2xl font-bold text-white">{label}</h2>
        </div>
        <span className="rounded-full bg-cyan-400/15 px-3 py-1 text-sm font-medium text-cyan-200">React</span>
      </div>
      <p className="mb-5 text-slate-300">Este valor vive en el estado de React y se actualiza sin recargar la página.</p>
      <div className="flex items-center gap-4">
        <button type="button" onClick={() => setCount((currentCount) => currentCount - 1)} className="cursor-pointer rounded-lg border border-slate-600 px-4 py-2 font-bold text-slate-100 transition hover:border-cyan-300 hover:text-cyan-200" aria-label="Restar uno">-</button>
        <output className="min-w-16 text-center text-4xl font-black text-cyan-300" aria-live="polite">{count}</output>
        <button type="button" onClick={() => setCount((currentCount) => currentCount + 1)} className="cursor-pointer rounded-lg bg-cyan-400 px-4 py-2 font-bold text-slate-950 transition hover:bg-cyan-300" aria-label="Sumar uno">+</button>
        <button type="button" onClick={() => setCount(initialCount)} className="ml-auto cursor-pointer text-sm font-medium text-slate-400 transition hover:text-white">Reiniciar</button>
      </div>
    </section>
  );
}

