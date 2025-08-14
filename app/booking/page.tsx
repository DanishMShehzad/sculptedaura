import Navigation from "@/components/navigation"
import Footer from "@/components/footer"
import BookingHero from "@/components/booking-hero"
import BookingSection from "@/components/booking-section"

export default function BookingPage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <BookingHero />
      <BookingSection />
      <Footer />
    </main>
  )
}
