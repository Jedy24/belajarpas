import type { Metadata } from "next";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";
export const metadata: Metadata = {
  title: "BelajarPas — Kenali cara belajarmu",
  description:
    "Kuis singkat untuk menemukan cara belajar yang terasa paling pas buatmu.",
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body>
        <div className="theme-control">
          <ThemeToggle />
        </div>
        {children}
      </body>
    </html>
  );
}
