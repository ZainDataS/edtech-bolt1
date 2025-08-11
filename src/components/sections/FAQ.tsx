import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How is this different from other AI tools and chatbots?",
      answer: "We don't build standalone AI tools. We create complete, integrated AI systems that work together seamlessly. While others offer individual chatbots or tools, we provide end-to-end automation that connects your customer acquisition, content creation, and operations into one intelligent ecosystem that delivers measurable ROI from day one."
    },
    {
      question: "What about data security and compliance?",
      answer: "Security is built into every system we create. We implement enterprise-grade encryption, comply with GDPR, CCPA, and FERPA regulations, and ensure all data processing meets the highest security standards. Our compliance framework includes regular security audits, data governance protocols, and complete transparency in how your data is handled and protected."
    },
    {
      question: "How complex is the integration process?",
      answer: "Our systems are designed for seamless integration with your existing infrastructure. We handle the entire technical implementation, including CRM integration, API connections, and staff training. Most complete systems are deployed within 30 days with minimal disruption to your current operations."
    },
    {
      question: "How do you guarantee ROI?",
      answer: "We focus on measurable outcomes from day one. Our systems are designed to deliver quantifiable results like the 391% conversion lifts and 80% cost reductions we've achieved for other clients. We work with you to establish clear KPIs and provide real-time analytics to track your ROI throughout the implementation and beyond."
    },
    {
      question: "What kind of ongoing support do you provide?",
      answer: "We provide comprehensive ongoing support including 24/7 system monitoring, regular performance optimization, staff training updates, and continuous system improvements. Our support team ensures your AI systems evolve with your business needs and maintain peak performance."
    },
    {
      question: "How long does it take to see results?",
      answer: "Most clients see immediate improvements in response times and efficiency within the first week of deployment. Significant ROI improvements, like increased conversion rates and cost savings, typically become evident within 30-60 days as the complete system optimizes and learns from your specific business patterns."
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text mb-4">
            Common Questions About AI Implementation
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto">
            Get answers to the most important questions about implementing complete AI systems
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {faqs.map((faq, index) => (
            <div key={index} className="mb-4">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full text-left p-6 bg-white rounded-xl shadow-sm border border-primary/10 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-text pr-4">
                    {faq.question}
                  </h3>
                  {openIndex === index ? (
                    <ChevronUp className="w-5 h-5 text-primary flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-primary flex-shrink-0" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="mt-2 p-6 bg-background-accent rounded-xl border border-primary/5">
                  <p className="text-text-light leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}