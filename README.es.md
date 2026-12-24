# Aqua

[English](README.md) | Español | [简体中文](README.zh-CN.md)

[![ci](https://github.com/magthx/Aqua/actions/workflows/ci.yml/badge.svg)](https://github.com/magthx/Aqua/actions/workflows/ci.yml)

Aplicación del clima con las condiciones actuales, pronóstico por hora y a 7 días para cualquier ciudad.

**[Ver demo](https://aqua-wine.vercel.app)**

![Aqua mostrando el clima actual, los detalles y el pronóstico](docs/screenshot.png)

## Características

- Búsqueda de ciudades y opción de usar tu ubicación.
- Clima actual: sensación térmica, humedad, viento, índice UV, lluvia, presión, amanecer y atardecer.
- Próximas 24 horas y próximos 7 días.
- Celsius o Fahrenheit, y recuerda la última ciudad.
- Fondo que cambia según el clima y la hora del día.
- Adaptable a móvil, navegable con teclado e instalable.

## Tecnologías

Next.js, React, TypeScript y Tailwind CSS. Clima y búsqueda de ciudades de [Open-Meteo](https://open-meteo.com/) (CC BY 4.0, gratis para uso no comercial); nombres de ubicación de [BigDataCloud](https://www.bigdatacloud.com/). No necesita claves de API.

## Ejecutarlo

Necesita Node.js 22.18 o más reciente.

```
git clone https://github.com/magthx/Aqua.git
cd Aqua
npm install
npm run dev
```

Después abre `http://localhost:3000`. Las comprobaciones se ejecutan con `npm test` y `npm run lint`.

## Licencia

[MIT](LICENSE)
