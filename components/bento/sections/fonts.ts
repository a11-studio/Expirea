import { Newsreader } from "next/font/google";

// Serif for display type only (headlines and section titles); the body and
// the app's own UI keep SF.
export const serif = Newsreader({
  subsets: ["latin", "latin-ext"],
  display: "swap",
  variable: "--font-serif",
});
