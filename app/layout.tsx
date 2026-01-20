import "./globals.css"

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-neutral-50 text-neutral-900">
        <div className="min-h-screen">
          {/* Top Navigation */}
          <header className="border-b bg-white">
            <div className="mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
              <div className="text-sm font-semibold tracking-wide">
                PMIE
              </div>
              <nav className="flex gap-6 text-sm text-neutral-600">
                <a href="/about" className="hover:text-neutral-900">
                  About
                </a>
                <span className="opacity-40">Explorer</span>
                <span className="opacity-40">Insights</span>
              </nav>
            </div>
          </header>

          {/* Page Content */}
          <main className="mx-auto max-w-3xl px-6 py-12">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}
