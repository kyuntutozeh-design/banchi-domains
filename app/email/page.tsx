import Navbar from "../components/Navbar";
import EmailHero from "../components/EmailHero";
import EmailPlans from "../components/EmailPlans";
import Footer from "../components/Footer";

export default function EmailPage() {
  return (
    <>
      <Navbar />
      <EmailHero />
      <EmailPlans />
      <Footer />
    </>
  );
}