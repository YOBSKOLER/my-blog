import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Le Carnet — Le bon pro, recommandé par quelqu’un",
  description:
    "Trouvez à Douala un professionnel recommandé dans votre quartier. Le Carnet rend visibles les bonnes adresses et les personnes qui les recommandent.",
  icons: {
    icon: "/logo-carnet-seal.svg",
    apple: "/exports/le-carnet-monogram-1024.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

