import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Función para combinar clases de Tailwind CSS de manera eficiente
 * Combina clsx y tailwind-merge para resolver conflictos de clases
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Configuración del sitio web
 */
export const SITE_CONFIG = {
  name: "Capiibary",
  description: "Sitio web minimalista y moderno",
  url: "https://capiibary.com",
  author: "Leandro Britez",
  github: "https://github.com/leandrobritez",
} as const;
