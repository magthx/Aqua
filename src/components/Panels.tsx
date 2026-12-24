import { FiDroplet } from "react-icons/fi";
import SkyIcon from "./SkyIcon";
import {
  clock, compass, degrees, describe, nextHours, uvLevel, weekday,
  type Forecast, type Place, type Unit,
} from "@/lib/weather";

type Props = { forecast: Forecast; unit: Unit };

const Rain = ({ percent }: { percent: number }) => (
  <span className={`flex items-center gap-0.5 text-xs text-sky-200 ${percent < 10 ? "invisible" : ""}`}>
    <FiDroplet aria-label="Probabilidad de lluvia" />
    {percent}%
  </span>
);

export function Current({ forecast, unit, place }: Props & { place: Place }) {
  const { current, daily } = forecast;
  return (
    <section className="glass flex flex-col justify-between rounded-3xl p-6 sm:p-8" aria-label="Clima actual">
      <div>
        <h1 className="text-2xl font-semibold sm:text-3xl">{place.name}</h1>
        <p className="text-white/70">{place.region}</p>
        <p className="text-sm text-white/60">Hora local {clock(current.time)}</p>
      </div>
      <div className="my-6 flex items-center justify-between">
        <p className="text-8xl font-light tracking-tighter sm:text-9xl">{degrees(current.temperature_2m, unit)}</p>
        <SkyIcon code={current.weather_code} isDay={current.is_day === 1} className="size-32 sm:size-44" />
      </div>
      <div>
        <p className="text-xl font-medium">{describe(current.weather_code).label}</p>
        <p className="text-white/70">
          Sensación {degrees(current.apparent_temperature, unit)} · Máx. {degrees(daily.temperature_2m_max[0], unit)} · Mín.{" "}
          {degrees(daily.temperature_2m_min[0], unit)}
        </p>
      </div>
    </section>
  );
}

export function Details({ forecast }: { forecast: Forecast }) {
  const { current, daily } = forecast;
  const items = [
    ["Humedad", `${current.relative_humidity_2m}%`, ""],
    ["Viento", `${Math.round(current.wind_speed_10m)} km/h`, `Del ${compass(current.wind_direction_10m)}`],
    ["Índice UV máx.", `${Math.round(daily.uv_index_max[0])}`, uvLevel(daily.uv_index_max[0])],
    ["Lluvia hoy", `${daily.precipitation_probability_max[0]}%`, `${current.precipitation} mm ahora`],
    ["Presión", `${Math.round(current.pressure_msl)} hPa`, ""],
    ["Sol", clock(daily.sunrise[0]), `Atardecer ${clock(daily.sunset[0])}`],
  ];
  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2" aria-label="Detalles">
      {items.map(([label, value, note]) => (
        <div key={label} className="glass flex flex-col justify-center rounded-2xl p-4">
          <dt className="text-sm text-white/65">{label}</dt>
          <dd className="text-2xl font-semibold">{value}</dd>
          {note && <dd className="text-sm text-white/65">{note}</dd>}
        </div>
      ))}
    </dl>
  );
}

export function Hourly({ forecast, unit }: Props) {
  return (
    <section className="glass rounded-3xl p-5">
      <h2 className="mb-3 font-semibold">Próximas 24 horas</h2>
      <ol className="flex gap-2 overflow-x-auto pb-2" tabIndex={0} aria-label="Pronóstico por hora">
        {nextHours(forecast).map((hour, i) => (
          <li key={hour.time} className="flex min-w-16 flex-col items-center gap-1 rounded-2xl py-2 even:bg-white/5">
            <span className="text-sm text-white/70">{i === 0 ? "Ahora" : clock(hour.time)}</span>
            <SkyIcon code={hour.code} isDay={hour.isDay} className="size-10" />
            <span className="font-semibold">{degrees(hour.temperature, unit)}</span>
            <Rain percent={hour.rain} />
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Daily({ forecast, unit }: Props) {
  const { daily } = forecast;
  const low = Math.min(...daily.temperature_2m_min);
  const span = Math.max(...daily.temperature_2m_max) - low || 1;
  return (
    <section className="glass rounded-3xl p-5">
      <h2 className="mb-1 font-semibold">Próximos 7 días</h2>
      <ol className="divide-y divide-white/10">
        {daily.time.map((date, i) => (
          <li key={date} className="flex items-center gap-3 py-2">
            <span className="w-12 capitalize">{i === 0 ? "Hoy" : weekday(date)}</span>
            <SkyIcon code={daily.weather_code[i]} className="size-9 shrink-0" />
            <span className="w-11">
              <Rain percent={daily.precipitation_probability_max[i]} />
            </span>
            <span className="w-9 text-right text-white/65">{degrees(daily.temperature_2m_min[i], unit)}</span>
            {/* temperature range of the day within the week */}
            <span className="relative h-1.5 flex-1 rounded-full bg-white/15" aria-hidden>
              <span
                className="absolute h-full rounded-full bg-gradient-to-r from-sky-300 to-amber-300"
                style={{
                  left: `${((daily.temperature_2m_min[i] - low) / span) * 100}%`,
                  right: `${100 - ((daily.temperature_2m_max[i] - low) / span) * 100}%`,
                }}
              />
            </span>
            <span className="w-9 text-right font-semibold">{degrees(daily.temperature_2m_max[i], unit)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
