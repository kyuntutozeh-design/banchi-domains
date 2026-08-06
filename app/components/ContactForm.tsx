export default function ContactForm() {
  return (
    <section className="contact-section">

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Talk</h2>

          <p>
            Need help choosing a domain, hosting plan or SSL certificate?
            Our support team is ready to assist you.
          </p>

          <div className="info-box">
            📍 Akwanga, Nasarawa State
          </div>

          <div className="info-box">
            📧 support@banchidomains.com
          </div>

          <div className="info-box">
            ☎ +234 XXX XXX XXXX
          </div>

        </div>

        <form className="contact-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="email"
            placeholder="Email Address"
          />

          <textarea
            placeholder="How can we help you?"
          ></textarea>

          <button>
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}