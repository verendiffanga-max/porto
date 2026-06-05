import { Unbounded, Karla } from 'next/font/google'
import './globals.css'

const unbounded = Unbounded({
  subsets: ['latin'],
  variable: '--font-unbounded',
  weight: ['300','400','600','700','900'],
  display: 'swap',
})

const karla = Karla({
  subsets: ['latin'],
  variable: '--font-karla',
  weight: ['300','400','500','600','700'],
  display: 'swap',
})

export const metadata = {
  title: 'Ahmad Rizki — Portfolio',
  description: 'Membangun pengalaman digital yang berarti dengan kode dan kreativitas.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${unbounded.variable} ${karla.variable} font-body bg-dark text-light antialiased`}>
        {children}
      </body>
    </html>
  )
}
