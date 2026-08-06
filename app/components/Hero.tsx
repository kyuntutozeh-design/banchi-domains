import DomainSearch from "./DomainSearch";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <span className="hero-badge">
          🌍 Nigeria's Trusted Domain & Hosting Provider
        </span>

        <h1>
          Register Your Perfect Domain
          <br />
          Build Your Business Online
        </h1>

        <p>
          Everything you need to launch your online business—from domain
          registration and high-speed hosting to business email, SSL security,
          and professional website solutions—all in one place.
        </p>

        <DomainSearch />

        <div className="hero-buttons">
          <button className="primary-btn">
            Register Domain
          </button>

          <button className="secondary-btn">
            View Hosting Plans
          </button>
        </div>

        <div className="hero-rating">
          ⭐⭐⭐⭐⭐
          <span>
            Trusted by 5,000+ Nigerian businesses
          </span>
        </div>

      </div>
    </section>
  );
}