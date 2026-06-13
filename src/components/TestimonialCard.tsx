import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import type { Testimonial } from '../lib/types';

export default function TestimonialCard({ name, role, company, quote, avatar }: Testimonial) {
  const { theme } = useTheme();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`rounded-xl p-6 shadow-sm border transition-all duration-300 ${
        theme === 'light'
          ? 'bg-white border-border'
          : 'bg-[rgba(255,255,255,0.04)] border-white/10 backdrop-blur-sm'
      }`}
    >
      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg ${
          theme === 'light'
            ? 'bg-ice-tint text-signal-blue'
            : 'bg-white/10 text-pulse'
        }`}>
          {avatar ? <img src={avatar} alt={name} className="rounded-full" /> : name.charAt(0)}
        </div>
        <div>
          <h4 className={`font-bold transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}>
            {name}
          </h4>
          <p className={`text-sm transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            {role} @ {company}
          </p>
        </div>
      </div>
      <p className={`italic leading-relaxed transition-colors duration-700 ${
        theme === 'light' ? 'text-gray-700' : 'text-gray-300'
      }`}>
        “{quote}”
      </p>
    </motion.div>
  );
}