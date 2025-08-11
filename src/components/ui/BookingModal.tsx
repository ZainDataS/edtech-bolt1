import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay animate-fade-in" onClick={onClose}>
      <div className="modal-content animate-slide-up" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <X className="w-5 h-5 text-gray-500" />
        </button>
        
        <div className="text-center mb-6">
          <h3 className="text-2xl font-bold text-text mb-2">
            Book Your AI Strategy Session
          </h3>
          <p className="text-text-light">
            Discover how complete AI systems can transform your business
          </p>
        </div>

        <div className="bg-background-accent p-4 rounded-lg mb-6">
          <h4 className="font-semibold text-text mb-2">What You'll Get:</h4>
          <ul className="text-sm text-text-light space-y-1">
            <li>• Complete AI system assessment</li>
            <li>• Custom ROI projection</li>
            <li>• Implementation roadmap</li>
            <li>• No obligation consultation</li>
          </ul>
        </div>

        <iframe
          src="https://calendly.com/shadmanqaisar7"
          width="100%"
          height="600"
          frameBorder="0"
          className="rounded-lg"
          title="Book AI Strategy Session"
        />
      </div>
    </div>
  );
}