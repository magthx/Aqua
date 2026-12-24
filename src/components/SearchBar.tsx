"use client";

import { useEffect, useState } from "react";
import { FiMapPin, FiSearch } from "react-icons/fi";
import { searchPlaces, type Place } from "@/lib/weather";

type Props = { onSelect: (place: Place) => void; onLocate: () => void };

export default function SearchBar({ onSelect, onLocate }: Props) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Place[] | null>(null);

  useEffect(() => {
    if (query.trim().length < 2) return setResults(null);
    const controller = new AbortController();
    const timer = setTimeout(() => {
      searchPlaces(query.trim(), controller.signal)
        .then(setResults)
        .catch(() => !controller.signal.aborted && setResults([]));
    }, 300);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  const select = (place: Place) => {
    setQuery("");
    setResults(null);
    onSelect(place);
  };

  return (
    <form
      role="search"
      className="relative flex w-full gap-2 sm:max-w-md"
      onSubmit={(e) => {
        e.preventDefault();
        if (results?.[0]) select(results[0]);
      }}
      onKeyDown={(e) => e.key === "Escape" && setQuery("")}
    >
      <label className="glass flex flex-1 items-center gap-2 rounded-full px-4">
        <FiSearch aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar ciudad…"
          aria-label="Buscar ciudad"
          className="w-full bg-transparent py-3 outline-none placeholder:text-white/70"
        />
      </label>
      <button type="button" onClick={onLocate} className="glass rounded-full p-3.5 hover:bg-white/25" aria-label="Usar mi ubicación" title="Usar mi ubicación">
        <FiMapPin aria-hidden />
      </button>
      {results && (
        <ul className="absolute inset-x-0 top-full z-10 mt-2 overflow-hidden rounded-2xl bg-slate-900/95 shadow-xl">
          {results.length === 0 && <li className="px-4 py-3 text-white/70">Sin resultados</li>}
          {results.map((place) => (
            <li key={`${place.latitude},${place.longitude}`}>
              <button type="button" onClick={() => select(place)} className="w-full px-4 py-3 text-left hover:bg-white/10 focus-visible:bg-white/10">
                {place.name} <span className="text-sm text-white/60">{place.region}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
