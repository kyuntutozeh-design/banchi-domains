"use client";

export default function DomainHero() {
  return (
    <section className="domain-hero">

      <div className="domain-hero-content">

        <span className="domain-badge">
          🌍 Trusted Domain Registration in Nigeria
        </span>

        <h1>
          Find Your Perfect
          <br />
          Domain Name
        </h1>

        <p>
          Register your ideal domain name in seconds. Secure your online identity
          with Banchi Domains and choose from hundreds of domain extensions at
          competitive prices.
        </p>

        <div className="domain-search">

          <input
            type="text"
            placeholder="Search your domain name..."
          />

          <button>
            Search
          </button>

        </div>

        <div className="popular-domain-list">

          <span>.com</span>

          <span>.ng</span>

          <span>.com.ng</span>

          <span>.org</span>

          <span>.net</span>

          <span>.africa</span>

        </div>

      </div>

    </section>
  );
}