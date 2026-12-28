import localFont from "next/font/local";

// Fuentes alojadas en el repositorio (src/fonts, licencia SIL OFL): la compilación no
// depende de Google Fonts. Son los archivos variables del subconjunto latino que servía
// Google; next/font exige valores literales, por eso el rango Unicode se repite.
// Las fuentes provisionales ("… Fallback") están en globals.css: las medidas que calcula
// next/font/local son otras y provocarían saltos al cargar.

// Montserrat → titulares (variable --font-montserrat), pesos 400 a 900
export const montserrat = localFont({
  src: "../fonts/montserrat-latin-variable.woff2",
  weight: "400 900",
  style: "normal",
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Montserrat Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Roboto Condensed → cuerpo (variable --font-roboto-condensed), pesos 300, 400, 500 y 700.
// Un mismo archivo declarado peso a peso, no como rango "300 700": el 600 no se pedía a
// Google, así que font-semibold se pinta con el 700. Con un rango pasaría a verse más fino.
export const robotoCondensed = localFont({
  src: [
    { path: "../fonts/roboto-condensed-latin-variable.woff2", weight: "300", style: "normal" },
    { path: "../fonts/roboto-condensed-latin-variable.woff2", weight: "400", style: "normal" },
    { path: "../fonts/roboto-condensed-latin-variable.woff2", weight: "500", style: "normal" },
    { path: "../fonts/roboto-condensed-latin-variable.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-roboto-condensed",
  display: "swap",
  preload: true,
  adjustFontFallback: false,
  fallback: ["Roboto Condensed Fallback"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

// Clase combinada para aplicar en <html>
export const fontVariables = `${montserrat.variable} ${robotoCondensed.variable}`;
