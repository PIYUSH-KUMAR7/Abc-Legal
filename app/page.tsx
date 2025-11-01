import Navbar from "@/components/navbar"
import Hero from "@/components/hero"
import About from "@/components/about"
import PracticeAreas from "@/components/practice-areas"
import WhyChooseUs from "@/components/why-choose-us"
import Team from "@/components/team"
import Insights from "@/components/insights"
import Contact from "@/components/contact"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <About />
      <PracticeAreas />
      <WhyChooseUs />
      <Team />
      <Insights />
      <Contact />
      <Footer />
    </main>
  )
}
