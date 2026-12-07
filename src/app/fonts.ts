import { IBM_Plex_Sans_Arabic, Inter, Space_Grotesk } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
// Not preloaded so English visitors don't download it up front.
const arabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-arabic",
  preload: false,
});

export const fontVariables = `${inter.variable} ${space.variable} ${arabic.variable}`;
