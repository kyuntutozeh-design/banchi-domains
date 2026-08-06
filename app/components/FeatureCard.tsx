import {
  FaGlobe,
  FaServer,
  FaEnvelope,
  FaLock,
} from "react-icons/fa";

export default function FeatureCard() {
  return (
    <section className="features">

      <h2>Everything You Need To Succeed Online</h2>

      <p className="features-subtitle">
        Powerful solutions for individuals, startups and businesses.
      </p>

      <div className="features-grid">

        <div className="feature-card">
          <FaGlobe className="feature-icon" />
          <h3>Domain Registration</h3>
          <p>
            Search and register your ideal domain name in seconds.
          </p>

          <button>Learn More</button>
        </div>

        <div className="feature-card">
          <FaServer className="feature-icon" />
          <h3>Web Hosting</h3>
          <p>
            Lightning-fast hosting with 99.9% uptime guarantee.
          </p>

          <button>View Plans</button>
        </div>

        <div className="feature-card">
          <FaEnvelope className="feature-icon" />
          <h3>Business Email</h3>
          <p>
            Create professional company email addresses for your brand.
          </p>

          <button>Get Started</button>
        </div>

        <div className="feature-card">
          <FaLock className="feature-icon" />
          <h3>SSL Certificates</h3>
          <p>
            Secure your website and build customer trust instantly.
          </p>

          <button>Secure Now</button>
        </div>

      </div>

    </section>
  );
}