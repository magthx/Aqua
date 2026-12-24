# Aqua

English | [Español](README.es.md) | [简体中文](README.zh-CN.md)

[![ci](https://github.com/magthx/Aqua/actions/workflows/ci.yml/badge.svg)](https://github.com/magthx/Aqua/actions/workflows/ci.yml)

A weather app with current conditions, an hourly view and a 7-day forecast for any city.

**[Live demo](https://aqua-wine.vercel.app)**

![Aqua showing the current weather, details and forecast](docs/screenshot.png)

## Features

- City search and "use my location".
- Current conditions: feels like, humidity, wind, UV index, rain, pressure, sunrise and sunset.
- Next 24 hours and next 7 days.
- Celsius or Fahrenheit, and it remembers your last city.
- Background that follows the weather and the time of day.
- Responsive, keyboard friendly, installable.

The interface is in Spanish.

## Built with

Next.js, React, TypeScript and Tailwind CSS. Weather and city search by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0, free for non-commercial use), location names by [BigDataCloud](https://www.bigdatacloud.com/). No API keys needed.

## Run locally

Needs Node.js 22.18 or newer.

```
git clone https://github.com/magthx/Aqua.git
cd Aqua
npm install
npm run dev
```

Then open `http://localhost:3000`. Run the checks with `npm test` and `npm run lint`.

## License

[MIT](LICENSE)
