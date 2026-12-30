import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "STALLCRUZ — AI-платформа для создателей контента",
  description: "Создавай идеи, сценарии коротких видео, посты и контент-планы в одном AI-пространстве. Для блогеров, SMM-специалистов и креаторов.",
  applicationName: "STALLCRUZ",
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="ru"><body>{children}</body></html>;
}
