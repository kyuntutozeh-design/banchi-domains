import { FaGlobe, FaServer, FaShieldAlt, FaHeadset } from "react-icons/fa";

export default function Stats() {
  return (
    <section className="stats">
      <div className="stats-container">

        <div className="stat-box">
          <FaGlobe className="stat-icon" />
          <h2>5,000+</h2>
          <p>Domains Registered</p>
        </div>

        <div className="stat-box">
          <FaServer className="stat-icon" />
          <h2>2,500+</h2>
          <p>Websites Hosted</p>
        </div>

        <div className="stat-box">
          <FaShieldAlt className="stat-icon" />
          <h2>99.9%</h2>
          <p>Server Uptime</p>
        </div>

        <div className="stat-box">
          <FaHeadset className="stat-icon" />
          <h2>24/7</h2>
          <p>Customer Support</p>
        </div>

      </div>
    </section>
  );
}