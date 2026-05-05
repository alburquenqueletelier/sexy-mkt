import "./globals.css";

export const metadata = {
  title: "SEXY / MKT fest — 05 de Noviembre, Santiago",
  description:
    "La celebración del mundo del Marketing. Experiencia, Aprendizaje, Conversaciones y Relajo. Sector oriente, Santiago. 18:00 hrs.",
  openGraph: {
    title: "SEXY / MKT fest",
    description: "La celebración del día internacional del Marketing.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="h-full">
      <body className="min-h-full">{children}</body>
    </html>
  );
}
