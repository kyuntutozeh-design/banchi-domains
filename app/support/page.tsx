import Navbar from "../components/Navbar";
import SupportHero from "../components/SupportHero";
import SupportOptions from "../components/SupportOptions";
import SupportFAQ from "../components/SupportFAQ";
import Footer from "../components/Footer";

export default function SupportPage() {
  return (
    <>
      <Navbar />
      <SupportHero />
      <SupportOptions />
      <SupportFAQ />
      <Footer />
    </>
  );
}