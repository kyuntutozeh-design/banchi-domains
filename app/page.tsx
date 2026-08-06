import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import FeatureCard from "./components/FeatureCard";
import Pricing from "./components/Pricing";
import HostingPlans from "./components/HostingPlans";
import WhyChoose from "./components/WhyChoose";
import Testimonial from "./components/Testimonial";
import FAQ from "./components/FAQ";
import Newsletter from "./components/Newsletter";
import ContactForm from "./components/ContactForm";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <FeatureCard />
      <Pricing />
      <HostingPlans />
      <WhyChoose />
      <Testimonial />
      <FAQ />
      <Newsletter />
      <ContactForm />
      <CTA />
      <Footer />
    </>
  );
}