"use client";

const faqs = [
  {
    question: "How long does domain registration take?",
    answer: "Most domain registrations are completed within a few minutes after payment is confirmed."
  },
  {
    question: "Can I transfer my existing domain to Banchi Domains?",
    answer: "Yes. You can transfer eligible domains from another registrar quickly and securely."
  },
  {
    question: "Do you provide free DNS management?",
    answer: "Yes. Every registered domain includes free DNS management."
  },
  {
    question: "Can I register .ng domains?",
    answer: "Absolutely. We support .ng, .com.ng, .org.ng and many other Nigerian extensions."
  },
  {
    question: "Do I need hosting before buying a domain?",
    answer: "No. You can register your domain first and purchase hosting whenever you are ready."
  }
];

export default function DomainFAQ() {
  return (
    <section className="domain-faq">

      <div className="section-title">
        <h2>Frequently Asked Questions</h2>

        <p>
          Everything you need to know about domain registration.
        </p>
      </div>

      <div className="domain-faq-container">

        {faqs.map((faq, index) => (

          <div className="domain-faq-item" key={index}>

            <h3>{faq.question}</h3>

            <p>{faq.answer}</p>

          </div>

        ))}

      </div>

    </section>
  );
}