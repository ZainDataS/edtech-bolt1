import React from 'react';
import { DollarSign, TrendingUp, Users, Award } from 'lucide-react';

export default function CaseStudies() {
  const caseStudies = [
    {
      title: 'Georgia State University - "Pounce" Chatbot',
      monthlySavings: '$18,750',
      icon: Users,
      results: [
        'Eliminated need for 3 full-time admission counselors',
        'Reduced administrative processing time by 40%',
        '21.4% reduction in summer melt',
        '94% student satisfaction rating',
        'Handled 185,000 student interactions'
      ]
    },
    {
      title: 'Mainstay Platform Implementation',
      monthlySavings: '$12,500',
      icon: TrendingUp,
      results: [
        'Reduced staff time for lead management by 80%',
        'Cut lead response time from hours to under 60 seconds',
        '391% improvement in conversion rates',
        '63% of students engaged on 3+ separate days',
        '78% first-responder advantage conversion rate'
      ]
    },
    {
      title: 'Heights Platform AI Integration',
      monthlySavings: '$15,000',
      icon: Award,
      results: [
        'Automated content creation saving 10-15 hours weekly',
        'AI marketing assistant reduced campaign costs by 40%',
        'Course creators launch complete curricula in minutes',
        'Integrated website and marketing automation',
        'Complete system deployment in under 30 days'
      ]
    },
    {
      title: 'Georgia State - Academic Performance Boost',
      monthlySavings: '$22,500',
      icon: DollarSign,
      results: [
        'Automated 80% of routine student inquiries',
        'Improved student retention by 17%',
        'First-generation students achieved 11-point grade improvement',
        '92% recommendation rate for system expansion',
        '$7,500/month in tuition retention value'
      ]
    },
    {
      title: 'Tutormate - Automated Grading Implementation',
      monthlySavings: '$20,000',
      icon: TrendingUp,
      results: [
        'NLP-powered auto-grading freed up 50% of instructor time',
        'Predictive analytics reduced student churn by 20%',
        '80% automation of routine academic processes',
        'Improved course completion rates by 20%',
        'Enhanced student engagement scores significantly'
      ]
    }
  ];

  return (
    <section className="section-padding bg-background-accent">
      <div className="container mx-auto container-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-text mb-4">
            Proven Results from Real Implementations
          </h2>
          <p className="text-xl text-text-light max-w-3xl mx-auto">
            These are actual case studies from EdTech Industries that have implemented AI automation solutions
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg border border-primary/10 p-8 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group">
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-300">
                  <study.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
                  {study.monthlySavings}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-text mb-4 group-hover:text-primary transition-colors duration-300">{study.title}</h3>
              <div className="text-sm font-semibold text-primary mb-4">Monthly Savings</div>
              
              <ul className="space-y-2">
                {study.results.map((result, resultIndex) => (
                  <li key={resultIndex} className="flex items-start gap-2">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0 group-hover:bg-secondary transition-colors duration-300" />
                    <span className="text-sm text-text-light group-hover:text-text transition-colors duration-300">{result}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="bg-white rounded-2xl shadow-lg border border-primary/10 p-8 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-text mb-4">
              Combined Impact Across All Implementations
            </h3>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">$88,750</div>
                <div className="text-sm text-text-muted">Total Monthly Savings</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">391%</div>
                <div className="text-sm text-text-muted">Average Conversion Lift</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">80%</div>
                <div className="text-sm text-text-muted">Process Automation</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-primary mb-2">94%</div>
                <div className="text-sm text-text-muted">Satisfaction Rate</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}