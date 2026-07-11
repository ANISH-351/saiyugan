import Navbar from '@/components/Navbar'
import HeroSection from '@/components/HeroSection'
import BoardsSection from '@/components/BoardsSection'
import ProgramsSection from '@/components/ProgramsSection'
import TeachingMethodSection from '@/components/TeachingMethodSection'
import WhyChooseSection from '@/components/WhyChooseSection'
import StatsSection from '@/components/StatsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import LearningModesSection from '@/components/LearningModesSection'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="w-full bg-white">
      <Navbar />
      <HeroSection />
      <BoardsSection />
      <ProgramsSection />
      <TeachingMethodSection />
      <WhyChooseSection />
      <StatsSection />
      <TestimonialsSection />
      <LearningModesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
