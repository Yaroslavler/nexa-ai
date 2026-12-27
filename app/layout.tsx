import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "NEXA AI — Your world of AI, in one place", description: "Chat, create images, explore video and audio AI tools in one workspace." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="ru"><body>{children}</body></html>; }