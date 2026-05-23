/**
 * ─────────────────────────────────────────────────────────────
 *  IMÁGENES DEL EPK — Cesar Channel
 * ─────────────────────────────────────────────────────────────
 *
 *  Para cambiar una foto:
 *  1. Sube tu imagen a la carpeta  /public/images/
 *     (puedes arrastrarla directo desde GitHub: botón "Add file → Upload files")
 *  2. Reemplaza el nombre del archivo abajo. Eso es todo.
 *
 *  Recomendado: JPG, ~1600px de ancho, orientación vertical para retratos
 *  y horizontal para cabina/ambiente. Nombres sin espacios ni acentos.
 * ─────────────────────────────────────────────────────────────
 */

export const IMAGES = {
  /** Foto principal del hero (fondo grande, vertical) */
  hero: "/images/cesar-01.jpg",

  /** Retrato editorial dentro de la ficha biográfica */
  portrait: "/images/cesar-03.jpg",

  /** Galería — añade o quita entradas libremente */
  gallery: [
    { src: "/images/cesar-01.jpg", alt: "Performance en vivo",  cap: "Performance · CDMX",       cls: "tall" as const },
    { src: "/images/cesar-02.jpg", alt: "Cabina / controles",   cap: "Cabina · Pioneer DDJ",     cls: "wide" as const },
    { src: "/images/cesar-03.jpg", alt: "Retrato editorial",    cap: "Retrato oficial · 2026",   cls: ""     as const },
    { src: "/images/cesar-01.jpg", alt: "Atmósfera",            cap: "Atmósfera · Roma Norte",   cls: "tall" as const },
    { src: "/images/cesar-02.jpg", alt: "Detalle técnico",      cap: "Detalle técnico",          cls: "wide" as const },
  ],
};
