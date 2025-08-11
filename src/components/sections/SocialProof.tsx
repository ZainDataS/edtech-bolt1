import React from 'react';
import { Star, TrendingUp, Users, Award } from 'lucide-react';

export default function SocialProof() {
  const metrics = [
    {
      icon: TrendingUp,
      value: '$2.3M+',
      label: 'Revenue Generated for Clients'
    },
    {
      icon: Users,
      value: '500+',
      label: 'Businesses Automated'
    },
    {
      icon: Award,
      value: '98%',
      label: 'Client Satisfaction Rate'
    }
  ];

  const testimonials = [
    {
      quote: "Sync2AI's complete system approach transformed our lead response time from hours to seconds. We saw a 391% increase in conversions within the first month.",
      author: "Sarah Chen",
      title: "VP of Growth, TechEd Solutions",
      rating: 5
    },
    {
      quote: "The AI content factory saved us 80% of our content creation time while improving quality. We went from struggling to produce weekly content to daily high-quality posts.",
      author: "Michael Rodriguez",
      title: "Marketing Director, EduCorp",
      rating: 5
    },
    {
      quote: "Their operations intelligence center handles 80% of our student inquiries automatically. Our support costs dropped by 60% while satisfaction increased.",
      author: "Dr. Jennifer Walsh",
      title: "Dean of Student Services, Metro University",
      rating: 5
    }
  ];

  return (
    <section className="section-padding bg-background-accent">
      <div className="container mx-auto container-padding">
        {/* Metrics */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <div key={index} className="text-center p-6 bg-white rounded-xl shadow-sm border border-primary/10">
              <metric.icon className="w-8 h-8 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-text mb-2">{metric.value}</div>
              <div className="text-text-muted">{metric.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-text mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            See how businesses like yours achieve measurable ROI with our complete AI systems
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-8 rounded-xl shadow-sm border border-primary/10 hover:shadow-lg transition-shadow">
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              <blockquote className="text-text-light mb-6 italic">
                "{testimonial.quote}"
              </blockquote>
              <div>
                <div className="font-semibold text-text">{testimonial.author}</div>
                <div className="text-sm text-text-muted">{testimonial.title}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}