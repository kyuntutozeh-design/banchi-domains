"use client";

const domains = [
  {
    extension: ".com",
    register: "₦18,500",
    renew: "₦18,500",
    transfer: "₦17,500",
    popular: true,
  },
  {
    extension: ".ng",
    register: "₦12,500",
    renew: "₦12,500",
    transfer: "₦11,500",
  },
  {
    extension: ".com.ng",
    register: "₦8,500",
    renew: "₦8,500",
    transfer: "₦8,000",
  },
  {
    extension: ".org",
    register: "₦19,000",
    renew: "₦19,000",
    transfer: "₦18,000",
  },
  {
    extension: ".net",
    register: "₦21,000",
    renew: "₦21,000",
    transfer: "₦20,000",
  },
  {
    extension: ".africa",
    register: "₦15,000",
    renew: "₦15,000",
    transfer: "₦14,000",
  },
];

export default function DomainPricing() {
  return (
    <section className="domain-pricing">

      <div className="section-title">
        <h2>Domain Registration Pricing</h2>

        <p>
          Affordable pricing with no hidden charges.
        </p>
      </div>

      <div className="domain-price-grid">

        {domains.map((domain, index) => (

          <div
            key={index}
            className={`domain-card ${domain.popular ? "popular-domain" : ""}`}
          >

            {domain.popular && (
              <span className="popular-badge">
                Most Popular
              </span>
            )}

            <h3>{domain.extension}</h3>

            <div className="price-list">

              <p>
                Register
                <strong>{domain.register}</strong>
              </p>

              <p>
                Renew
                <strong>{domain.renew}</strong>
              </p>

              <p>
                Transfer
                <strong>{domain.transfer}</strong>
              </p>

            </div>

            <button>
              Register Now
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}