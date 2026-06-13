import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import type { Service } from '../lib/types';
import Button from './Button';
import { iconMap } from '../lib/data';


interface ServiceCardProps extends Service {
  showFeatures?: boolean;
  showLink?: boolean;
}

export default function ServiceCard({
  icon,
  title,
  description,
  features = [],
  showFeatures = false,
  showLink = true,
}: ServiceCardProps) {
  const { theme } = useTheme();

  // Get the icon component from the map, fallback to a default
  const IconComponent = iconMap[icon as keyof typeof iconMap] || iconMap.Cloud;

  return (
    <motion.div
      whileHover={{ 
        y: -4, 
        boxShadow: theme === 'light' 
          ? '0 10px 30px -10px rgba(0,0,0,0.1)' 
          : '0 10px 30px -10px rgba(0,0,0,0.4)'
      }}
      className={`rounded-xl p-6 shadow-sm border transition-all duration-300 ${
        theme === 'light'
          ? 'bg-white border-border text-deep-navy'
          : 'bg-[rgba(255,255,255,0.04)] border-white/10 text-ice-tint backdrop-blur-sm'
      }`}
    >
      <div className={`mb-4 transition-colors duration-700 ${
        theme === 'light' ? 'text-signal-blue' : 'text-pulse'
      }`}>
        <IconComponent size={32} strokeWidth={1.5} />
      </div>
      <h3 className={`text-xl font-bold mb-2 ${
        theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
      }`}>
        {title}
      </h3>
      <p className={`text-sm leading-relaxed mb-4 ${
        theme === 'light' ? 'text-gray-600' : 'text-gray-300'
      }`}>
        {description}
      </p>
      {showFeatures && features.length > 0 && (
        <ul className="space-y-1 mb-4">
          {features.map((f, idx) => (
            <li key={idx} className={`text-sm flex items-center gap-2 ${
              theme === 'light' ? 'text-gray-600' : 'text-gray-300'
            }`}>
              <span className={theme === 'light' ? 'text-circuit-green' : 'text-pulse'}>
                ✓
              </span>
              {f}
            </li>
          ))}
        </ul>
      )}
      {showLink && (
        <Button 
          variant="ghost" 
          className={`px-0 hover:bg-transparent ${
            theme === 'light' 
              ? 'hover:text-signal-blue/80' 
              : 'text-gray-300 hover:text-pulse'
          }`}
        >
          Learn more →
        </Button>
      )}
    </motion.div>
  );
}