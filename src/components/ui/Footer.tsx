import React from 'react';
import { Twitter, Linkedin, Instagram, Mail, Briefcase } from 'lucide-react';
import Logo from './Logo';

export default function Footer() {
  const socialLinks = [
    { icon: Twitter, href: 'https://x.com/sync2ai' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/zain-adil-da/' },
    { icon: Instagram, href: 'https://www.instagram.com/sync2ai_agency/' },
    { icon: Briefcase, href: 'https://contra.com/zain_adil_1mk0rkgu' }
  ];

  return (
    <footer className="bg-background-darker py-12 border-t border-primary/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <Logo />
          
          <div className="flex items-center gap-8">
            <div className="flex gap-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full hover:bg-primary/10 transition-colors"
                  >
                    <Icon className="w-6 h-6 text-primary hover:text-primary-dark transition-colors" />
                  </a>
                );
              })}
            </div>
            <a
              href="mailto:hellozain@pm.me"
              className="flex items-center gap-2 text-primary hover:text-primary-dark transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>Contact Us</span>
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-primary/10 text-center text-text-muted">
          <p>© {new Date().getFullYear()} sync2AI. All rights reserved. Complete AI Systems for Business Growth.</p>
        </div>
      </div>
    </footer>
  );
}