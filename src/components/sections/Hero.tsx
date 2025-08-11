import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import Logo from '../ui/Logo';

interface HeroProps {
  onBookingClick: () => void;
}

export default function Hero({ onBookingClick }: HeroProps) {
  const benefits = [
    "391% conversion lift with instant AI response",
    "80% reduction in operational costs",
    "Complete AI system integration in 30 days"
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-background-accent to-background-golden relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#D4AF37_1px,transparent_1px),linear-gradient(to_bottom,#D4AF37_1px,transparent_1px)] bg-[size:40px_40px] opacity-5" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="pt-8 pb-4">
          <Logo />
        </div>
        
        <div className="flex flex-col lg:flex-row items-center gap-16 py-12">
          <div className="flex flex-col gap-8 lg:w-1/2 animate-slide-up">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium">
              <CheckCircle className="w-4 h-4" />
              Trusted by 50+ Businesses
            </div>
            
            <h1 className="text-5xl lg:text-6xl font-bold tracking-tight text-text">
              Complete AI Systems That
              <span className="block text-gradient mt-2">
                Drive Real ROI
              </span>
            </h1>
            
            <p className="text-xl text-text-light max-w-2xl leading-relaxed">
              We don't build standalone AI tools. We create integrated AI systems that automate your entire customer acquisition, content creation, and operations - delivering measurable results from day one.
            </p>
            
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                  <span className="text-text-light">{benefit}</span>
                </div>
              ))}
            </div>
            
            <button 
              onClick={onBookingClick}
              className="btn-primary inline-flex items-center gap-2 w-fit group"
            >
              Book Your AI Strategy Session
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            
            <p className="text-sm text-text-muted">
              Free 30 minutes call, No Commitment
            </p>
            
            <div className="flex items-center gap-8 pt-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">391%</div>
                <div className="text-sm text-text-muted">Conversion Increase</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">80%</div>
                <div className="text-sm text-text-muted">Cost Reduction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary">30</div>
                <div className="text-sm text-text-muted">Days to Deploy</div>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 blur-2xl rounded-full" />
              <img
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&q=80&w=800"
                alt="AI Technology Dashboard"
                className="relative rounded-2xl shadow-2xl border border-primary/20 w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}