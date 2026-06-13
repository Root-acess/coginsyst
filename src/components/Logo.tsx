
import { useTheme } from '../context/ThemeContext';

interface LogoProps {
  iconOnly?: boolean;
  className?: string;
}

export default function Logo({ iconOnly = false, className = '' }: LogoProps) {
  const { theme } = useTheme();

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <img 
        src={theme === 'light' ? '/logo.png' : '/blackbglogo.png'} 
        alt="Coginsyst Logo" 
        width={36} 
        height={36} 
        className="shrink-0 transition-opacity duration-700"
      />
      {!iconOnly && (
        <span className={`text-xl font-bold tracking-tight transition-colors duration-700 ${
          theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
        }`}>
          Coginsyst
        </span>
      )}
    </div>
  );
}