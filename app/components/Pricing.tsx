export default function Pricing() {
  return (
    <section className="pricing">

      <h2>Popular Domain Extensions</h2>

      <p>
        Register your perfect domain today at competitive prices.
      </p>

      <div className="pricing-grid">

        <div className="price-card">
          <span className="domain-tag">Most Popular</span>

          <h3>.com</h3>

          <h1>₦12,500</h1>

          <ul>
            <li>✔ Global Recognition</li>
            <li>✔ Free DNS Management</li>
            <li>✔ Easy Renewal</li>
            <li>✔ WHOIS Privacy Available</li>
          </ul>

          <button>Register Now</button>
        </div>

        <div className="price-card featured">

          <span className="domain-tag best">
            Best Value
          </span>

          <h3>.ng</h3>

          <h1>₦7,500</h1>

          <ul>
            <li>✔ Nigerian Identity</li>
            <li>✔ Local SEO Advantage</li>
            <li>✔ Fast Registration</li>
            <li>✔ Free DNS Management</li>
          </ul>

          <button>Register Now</button>

        </div>

        <div className="price-card">

          <span className="domain-tag">
            Organization
          </span>

          <h3>.org</h3>

          <h1>₦11,500</h1>

          <ul>
            <li>✔ Trusted Worldwide</li>
            <li>✔ Great for NGOs</li>
            <li>✔ DNS Included</li>
            <li>✔ Easy Transfer</li>
          </ul>

          <button>Register Now</button>

        </div>

        <div className="price-card">

          <span className="domain-tag">
            Business
          </span>

          <h3>.net</h3>

          <h1>₦13,000</h1>

          <ul>
            <li>✔ Reliable Alternative</li>
            <li>✔ Business Ready</li>
            <li>✔ DNS Included</li>
            <li>✔ Fast Activation</li>
          </ul>

          <button>Register Now</button>

        </div>

      </div>

    </section>
  );
}