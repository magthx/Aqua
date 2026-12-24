"use client";

import { useCallback, useEffect, useState } from "react";
import SearchBar from "./SearchBar";
import { Current, Daily, Details, Hourly } from "./Panels";
import { describe, getForecast, placeAt, type Forecast, type Place, type Unit } from "@/lib/weather";

const DEFAULT_PLACE: Place = { name: "Ciudad de México", region: "México", latitude: 19.4326, longitude: -99.1332 };

// Storage can be blocked (private windows), so failures are ignored.
const load = (key: string) => {
  try {
    return JSON.parse(localStorage.getItem(key) ?? "null");
  } catch {
    return null;
  }
};
const save = (key: string, value: unknown) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

function background(forecast: Forecast | null) {
  if (!forecast) return "from-slate-800 to-sky-900";
  const { sky } = describe(forecast.current.weather_code);
  if (!forecast.current.is_day) return "from-slate-950 to-indigo-950";
  if (sky === "clear" || sky === "partly") return "from-sky-700 to-blue-900";
  if (sky === "storm") return "from-slate-800 to-violet-950";
  return "from-slate-600 to-slate-900";
}

export default function WeatherApp() {
  const [place, setPlace] = useState<Place | null>(null);
  const [data, setData] = useState<{ place: Place; forecast: Forecast } | null>(null);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [unit, setUnit] = useState<Unit>("C");
  const [attempt, setAttempt] = useState(0);

  const choose = useCallback((next: Place) => {
    setNotice("");
    setPlace(next);
    save("aqua.place", next);
  }, []);

  const locate = useCallback(
    (fallback?: Place) => {
      const fail = () => {
        setNotice("No pudimos obtener tu ubicación. Busca una ciudad.");
        if (fallback) setPlace(fallback);
      };
      if (!navigator.geolocation) return fail();
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => placeAt(coords.latitude, coords.longitude).then(choose),
        fail,
        { timeout: 8000, maximumAge: 600_000 }
      );
    },
    [choose]
  );

  useEffect(() => {
    setUnit(load("aqua.unit") === "F" ? "F" : "C");
    const saved: Place | null = load("aqua.place");
    if (saved?.name) return setPlace(saved);
    // Show something right away; replace it if the visitor shares their location.
    setPlace(DEFAULT_PLACE);
    locate();
  }, [locate]);

  useEffect(() => {
    if (!place) return;
    const controller = new AbortController();
    const refresh = () =>
      getForecast(place, controller.signal)
        .then((forecast) => {
          setData({ place, forecast });
          setError("");
        })
        .catch(() => !controller.signal.aborted && setError("No se pudo cargar el clima. Revisa tu conexión."));
    refresh();
    const timer = setInterval(refresh, 15 * 60_000);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, [place, attempt]);

  const toggleUnit = () => {
    const next = unit === "C" ? "F" : "C";
    setUnit(next);
    save("aqua.unit", next);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-b text-white ${background(data?.forecast ?? null)}`}>
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col gap-4 p-4 sm:p-6">
        <header className="flex flex-wrap items-center gap-3">
          <p className="mr-auto text-2xl font-bold tracking-tight">Aqua</p>
          <button onClick={toggleUnit} className="glass rounded-full px-4 py-2 font-semibold hover:bg-white/25 sm:order-last" aria-label={`Cambiar a grados ${unit === "C" ? "Fahrenheit" : "Celsius"}`}>
            °{unit}
          </button>
          <SearchBar onSelect={choose} onLocate={() => locate()} />
        </header>

        {(error || notice) && (
          <p role="status" className="glass flex items-center justify-between gap-3 rounded-2xl px-4 py-3">
            {error || notice}
            {error && (
              <button onClick={() => setAttempt((n) => n + 1)} className="rounded-full bg-white px-4 py-1 font-semibold text-slate-900">
                Reintentar
              </button>
            )}
          </p>
        )}

        <main className="flex flex-1 flex-col gap-4" aria-busy={data?.place !== place}>
          {data ? (
            <>
              <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
                <Current forecast={data.forecast} unit={unit} place={data.place} />
                <Details forecast={data.forecast} />
              </div>
              <Hourly forecast={data.forecast} unit={unit} />
              <Daily forecast={data.forecast} unit={unit} />
            </>
          ) : (
            !error && (
              <div className="grid animate-pulse gap-4" aria-label="Cargando clima">
                <div className="glass h-96 rounded-3xl" />
                <div className="glass h-40 rounded-3xl" />
              </div>
            )
          )}
        </main>

        <footer className="py-4 text-center text-sm text-white/65">
          Datos de{" "}
          <a className="underline" href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>
          {" · "}Creado por{" "}
          <a className="underline" href="https://github.com/magthx" target="_blank" rel="noopener noreferrer">Dylan Magallón</a>
          {" · "}
          <a className="underline" href="https://www.linkedin.com/in/dylan-magall%C3%B3n-565bb5326/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </footer>
      </div>
    </div>
  );
}
