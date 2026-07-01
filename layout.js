export const metadata = {
  title: "IDENTI — Descubra quem você nasceu para ser",
  description: "Seu arquétipo profissional revelado com precisão.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}