"use client";

const benefits = [
  {
    icon: "🚀",
    title: "Build Your Online Identity",
    description:
      "A professional domain name gives your business a trusted online presence and strengthens your brand.",
  },
  {
    icon: "📈",
    title: "Grow Your Business",
    description:
      "Reach customers across Nigeria and around the world with a memorable domain name.",
  },
  {
    icon: "🔒",
    title: "Protect Your Brand",
    description:
      "Secure your business name before someone else registers it and protect your reputation.",
  },
  {
    icon: "💼",
    title: "Professional Email",
    description:
      "Create business email addresses such as info@yourcompany.com for greater credibility.",
  },
];

export default function DomainBenefit() {
  return (
    <section className="domain-benefits">

      <div className="section-title">
        <h2>Benefits of Registering Your Domain with Banchi Domains</h2>

        <p>
          More than just a domain name—build a strong foundation for your business.
        </p>
      </div>

      <div className="benefits-grid">

        {benefits.map((item, index) => (

          <div className="benefit-card" key={index}>

            <div className="benefit-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

            <p>{item.description}</p>

          </div>

        ))}

      </div>

    </section>
  );
}