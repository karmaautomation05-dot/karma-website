import Hero from "@/components/Hero"
import TrustMarquee from "@/components/TrustMarquee"
import ServicesGrid from "@/components/ServicesGrid"
import FeaturedWork from "@/components/FeaturedWork"
import ProcessTimeline from "@/components/ProcessTimeline"

export default function Home() {
  return (
    <>
      <Hero />
      <TrustMarquee />
      <ServicesGrid />
      <FeaturedWork />
      <ProcessTimeline />
    </>
  )
}
