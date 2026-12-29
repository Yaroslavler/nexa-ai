import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STALLCRUZ — AI creative workspace",
  description: "Единое творческое пространство для работы с AI: изображения, видео, текст и аудио.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
