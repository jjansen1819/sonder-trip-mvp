import "@/styles/globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-b from-gray-50 to-white text-gray-900">
        <div className="max-w-6xl mx-auto px-6 py-8">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-black text-white grid place-items-center">ST</div>
              <div>
                <h1 className="text-2xl font-bold">Sonder Trip</h1>
                <p className="text-xs text-gray-500">Intentional small‑group travel</p>
              </div>
            </div>
          </header>
          {children}
          <footer className="text-xs text-gray-500 mt-10">© {new Date().getFullYear()} Sonder Trip • MVP demo</footer>
        </div>
      </body>
    </html>
  );
}
