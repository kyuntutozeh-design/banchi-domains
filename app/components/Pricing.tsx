export default function Pricing() {
  return (
    <section className="pricing">
      <h2>Popular Domain Prices</h2>
      <p>Affordable pricing for the world's most popular domain extensions.</p>

      <div className="pricing-grid">

        <div className="price-card">
          <h3>.com</h3>
          <h1>₦12,500</h1>
          <button>Register</button>
        </div>

        <div className="price-card">
          <h3>.ng</h3>
          <h1>₦7,500</h1>
          <button>Register</button>
        </div>

        <div className="price-card">
          <h3>.org</h3>
          <h1>₦11,500</h1>
          <button>Register</button>
        </div>

        <div className="price-card">
          <h3>.net</h3>
          <h1>₦13,000</h1>
          <button>Register</button>
        </div>

      </div>
    </section>
  );
}