# Aqua

A minimal weather app that shows the current conditions and a 4-day forecast for your location.

**[Live demo](https://aqua-wine.vercel.app)**

![Aqua showing the current weather and a 4-day forecast](docs/screenshot.png)

## Features

- Detects your location through the browser.
- Current temperature, minimum, maximum and humidity.
- 4-day forecast.
- Responsive layout for desktop and mobile.

The interface is in Spanish. Your browser will ask for permission to use your location.

## Built with

Next.js, React, TypeScript, Tailwind CSS and the [OpenWeather API](https://openweathermap.org/api).

## Run locally

```
git clone https://github.com/magthx/Aqua.git
cd Aqua
npm install
echo "OPENWEATHER_API_KEY=your_key" > .env.local
npm run dev
```

Then open `http://localhost:3000`. You need a free [OpenWeather API key](https://home.openweathermap.org/api_keys); it stays on the server.
