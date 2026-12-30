import Curtain from '@/components/Curtain'
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Marquee from '@/components/Marquee'
import Intro from '@/components/Intro'
import Brands from '@/components/Brands'
import Offer from '@/components/Offer'
import Lookbook from '@/components/Lookbook'
import Visit from '@/components/Visit'
import InstagramCta from '@/components/InstagramCta'
import Footer from '@/components/Footer'
import WhatsAppFab from '@/components/WhatsAppFab'

export default function Page() {
  return (
    <main className="relative bg-ink text-bone">
      <Curtain />
      <Navbar />
      <Hero />
      <Marquee />
      <Intro />
      <Brands />
      <Offer />
      <Lookbook />
      <Visit />
      <InstagramCta />
      <Footer />
      <WhatsAppFab />
    </main>
  )
}