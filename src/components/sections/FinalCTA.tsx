import React from 'react';
import { ArrowRight, Calendar, CheckCircle } from 'lucide-react';

interface FinalCTAProps {
  onBookingClick: () => void;
}

export default function FinalCTA({ onBookingClick }: FinalCTAProps) {
  const benefits = [
    "Complete AI system assessment",
    "Custom ROI projection for your business",
    "Implementation roadmap and timeline",
    "No obligation, completely free"
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      <div className="container mx-auto container-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold text-text mb-6">
            Ready to Transform Your Business with
            <span className="block text-gradient mt-2">Complete AI Systems?</span>
          </h2>
          
          <p className="text-xl text-text-light mb-8 max-w-2xl mx-auto">
            Book a free AI strategy session to discover how our integrated systems can deliver measurable ROI for your specific business needs.
          </p>

          <div className="grid md:grid-cols-2 gap-4 mb-8 max-w-2xl mx-auto">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3 text-left">
                <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                <span className="text-text-light">{benefit}</span>
              </div>
            ))}
          </div>

          <button 
            onClick={onBookingClick}
            className="btn-primary inline-flex items-center gap-2 text-xl px-12 py-6 group mb-8"
          >
            <Calendar className="w-6 h-6" />
            Book Your Free AI Strategy Session
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>

          <p className="text-text-muted mb-8">
            Free 30 minutes call, No Commitment
          </p>

          <div className="text-center">
            <p className="text-text-muted mb-4">Join 50+ businesses already using our AI systems</p>
            <div className="flex justify-center items-center gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">391%</div>
                <div className="text-sm text-text-muted">Avg. Conversion Increase</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">$88K+</div>
                <div className="text-sm text-text-muted">Monthly Savings</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary">30 Days</div>
                <div className="text-sm text-text-muted">To Full Deployment</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}