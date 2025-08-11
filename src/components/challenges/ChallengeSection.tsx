import React from 'react';
import Section from '../ui/Section';
import SectionTitle from '../ui/SectionTitle';
import ChallengeCard from './ChallengeCard';
import { Clock, UserX, Calendar } from 'lucide-react';

const challenges = [
  {
    icon: Clock,
    title: 'Long Response Times',
    description: 'Customer inquiries pile up, leading to frustrated customers and lost business opportunities.'
  },
  {
    icon: UserX,
    title: 'Manual CRM Tasks',
    description: 'Hours wasted on data entry and routine tasks that could be automated.'
  },
  {
    icon: Calendar,
    title: 'Manual Appointment Setting',
    description: 'Wasting time on scheduling and rescheduling appointment without knowing real time availability.'
  }
];

export default function ChallengeSection() {
  return (
    <Section className="bg-background-accent">
      <SectionTitle
        title={<span className="text-gradient">Ready to Overcome These Challenges?</span>}
        subtitle="Let Sync2AI handle your business automation needs"
        dark
      />
      <div className="grid md:grid-cols-3 gap-8">
        {challenges.map((challenge, index) => (
          <ChallengeCard key={index} {...challenge} />
        ))}
      </div>
    </Section>
  );
}