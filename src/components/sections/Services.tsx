import React from 'react';
import { MessageSquare, Video, BarChart, ArrowRight } from 'lucide-react';

interface ServicesProps {
  onBookingClick: () => void;
}

export default function Services({ onBookingClick }: ServicesProps) {
  const systems = [
    {
      icon: MessageSquare,
      title: 'AI Customer Acquisition Command Center',
      description: 'Automate instant lead response, qualification, and nurturing for optimized enrollment and conversion.',
      features: [
        'AI Voice & Chat Response Engine',
        'Predictive Lead Scoring',
        'Multi-Channel Nurture Automation',
        'CRM Integration Hub',
        'Real-Time Analytics Dashboard'
      ],
      impact: '391% conversion lift with instant response, 78% capture rate, 30-40% reduction in cost per qualified lead'
    },
    {
      icon: Video,
      title: 'AI Content & Marketing Factory',
      description: 'End-to-end automation of course creation, social media campaigns, and multi-language content production.',
      features: [
        'AI Video Generation Studio',
        'Automated Course Architecture',
        'Social Media Command Center',
        'Predictive A/B Testing Engine',
        'Multi-Language Localization'
      ],
      impact: '80% time savings in content creation, 25-30% ROAS boost, ability to produce 70+ hours of content within weeks'
    },
    {
      icon: BarChart,
      title: 'AI Operations Intelligence Center',
      description: '24/7 student support automation, unified analytics, and predictive business intelligence optimization.',
      features: [
        'AI Student Support Bot',
        'Automated Assessment Engine',
        'Unified Data Intelligence Platform',
        'Predictive Analytics Suite',
        'Compliance & Security Framework'
      ],
      impact: '80% of inquiries handled automatically, 60% reduction in support tickets, 30-50% operational cost reduction'
    }
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text mb-4">
            Complete AI Systems, Not Standalone Tools
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto">
            We build integrated AI ecosystems that work together seamlessly to transform your entire business operation
          </p>
        </div>

        <div className="space-y-12">
          {systems.map((system, index) => (
            <div key={index} className="bg-white rounded-2xl shadow-lg border border-primary/10 overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group">
              <div className="p-8 lg:p-12">
                <div className="flex flex-col lg:flex-row gap-8">
                  <div className="lg:w-1/2">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                        <system.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform duration-300" />
                      </div>
                      <h3 className="text-2xl font-bold text-text group-hover:text-primary transition-colors duration-300">{system.title}</h3>
                    </div>
                    <p className="text-text-light mb-6 text-lg leading-relaxed">
                      {system.description}
                    </p>
                    <div className="bg-primary/5 p-4 rounded-lg mb-6 group-hover:bg-primary/10 transition-colors duration-300">
                      <div className="text-sm font-semibold text-primary mb-2">QUANTIFIED IMPACT:</div>
                      <div className="text-text-light group-hover:text-text transition-colors duration-300">{system.impact}</div>
                    </div>
                  </div>
                  <div className="lg:w-1/2">
                    <div className="bg-background-accent p-6 rounded-xl group-hover:bg-primary/5 transition-colors duration-300">
                      <h4 className="font-semibold text-text mb-4">Integrated Components:</h4>
                      <ul className="space-y-3">
                        {system.features.map((feature, featureIndex) => (
                          <li key={featureIndex} className="flex items-start gap-3">
                            <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0 group-hover:bg-secondary transition-colors duration-300" />
                            <span className="text-text-light">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <button 
            onClick={onBookingClick}
            className="btn-primary inline-flex items-center gap-2 group hover:scale-105 transition-transform duration-300"
          >
            See How These Systems Work Together
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}