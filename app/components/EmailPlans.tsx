"use client";

export default function EmailPlans() {
  return (
    <section className="pricing-section">

      <div className="section-title">
        <h2>Business Email Plans</h2>

        <p>
          Professional email hosting for individuals, startups and businesses.
        </p>
      </div>

      <div className="pricing-grid">

        <div className="pricing-card">
          <h3>Starter</h3>
          <h1>₦2,500</h1>
          <span>Per Month</span>

          <ul>
            <li>✔ 5 GB Storage</li>
            <li>✔ 5 Email Accounts</li>
            <li>✔ Spam Protection</li>
            <li>✔ Webmail Access</li>
          </ul>

          <button>Choose Plan</button>
        </div>

        <div className="pricing-card featured">

          <div className="popular-tag">
            MOST POPULAR
          </div>

          <h3>Business</h3>

          <h1>₦5,000</h1>

          <span>Per Month</span>

          <ul>
            <li>✔ 50 GB Storage</li>
            <li>✔ Unlimited Email Accounts</li>
            <li>✔ Mobile Sync</li>
            <li>✔ Outlook Support</li>
            <li>✔ Daily Backup</li>
          </ul>

          <button>Choose Plan</button>

        </div>

        <div className="pricing-card">

          <h3>Enterprise</h3>

          <h1>₦9,500</h1>

          <span>Per Month</span>

          <ul>
            <li>✔ 200 GB Storage</li>
            <li>✔ Unlimited Accounts</li>
            <li>✔ Premium Security</li>
            <li>✔ Dedicated Support</li>
          </ul>

          <button>Choose Plan</button>

        </div>

      </div>

    </section>
  );
}