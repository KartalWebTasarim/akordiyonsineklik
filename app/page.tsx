import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Products from '@/components/Products'
import BrandValue from '@/components/BrandValue'
import Process from '@/components/Process'
import Trust from '@/components/Trust'
import ServiceAreas from '@/components/ServiceAreas'
import Quality from '@/components/Quality'
import FAQ from '@/components/FAQ'
import FinalCTA from '@/components/FinalCTA'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main>
      <Header />
      <Hero />
      <Products />
      <BrandValue />
      <Process />
      <Trust />
      <ServiceAreas />
      <Quality />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}
