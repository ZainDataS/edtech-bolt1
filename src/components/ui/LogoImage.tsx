import React from 'react';
import logoImage from '/src/assets/bglogo.png';

export default function LogoImage() {
  return (
    <img 
      src={logoImage}
      alt="flowmatics.ai logo"
      width="120"
      height="80"
      className="object-contain"
    />
  );
}