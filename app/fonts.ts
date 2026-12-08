import { Lora } from "next/font/google";
import localFont from "next/font/local";

export const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
});

export const cabinet = localFont({
  variable: "--font-cabinet",
  src: "../public/brand/fonts/cabinet-grotesk/Fonts/WEB/fonts/CabinetGrotesk-Variable.woff2",
  weight: "100 800",
});
