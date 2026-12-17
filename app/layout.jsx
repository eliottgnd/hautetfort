import Animations from "./components/Animations";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://hautetfort.vercel.app"),
  title: {
    default: "Haut et Fort | Association d'éloquence au Pays Basque",
    template: "%s | Haut et Fort",
  },
  description:
    "Haut et Fort, association d'éloquence et de théâtre au Pays Basque : ateliers, concours, formations en entreprise et accompagnement individuel à Biarritz.",
  openGraph: { type: "website", locale: "fr_FR", siteName: "Haut et Fort" },
};

export const viewport = { themeColor: "#f7f5f2" };

// Posé avant le premier rendu : la page sait qu'elle est pilotée par
// JavaScript, et seulement alors les blocs attendent leur apparition.
// Sans JS, tout reste visible.
const amorce = `document.documentElement.classList.add("js")`;

export default function RootLayout({ children }) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: amorce }} />
      </head>
      <body>
        <Animations />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
