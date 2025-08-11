import React from 'react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import Button from '../ui/Button';
import { Calendar } from 'lucide-react';

export default function Contact() {
  const handleScheduleClick = () => {
    window.open('https://calendly.com/za-adil-246', '_blank');
  };

  return (
    <Section className="bg-background-contact">
      <div className="max-w-4xl mx-auto text-center">
        <SectionTitle 
          title="Get Started with sync2AI"
          subtitle="Transform your business with intelligent automation"
        />
        <Button 
          icon={Calendar}
          size="lg"
          onClick={handleScheduleClick}
          className="mx-auto mt-8"
        >
          Book Your Free Strategy Session
        </Button>
      </div>
    </Section>
  );
}