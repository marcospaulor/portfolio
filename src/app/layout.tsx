import type { Metadata } from 'next'
import '@fontsource-variable/dm-sans'
import './globals.css'

export const metadata: Metadata = {
  title: 'Marcos Paulo Rodrigues | Engenheiro de Software',
  description:
    'Projetos de Marcos Paulo Rodrigues em desenvolvimento web, aplicativos móveis e APIs. Conheça o UFCAT Serviços e minha trajetória em Ciência da Computação.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pt-BR" className="dark">
      <body>{children}</body>
    </html>
  )
}
