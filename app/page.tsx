import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import Pricing from "./components/Pricing";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeatureCard />
      <Pricing />
    </>
  );
}