import '../styles/globals.css'

export const metadata = {
  title: 'Quest Forge - RPG Task Manager',
  description: 'Transform your tasks into an infinite RPG adventure',
}

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          {children}
        </div>
      </body>
    </html>
  )
}
