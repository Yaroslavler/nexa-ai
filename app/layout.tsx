import type { Metadata } from "next";
import "./globals.css";
import "./motion-home.css";

export const metadata: Metadata = {
  title: "STALLCRUZ — Creative engine for content creators",
  description: "Пространство для идей, сценариев и контента. Превращай замыслы в публикации с STALLCRUZ.",
  applicationName: "STALLCRUZ",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
