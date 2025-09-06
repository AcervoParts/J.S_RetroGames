import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "J.S RetroGames",
  description: "Hub premium de jogos retrô com EmulatorJS",
  manifest: "/app/manifest.json",
  icons: { icon: "/icon.png" }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-br">
      <body>{children}</body>
    </html>
  );
}
