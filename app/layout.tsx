import './globals.css'
export const metadata = { title: 'ANOMA DEX Demo', description: 'Swap | Bridge | Trade - Intent Demo' }
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-gray-50">{children}</body></html>)
}