import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Concept from "@/components/Concept";
import OurStory from "@/components/OurStory";
import ReservationWidget from "@/components/ReservationWidget";
import Location from "@/components/Location";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Concept />
        <OurStory />
        <ReservationWidget />
        <Location />
      </main>
      <Footer />
    </>
  );
}
