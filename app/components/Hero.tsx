import DomainSearch from "./DomainSearch";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Find Your Perfect Domain Name</h1>

        <p>
          Register domains, build professional websites, secure business
          email, and grow your business online with Banchi Domains.
        </p>

        <div className="hero-buttons">
          <DomainSearch />
        </div>
      </div>
    </section>
  );
}