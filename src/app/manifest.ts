import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Aqua",
    short_name: "Aqua",
    description: "El clima de tu ciudad",
    start_url: "/",
    display: "standalone",
    background_color: "#0f172a",
    theme_color: "#0c4a6e",
    icons: [192, 512].map((size) => ({ src: `/icon-${size}.png`, sizes: `${size}x${size}`, type: "image/png" })),
  };
}
