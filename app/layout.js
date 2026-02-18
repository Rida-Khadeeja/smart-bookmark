import './globals.css'

export const metadata = {
  title: 'Smart Bookmark',
}

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  )
}
