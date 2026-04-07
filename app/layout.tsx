import type { Metadata } from "next";
import "./globals.css";
import Menu from "./components/Menu";

export const metadata: Metadata = {
  title: "Meu Site",
  description: "Meu primeiro site",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-br">
      <body>
        <Menu />
        {children}
      </body>
    </html>
  );
}