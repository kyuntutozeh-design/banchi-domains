import { FaStar } from "react-icons/fa";

export default function Testimonial() {
  return (
    <section className="testimonials">
      <div className="section-header">
        <h2>What Our Customers Say</h2>
        <p>
          Thousands of businesses trust Banchi Domains for reliable hosting and
          domain services.
        </p>
      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <div className="stars">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>

          <p>
            "Banchi Domains made it incredibly easy to register my business
            domain and launch my website within one day. Their support team is
            outstanding."
          </p>

          <h4>Michael James</h4>
          <span>Business Owner</span>
        </div>

        <div className="testimonial-card">
          <div className="stars">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>

          <p>
            "Their hosting is fast, affordable and very reliable. I moved my
            website from another provider and haven't experienced any downtime."
          </p>

          <h4>Grace Musa</h4>
          <span>Digital Entrepreneur</span>
        </div>

        <div className="testimonial-card">
          <div className="stars">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStar />
          </div>

          <p>
            "Professional customer support and affordable domain pricing. I
            recommend Banchi Domains to every startup in Nigeria."
          </p>

          <h4>Daniel Okoro</h4>
          <span>Software Developer</span>
        </div>

      </div>
    </section>
  );
}