// Data from Open-Meteo (no API key). Times are local to the searched place, without offset.

export type Place = { name: string; region: string; latitude: number; longitude: number };

export type Forecast = {
  current: {
    time: string;
    temperature_2m: number;
    apparent_temperature: number;
    relative_humidity_2m: number;
    is_day: number;
    precipitation: number;
    weather_code: number;
    pressure_msl: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  hourly: {
    time: string[];
    temperature_2m: number[];
    weather_code: number[];
    precipitation_probability: number[];
    is_day: number[];
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    sunrise: string[];
    sunset: string[];
    uv_index_max: number[];
    precipitation_probability_max: number[];
  };
};

export type Sky = "clear" | "partly" | "cloudy" | "fog" | "drizzle" | "rain" | "snow" | "storm";

// WMO weather codes: https://open-meteo.com/en/docs
export function describe(code: number): { sky: Sky; label: string } {
  if (code === 0) return { sky: "clear", label: "Despejado" };
  if (code <= 2) return { sky: "partly", label: "Parcialmente nublado" };
  if (code === 3) return { sky: "cloudy", label: "Nublado" };
  if (code <= 48) return { sky: "fog", label: "Niebla" };
  if (code <= 57) return { sky: "drizzle", label: "Llovizna" };
  if (code <= 67) return { sky: "rain", label: "Lluvia" };
  if (code <= 77) return { sky: "snow", label: "Nieve" };
  if (code <= 82) return { sky: "rain", label: "Chubascos" };
  if (code <= 86) return { sky: "snow", label: "Nevadas" };
  return { sky: "storm", label: "Tormenta" };
}

/** The next `count` hours, starting with the current one. */
export function nextHours({ current, hourly }: Forecast, count = 24) {
  const hour = current.time.slice(0, 13);
  const start = Math.max(0, hourly.time.findIndex((t) => t.startsWith(hour)));
  return hourly.time.slice(start, start + count).map((time, i) => ({
    time,
    temperature: hourly.temperature_2m[start + i],
    code: hourly.weather_code[start + i],
    rain: hourly.precipitation_probability[start + i],
    isDay: hourly.is_day[start + i] === 1,
  }));
}

export type Unit = "C" | "F";

export const degrees = (celsius: number, unit: Unit) =>
  `${Math.round(unit === "C" ? celsius : (celsius * 9) / 5 + 32)}°`;

export const uvLevel = (uv: number) =>
  uv < 3 ? "Bajo" : uv < 6 ? "Moderado" : uv < 8 ? "Alto" : uv < 11 ? "Muy alto" : "Extremo";

export const compass = (deg: number) =>
  ["N", "NE", "E", "SE", "S", "SO", "O", "NO"][Math.round(deg / 45) % 8];

export const clock = (iso: string) => iso.slice(11, 16);

export const weekday = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("es-MX", { weekday: "short", timeZone: "UTC" });

async function getJson(url: string, signal?: AbortSignal) {
  const res = await fetch(url, { signal });
  if (!res.ok) throw new Error(`${res.status} ${url}`);
  return res.json();
}

export function getForecast({ latitude, longitude }: Place, signal?: AbortSignal): Promise<Forecast> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current:
      "temperature_2m,apparent_temperature,relative_humidity_2m,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m",
    hourly: "temperature_2m,weather_code,precipitation_probability,is_day",
    daily:
      "weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "7",
  });
  return getJson(`https://api.open-meteo.com/v1/forecast?${params}`, signal);
}

export async function searchPlaces(name: string, signal?: AbortSignal): Promise<Place[]> {
  const params = new URLSearchParams({ name, count: "5", language: "es" });
  const data = await getJson(`https://geocoding-api.open-meteo.com/v1/search?${params}`, signal);
  return (data.results ?? []).map(
    (r: { name: string; admin1?: string; country?: string; latitude: number; longitude: number }) => ({
      name: r.name,
      region: [r.admin1, r.country].filter(Boolean).join(", "),
      latitude: r.latitude,
      longitude: r.longitude,
    })
  );
}

/** Name for the visitor's own coordinates. Falls back to a generic label. */
export async function placeAt(latitude: number, longitude: number): Promise<Place> {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    localityLanguage: "es",
  });
  const data = await getJson(
    `https://api.bigdatacloud.net/data/reverse-geocode-client?${params}`
  ).catch(() => ({}));
  return {
    name: data.city || data.locality || "Tu ubicación",
    region: [data.principalSubdivision, data.countryName].filter(Boolean).join(", "),
    latitude,
    longitude,
  };
}
