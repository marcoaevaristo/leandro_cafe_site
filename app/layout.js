import "./globals.css";

export const metadata = {
  title: "Leandro Café | Café artesanal do Sul de Minas",
  description:
    "O prazer de um bom café começa na origem. Café 100% arábica, torrado e moído, com o cuidado da produção artesanal do Sul de Minas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Poppins:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
