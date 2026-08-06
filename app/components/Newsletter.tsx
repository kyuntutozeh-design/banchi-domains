export default function Newsletter() {
  return (
    <section className="newsletter">
      <div className="newsletter-content">

        <h2>Stay Updated</h2>

        <p>
          Receive exclusive domain discounts, hosting promotions,
          website tips and business updates directly in your inbox.
        </p>

        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email address"
          />

          <button>Subscribe</button>
        </div>

      </div>
    </section>
  );
}