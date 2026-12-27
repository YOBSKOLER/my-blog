import type { Metadata } from "next";
import "./globals.css";
import Chrome from "../components/Chrome";

export const metadata: Metadata = {
  title: "Le Carnet — Le bon pro, recommandé par quelqu’un",
  description:
    "Trouvez à Douala un professionnel recommandé dans votre quartier. Le Carnet rend visibles les bonnes adresses et les personnes qui les recommandent.",
  icons: {
    icon: "/le-carnet-monogram-compact.svg",
    apple: "/exports/le-carnet-monogram-1024.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Chrome>{children}</Chrome>
      </body>
    </html>
  );
}
