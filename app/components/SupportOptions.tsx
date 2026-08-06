"use client";

export default function SupportOptions() {
  return (
    <section className="pricing-section">

      <div className="section-title">
        <h2>How Can We Help?</h2>

        <p>
          Choose the support option that best suits your needs.
        </p>
      </div>

      <div className="pricing-grid">

        <div className="pricing-card">
          <h3>📞 Phone Support</h3>

          <p>
            Speak directly with our support engineers.
          </p>

          <button>Call Us</button>
        </div>

        <div className="pricing-card featured">

          <div className="popular-tag">
            FASTEST
          </div>

          <h3>💬 Live Chat</h3>

          <p>
            Get instant assistance from our support team.
          </p>

          <button>Start Chat</button>

        </div>

        <div className="pricing-card">

          <h3>📧 Email Support</h3>

          <p>
            Send us your questions and receive detailed assistance.
          </p>

          <button>Email Us</button>

        </div>

      </div>

    </section>
  );
}