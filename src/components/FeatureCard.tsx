import type { ComponentType, SVGProps } from 'react';
import { motion } from 'framer-motion';
interface FeatureCardProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ icon: Icon, title, description }) => (
  <motion.div
    className="glass p-8 rounded-xl text-center hover:scale-105 transition-transform shadow-lg"
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.98 }}
  >
    <div className="flex justify-center mb-4 text-electric-blue">
      <Icon size={36} />
    </div>
    <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
    <p className="text-gray-300 text-sm">{description}</p>
  </motion.div>
);
