import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Psychometric from "@/components/Psychometric";

import Parents from "@/components/Parents";
import Contact from "@/components/Contact";
import AboutCompany from "@/components/AboutCompany";
import Testimonials from "@/components/Testimonials"
import AssessmentOptions from "@/components/AssessmentOptions";

import WhatsAppButton from "@/components/WhatsAppButton";
import FAQ from "@/components/FAQ";
import Booking from "@/components/Booking";
import Process from "@/components/Process";
import WhyAssessment from "@/components/WhyAssessment";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutCompany />
      <Features />
      <Services />
      <Psychometric />
      
      <Parents />
      <Contact />
      <Testimonials />
<AssessmentOptions />
<Process />
<WhyAssessment />
     
      <WhatsAppButton />
      <FAQ />
      <Booking />
      <Footer />
                </>
  );
}