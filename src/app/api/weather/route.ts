// Server-side proxy: the OpenWeather key never reaches the browser.
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const lat = Number(params.get("lat") ?? NaN);
  const lon = Number(params.get("lon") ?? NaN);
  if (!(Math.abs(lat) <= 90 && Math.abs(lon) <= 180)) {
    return Response.json({ error: "Invalid coordinates" }, { status: 400 });
  }

  const key = process.env.OPENWEATHER_API_KEY;
  if (!key) {
    return Response.json({ error: "OPENWEATHER_API_KEY is not set" }, { status: 500 });
  }

  const get = async (path: string) => {
    const res = await fetch(
      `https://api.openweathermap.org/${path}&lat=${lat}&lon=${lon}&appid=${key}`,
      { next: { revalidate: 600 } }
    );
    if (!res.ok) throw new Error(`OpenWeather responded ${res.status}`);
    return res.json();
  };

  try {
    const [geo, weather, forecast] = await Promise.all([
      get("geo/1.0/reverse?limit=1"),
      get("data/2.5/weather?units=metric&lang=es"),
      get("data/2.5/forecast?units=metric&lang=es"),
    ]);
    return Response.json({ geo, weather, forecast });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "Weather service unavailable" }, { status: 502 });
  }
}
