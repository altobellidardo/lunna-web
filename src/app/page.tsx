import { Hero } from '@/components/home/hero'
import { Features } from '@/components/home/features'
import { Benefits } from '@/components/home/benefits'
import { HowItWorks } from '@/components/home/howItWorks'
import { Cta } from '@/components/home/cta'
import { Footer } from '@/components/home/footer'

export default function Home () {
  return (
    <main className='min-h-screen'>
      <Hero />
      <Features />
      <Benefits />
      <HowItWorks />
      <Cta />
      <Footer />
    </main>
  )
}
