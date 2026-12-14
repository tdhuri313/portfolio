import { Caveat, DM_Sans, Fraunces, IBM_Plex_Mono } from "next/font/google";

// Variable Fraunces so the SOFT and opsz axes are available; weight is set in tokens.css.
export const fraunces = Fraunces({
  subsets: ["latin"],
  axes: ["SOFT", "opsz"],
  variable: "--font-fraunces",
  display: "swap",
});

export const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex-mono",
  display: "swap",
});

// Annotations only.
export const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

export const fontVariables = [fraunces, dmSans, plexMono, caveat]
  .map((font) => font.variable)
  .join(" ");
