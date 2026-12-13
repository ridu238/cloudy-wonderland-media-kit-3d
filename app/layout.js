import "./globals.css";

export const metadata = {
  title: "Cloudy Wonderland — Pixel Playground (Fotografi Digital T4)",
  description:
    "Media Kit 3D interaktif Fotografi Digital Tingkatan 4 merentasi sembilan dunia Cloudy Wonderland.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ms">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
