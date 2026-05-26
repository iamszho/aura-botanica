import './globals.css';

export const metadata = {
  title: 'Aura Botanica - Jardineria Sustentable',
  description: 'Jardineria sustentable en Metepec y Toluca.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
