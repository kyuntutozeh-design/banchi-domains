"use client";

export default function SSLPlans() {
  return (
    <section className="pricing-section">

      <div className="section-title">
        <h2>Choose Your SSL Certificate</h2>

        <p>
          Secure your website with affordable SSL certificates trusted by browsers worldwide.
        </p>
      </div>

      <div className="pricing-grid">

        <div className="pricing-card">
          <h3>Positive SSL</h3>
          <h1>₦9,500</h1>
          <span>Per Year</span>

          <ul>
            <li>✔ Domain Validation</li>
            <li>✔ 256-bit Encryption</li>
            <li>✔ Browser Trust</li>
            <li>✔ Free Installation Support</li>
          </ul>

          <button>Order Now</button>
        </div>

        <div className="pricing-card featured">
          <div className="popular-tag">MOST POPULAR</div>

          <h3>Business SSL</h3>
          <h1>₦29,500</h1>
          <span>Per Year</span>

          <ul>
            <li>✔ Organization Validation</li>
            <li>✔ Company Verification</li>
            <li>✔ Site Seal</li>
            <li>✔ Priority Support</li>
          </ul>

          <button>Order Now</button>
        </div>

        <div className="pricing-card">
          <h3>EV SSL</h3>
          <h1>₦95,000</h1>
          <span>Per Year</span>

          <ul>
            <li>✔ Extended Validation</li>
            <li>✔ Highest Trust Level</li>
            <li>✔ Premium Warranty</li>
            <li>✔ Dedicated Support</li>
          </ul>

          <button>Order Now</button>
        </div>

      </div>

    </section>
  );
}