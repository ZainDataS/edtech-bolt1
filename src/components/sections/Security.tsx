import React from 'react';
import { Shield, Lock, CheckCircle, Award } from 'lucide-react';

export default function Security() {
  const securityFeatures = [
    {
      icon: Shield,
      title: 'Enterprise-Grade Security',
      description: 'Bank-level encryption and security protocols protect your data at every step'
    },
    {
      icon: Lock,
      title: 'Compliance Ready',
      description: 'GDPR, CCPA, FERPA, and SOC 2 compliant systems built for regulated industries'
    },
    {
      icon: CheckCircle,
      title: 'Data Governance',
      description: 'Complete transparency and control over how your data is processed and stored'
    },
    {
      icon: Award,
      title: 'Certified Infrastructure',
      description: 'ISO 27001 certified infrastructure with 99.9% uptime guarantee'
    }
  ];

  const guarantees = [
    "30-day money-back guarantee",
    "99.9% uptime SLA",
    "24/7 security monitoring",
    "Regular security audits",
    "Complete data portability"
  ];

  return (
    <section className="section-padding bg-background-accent">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text mb-4">
            Enterprise Security & Trust
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto">
            Your data security and business continuity are our top priorities
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {securityFeatures.map((feature, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm border border-primary/10">
              <div className="p-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl w-fit mx-auto mb-4">
                <feature.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-text mb-2">{feature.title}</h3>
              <p className="text-text-light text-sm">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-primary/10 p-8 max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-text mb-4">
              Our Performance Guarantees
            </h3>
            <p className="text-text-light">
              We stand behind our systems with concrete guarantees and SLAs
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold text-text mb-4">What We Guarantee:</h4>
              <ul className="space-y-3">
                {guarantees.map((guarantee, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                    <span className="text-text-light">{guarantee}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-background-accent p-6 rounded-xl">
              <h4 className="font-semibold text-text mb-4">Certifications & Compliance:</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="font-semibold text-primary">SOC 2</div>
                  <div className="text-text-muted">Type II</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="font-semibold text-primary">ISO 27001</div>
                  <div className="text-text-muted">Certified</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="font-semibold text-primary">GDPR</div>
                  <div className="text-text-muted">Compliant</div>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <div className="font-semibold text-primary">CCPA</div>
                  <div className="text-text-muted">Compliant</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}