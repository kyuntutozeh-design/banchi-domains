"use client";

const features = [
  {
    icon: "⚡",
    title: "Instant Domain Activation",
    text: "Register your domain and get it activated within minutes."
  },
  {
    icon: "🔒",
    title: "Advanced Security",
    text: "Free DNS management, domain lock, and WHOIS privacy options."
  },
  {
    icon: "🇳🇬",
    title: "Local Nigerian Support",
    text: "Friendly customer service with local payment options."
  },
  {
    icon: "💳",
    title: "Flexible Payment",
    text: "Pay using bank transfer, card, USSD, or mobile banking."
  },
  {
    icon: "📈",
    title: "99.9% Reliability",
    text: "Reliable DNS infrastructure for maximum uptime."
  },
  {
    icon: "🤝",
    title: "Trusted Partner",
    text: "Helping individuals and businesses establish their online presence."
  }
];

export default function DomainWhyChoose() {
  return (
    <section className="domain-why">

      <div className="section-title">
        <h2>Why Choose Banchi Domains?</h2>

        <p>
          Everything you need to build a successful online presence.
        </p>
      </div>

      <div className="domain-why-grid">

        {features.map((item, index) => (

          <div className="domain-why-card" key={index}>

            <div className="why-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.text}</p>

          </div>

        ))}

      </div>

    </section>
  );
}