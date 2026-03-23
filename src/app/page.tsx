import Navbar       from './_landing/navbar'
import Hero         from './_landing/hero'
import StatsBar     from './_landing/stats-bar'
import Audiences    from './_landing/audiences'
import HowItWorks   from './_landing/how-it-works'
import FeaturesDeep from './_landing/features-deep'
import Specialties  from './_landing/specialties'
import Testimonials from './_landing/testimonials'
import PlansCta     from './_landing/plans-cta'
import Faq          from './_landing/faq'
import FinalCta     from './_landing/final-cta'
import Footer       from './_landing/footer'
import WhatsappFloat from './_landing/whatsapp-float'

export const metadata = {
  title: 'Infinity Saúde — Gestão em saúde · Cuidado inteligente',
  description: 'Prontuário eletrônico, agenda, financeiro, convênios e portal do paciente em um só sistema. Para clínicas de todas as especialidades.',
  openGraph: {
    title: 'Infinity Saúde',
    description: 'A plataforma completa para gestão de clínicas de saúde.',
    type: 'website',
  },
}

export default function LandingPage() {
  return (
    <main className="overflow-x-hidden bg-white scroll-smooth selection:bg-im-teal selection:text-white">
      <Navbar />
      <Hero />
      <StatsBar />
      <Audiences />
      <HowItWorks />
      <FeaturesDeep />
      <Specialties />
      <Testimonials />
      <PlansCta />
      <Faq />
      <FinalCta />
      <Footer />
      <WhatsappFloat />
    </main>
  )
}
