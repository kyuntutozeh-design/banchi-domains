"use client";

import { useState } from "react";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqs = [
  {
    question: "How long does domain registration take?",
    answer:
      "Most domain registrations are completed instantly after successful payment."
  },
  {
    question: "Do you provide web hosting?",
    answer:
      "Yes. We provide fast SSD hosting with free SSL, email accounts, backups and 99.9% uptime."
  },
  {
    question: "Can I transfer my domain to Banchi Domains?",
    answer:
      "Absolutely. We make transferring your domain easy with little or no downtime."
  },
  {
    question: "Do you provide business email?",
    answer:
      "Yes. Create professional email addresses like info@yourcompany.com."
  },
  {
    question: "Is customer support available 24/7?",
    answer:
      "Yes. Our support team is available 24 hours a day to help you."
  }
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="faq-section">

      <div className="section-header">
        <h2>Frequently Asked Questions</h2>
        <p>
          Everything you need to know before registering your domain or hosting
          your website.
        </p>
      </div>

      <div className="faq-container">

        {faqs.map((faq, index) => (

          <div className="faq-item" key={index}>

            <button
              className="faq-question"
              onClick={() =>
                setOpen(open === index ? null : index)
              }
            >
              {faq.question}

              {open === index ? (
                <FaChevronUp />
              ) : (
                <FaChevronDown />
              )}
            </button>

            {open === index && (
              <div className="faq-answer">
                {faq.answer}
              </div>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}