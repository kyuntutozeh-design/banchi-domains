import {
  FaRocket,
  FaShieldAlt,
  FaClock,
  FaHeadset,
  FaLock,
  FaServer,
} from "react-icons/fa";

export default function WhyChoose() {
  return (
    <section className="why">
      <div className="section-title">
        <h2>Why Choose Banchi Domains?</h2>
        <p>
          Everything you need to grow your online business with confidence.
        </p>
      </div>

      <div className="why-grid">

        <div className="why-card">
          <FaRocket className="why-icon" />
          <h3>Lightning Fast</h3>
          <p>
            SSD-powered hosting with high-speed servers for maximum website
            performance.
          </p>
        </div>

        <div className="why-card">
          <FaShieldAlt className="why-icon" />
          <h3>Secure Hosting</h3>
          <p>
            Free SSL certificates, malware protection and daily backups.
          </p>
        </div>

        <div className="why-card">
          <FaClock className="why-icon" />
          <h3>99.9% Uptime</h3>
          <p>
            Your website stays online with reliable infrastructure.
          </p>
        </div>

        <div className="why-card">
          <FaHeadset className="why-icon" />
          <h3>24/7 Support</h3>
          <p>
            Friendly technical experts available whenever you need help.
          </p>
        </div>

        <div className="why-card">
          <FaLock className="why-icon" />
          <h3>Advanced Security</h3>
          <p>
            Enterprise-grade protection for your website and customer data.
          </p>
        </div>

        <div className="why-card">
          <FaServer className="why-icon" />
          <h3>Powerful Infrastructure</h3>
          <p>
            Modern cloud servers designed for speed, stability and growth.
          </p>
        </div>

      </div>
    </section>
  );
}