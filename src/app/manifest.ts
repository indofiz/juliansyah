import type { MetadataRoute } from "next";
import { contentFor } from "@/content/locale";
import { defaultLocale } from "@/lib/locales";
import { defaultPalette } from "@/lib/palettes";

/** /manifest.webmanifest: name, colours and icons (made by `npm run icons`). */
export default function manifest(): MetadataRoute.Manifest {
  const { site } = contentFor(defaultLocale);
  return {
    name: `${site.name} · ${site.title}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: defaultPalette.scene.canvas,
    theme_color: defaultPalette.scene.canvas,
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
