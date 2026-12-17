import bump from "./styles/bump.css?inline";
import clip from "./styles/clip.css?inline";
import festival from "./styles/festival.css?inline";
import green from "./styles/green.css?inline";
import indigo from "./styles/indigo.css?inline";

export const palettes = { indigo, bump, clip, festival, green } as const;

export type Palette = keyof typeof palettes;

export function isPalette(value: string | null): value is Palette {
  return value !== null && value in palettes;
}

const PALETTE_KEY = "loom.palette";
const THEME_KEY = "loom.theme";

// ?palette= and ?theme= take precedence over the stored choice, so a headless capture can ask for
// any combination.
export function storedPalette(): Palette {
  const requested = new URLSearchParams(location.search).get("palette");
  if (isPalette(requested)) return requested;
  try {
    const value = localStorage.getItem(PALETTE_KEY);
    if (isPalette(value)) return value;
  } catch {
    // Storage can be blocked; the default palette still renders.
  }
  return "indigo";
}

// One <style> element holds the active palette's whole stylesheet. Swapping its text is the
// switch; ?inline imports hand over the compiled CSS as a string in dev and in the build alike.
export function applyPalette(palette: Palette) {
  let el = document.getElementById("palette") as HTMLStyleElement | null;
  if (!el) {
    el = document.createElement("style");
    el.id = "palette";
    document.head.appendChild(el);
  }
  el.textContent = palettes[palette];
  try {
    localStorage.setItem(PALETTE_KEY, palette);
  } catch {
    // Not remembered across reloads, which is all that is lost.
  }
}

export function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  try {
    localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
  } catch {
    // As above.
  }
}
