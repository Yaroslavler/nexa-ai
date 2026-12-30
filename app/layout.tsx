import type { Metadata } from "next";
import "./globals.css";
import "./motion-home.css";
import "./stallcruz-clean.css";

export const metadata: Metadata = {
  title: "STALLCRUZ — Идеи, сценарии и посты в одном месте",
  description: "Создавайте идеи, сценарии и публикации с помощью ИИ в одном удобном пространстве.",
  applicationName: "STALLCRUZ",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
