import Navbar from "../components/Navbar";
import DomainHero from "../components/DomainHero";
import DomainPricing from "../components/DomainPricing";
import DomainTransfer from "../components/DomainTransfer";
import DomainWhyChoose from "../components/DomainWhyChoose";
import DomainBenefit from "../components/DomainBenefit";
import DomainFAQ from "../components/DomainFAQ";
import DomainCTA from "../components/DomainCTA";
import Footer from "../components/Footer";

export default function DomainsPage() {
  return (
    <>
      <Navbar />
      <DomainHero />
      <DomainPricing />
      <DomainTransfer />
      <DomainWhyChoose />
      <DomainBenefit />
      <DomainFAQ />
      <DomainCTA />
      <Footer />
    </>
  );
}