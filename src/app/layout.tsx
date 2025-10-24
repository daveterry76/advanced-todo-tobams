import { ReactNode } from "react";
import "./globals.css";
import { Exo_2 } from "next/font/google";

const exo2 = Exo_2({
  subsets: ["latin"],
  display: "swap", // Or 'block' for blocking render until loaded
  variable: "--font-exo2", // Optional: For CSS custom properties
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"], // Full range
  style: ["normal", "italic"],
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
