// src/components/Features.tsx
import React from 'react';
import { FiSearch, FiShield, FiBarChart2, FiDatabase, FiZap } from 'react-icons/fi';
import { FeatureCard } from './FeatureCard';

export const Features: React.FC = () => {
  const features = [
    {
      icon: FiSearch,
      title: 'Sensitive Data Detection',
      description: 'Automatically detects columns like name, email, phone, salary, address, PAN, etc.',
    },
    {
      icon: FiShield,
      title: 'Auto Masking & Anonymization',
      description: 'Masks or anonymizes high‑risk personal data before AI processing.',
    },
    {
      icon: FiBarChart2,
      title: 'Privacy Score Engine',
      description: 'Calculates a privacy score before and after sanitization.',
    },
    {
      icon: FiDatabase,
      title: 'AI‑Ready Safe Dataset',
      description: 'Generates a privacy‑safe cleaned dataset for analytics and AI usage.',
    },
    {
      icon: FiZap,
      title: 'Risk Recommendations',
      description: 'Suggests what to encrypt, remove, restrict, or transform.',
    },
  ];

  return (
    <section id="features" className="py-20 bg-gradient-to-br from-[#0a0a2a] to-[#001122] text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-5xl font-extrabold text-center mb-12 text-white">How PrivacyShield AI Solves It</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((f) => (
            <FeatureCard
              key={f.title}
              icon={f.icon}
              title={f.title}
              description={f.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
