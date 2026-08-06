"use client";

export default function SharedHostingPlans() {
  return (
    <section className="shared-hosting">

      <div className="section-title">
        <h2>Shared Hosting Plans</h2>
        <p>
          Affordable, secure and reliable hosting for personal websites,
          blogs, startups and growing businesses.
        </p>
      </div>

      <div className="hosting-grid">

        <div className="hosting-card">

          <h3>Starter</h3>

          <h1>₦3,500</h1>

          <span>Per Month</span>

          <ul>
            <li>✔ 10 GB SSD Storage</li>
            <li>✔ Free SSL Certificate</li>
            <li>✔ 5 Email Accounts</li>
            <li>✔ Weekly Backup</li>
            <li>✔ 24/7 Support</li>
          </ul>

          <button>Choose Plan</button>

        </div>

        <div className="hosting-card featured">

          <div className="best-plan">
            MOST POPULAR
          </div>

          <h3>Business</h3>

          <h1>₦7,500</h1>

          <span>Per Month</span>

          <ul>
            <li>✔ 50 GB SSD Storage</li>
            <li>✔ Unlimited Email</li>
            <li>✔ Free SSL Certificate</li>
            <li>✔ Daily Backup</li>
            <li>✔ Free Domain (1 Year)</li>
            <li>✔ Priority Support</li>
          </ul>

          <button>Choose Plan</button>

        </div>

        <div className="hosting-card">

          <h3>Enterprise</h3>

          <h1>₦15,000</h1>

          <span>Per Month</span>

          <ul>
            <li>✔ 150 GB SSD Storage</li>
            <li>✔ Unlimited Websites</li>
            <li>✔ Unlimited Email</li>
            <li>✔ Daily Backup</li>
            <li>✔ Free Domain</li>
            <li>✔ Premium Support</li>
          </ul>

          <button>Choose Plan</button>

        </div>

      </div>

    </section>
  );
}