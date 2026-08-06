export default function HostingPlans() {
  return (
    <section className="hosting">
      <div className="section-title">
        <h2>Choose Your Hosting Plan</h2>
        <p>
          Fast, secure and affordable web hosting for businesses of all sizes.
        </p>
      </div>

      <div className="hosting-grid">

        <div className="hosting-card">
          <h3>Starter</h3>

          <h1>
            ₦2,500
            <span>/month</span>
          </h1>

          <ul>
            <li>✓ 10GB SSD Storage</li>
            <li>✓ Free SSL Certificate</li>
            <li>✓ 5 Business Emails</li>
            <li>✓ 1 Website</li>
            <li>✓ cPanel Included</li>
          </ul>

          <button>Get Started</button>
        </div>

        <div className="hosting-card popular">

          <div className="popular-badge">
            MOST POPULAR
          </div>

          <h3>Business</h3>

          <h1>
            ₦5,500
            <span>/month</span>
          </h1>

          <ul>
            <li>✓ Unlimited SSD Storage</li>
            <li>✓ Unlimited Emails</li>
            <li>✓ Free SSL</li>
            <li>✓ Daily Backup</li>
            <li>✓ LiteSpeed Server</li>
            <li>✓ Unlimited Websites</li>
          </ul>

          <button>Choose Plan</button>

        </div>

        <div className="hosting-card">

          <h3>Cloud Pro</h3>

          <h1>
            ₦12,000
            <span>/month</span>
          </h1>

          <ul>
            <li>✓ NVMe SSD</li>
            <li>✓ Dedicated Resources</li>
            <li>✓ Daily Backup</li>
            <li>✓ Unlimited Email</li>
            <li>✓ Free SSL</li>
            <li>✓ Priority Support</li>
          </ul>

          <button>Buy Now</button>

        </div>

      </div>

    </section>
  );
}