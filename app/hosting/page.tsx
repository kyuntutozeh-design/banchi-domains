import Navbar from "../components/Navbar";
import HostingHero from "../components/HostingHero";
import HostingPlans from "../components/HostingPlans";
import Footer from "../components/Footer";

export default function HostingPage() {
  return (
    <>
      <Navbar />
      <HostingHero />
      <HostingPlans />
      <Footer />
    </>
  );
}