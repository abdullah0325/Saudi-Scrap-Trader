import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      {/* add top padding equal to header height (h-20) to avoid content being hidden */}
      <main className="flex-1 w-full overflow-x-hidden pt-20">{children}</main>
      <Footer />
    </div>
  )
}
