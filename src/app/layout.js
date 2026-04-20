export const metadata = {
  title: 'Homebanking Next.js',
  description: 'Simulador de banco Full-Stack',
}

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        {children}
      </body>
    </html>
  )
}