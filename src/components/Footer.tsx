import Logo from './Logo';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Footer() {
  const { theme } = useTheme();

  const socialLinks = [
    { name: 'Twitter', href: '#' },
    { name: 'LinkedIn', href: '#' },
    { name: 'GitHub', href: '#' },
    { name: 'YouTube', href: '#' },
  ];

  const companyLinks = [
    { name: 'About', to: '/about' },
    { name: 'Careers', to: '/careers' },
    { name: 'Contact', to: '/contact' },
  ];

  const serviceLinks = [
    { name: 'Web Development', to: '/services' },
    { name: 'Mobile App Development', to: '/services' },
    { name: 'Cloud Infrastructure', to: '/services' },
    { name: 'AI/ML Pipelines', to: '/services' },
    { name: 'Security & Compliance', to: '/services' },
  ];

  const legalLinks = [
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
    { name: 'Cookie Policy', href: '#' },
  ];

  return (
    <footer className={`relative overflow-hidden transition-colors duration-700 ${
      theme === 'light' 
        ? 'bg-linear-to-b from-system-black to-[#0A1628] text-white/80' 
        : 'bg-linear-to-b from-[rgba(0,7,39,0.96)] to-[rgba(0,2,15,0.98)] text-white/80'
    }`}>
      {/* Animated gradient border on top */}
      <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-signal-blue to-transparent animate-pulse" />

      {/* Subtle glowing orb effect */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-signal-blue/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -left-24 w-48 h-48 bg-circuit-green/10 rounded-full blur-3xl" />

      {/* Decorative grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-size-[60px_60px] opacity-20" />

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 text-sm">
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Logo iconOnly />
              <span className={`font-bold text-lg tracking-tight transition-colors duration-700 ${
                theme === 'light' ? 'text-white' : 'text-ice-tint'
              }`}>
                Coginsyst
              </span>
            </div>
            <p className="text-gray-400 max-w-xs leading-relaxed">
              Engineering intelligent systems for the future. Secure, scalable, and built to last.
            </p>
            <div className="flex gap-3 mt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="p-2 rounded-lg bg-white/5 hover:bg-white/10 hover:scale-110 transition-all duration-300 border border-white/10 hover:border-signal-blue/50"
                  aria-label={social.name}
                >
                  <span className="sr-only">{social.name}</span>
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    {/* Simplified icon placeholder - replace with actual icons */}
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 className={`font-bold mb-4 text-sm uppercase tracking-wider transition-colors duration-700 ${
              theme === 'light' ? 'text-white' : 'text-ice-tint'
            }`}>
              Company
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-signal-blue transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div>
            <h4 className={`font-bold mb-4 text-sm uppercase tracking-wider transition-colors duration-700 ${
              theme === 'light' ? 'text-white' : 'text-ice-tint'
            }`}>
              Services
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.to}
                    className="text-gray-400 hover:text-signal-blue transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className={`font-bold mb-4 text-sm uppercase tracking-wider transition-colors duration-700 ${
              theme === 'light' ? 'text-white' : 'text-ice-tint'
            }`}>
              Legal
            </h4>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-signal-blue transition-colors duration-300 hover:translate-x-1 inline-block"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-white/10">
              <p className="text-gray-500 text-xs">
                © {new Date().getFullYear()} Coginsyst
              </p>
              <p className="text-gray-500 text-xs mt-1">
                All rights reserved.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            Built with <span className="text-signal-blue">♥</span> by the Coginsyst team
          </p>
          <div className="flex gap-6 text-xs text-gray-500">
            <a href="#" className="hover:text-signal-blue transition-colors">Status</a>
            <a href="#" className="hover:text-signal-blue transition-colors">Documentation</a>
            <a href="#" className="hover:text-signal-blue transition-colors">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}