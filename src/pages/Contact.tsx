import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import Button from '../components/Button';
import { Canvas } from '@react-three/fiber';
import { Float, Sphere, Environment } from '@react-three/drei';

function ThreeBackground() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <Environment preset="city" />
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
          <Sphere args={[0.5, 32, 32]} position={[-3, 1, -2]}>
            <meshPhysicalMaterial color="#2C6FEB" roughness={0.2} metalness={0.8} emissive="#2C6FEB" emissiveIntensity={0.1} />
          </Sphere>
        </Float>
        <Float speed={2} rotationIntensity={0.8} floatIntensity={1.5}>
          <Sphere args={[0.3, 32, 32]} position={[3, -1, -1]}>
            <meshPhysicalMaterial color="#00C6A2" roughness={0.3} metalness={0.7} emissive="#00C6A2" emissiveIntensity={0.15} />
          </Sphere>
        </Float>
        <Float speed={1.2} rotationIntensity={0.6} floatIntensity={0.8}>
          <Sphere args={[0.4, 32, 32]} position={[0, 0.5, -3]}>
            <meshPhysicalMaterial color="#5A91FF" roughness={0.2} metalness={0.9} emissive="#5A91FF" emissiveIntensity={0.1} />
          </Sphere>
        </Float>
      </Canvas>
    </div>
  );
}

export default function Contact() {
  const { theme } = useTheme();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!formData.name.trim()) e.name = 'Name is required';
    if (!formData.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) e.email = 'Invalid email address';
    if (!formData.message.trim()) e.message = 'Message is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmitted(true);
      console.log('Form submitted:', formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name as keyof typeof errors]) {
      setErrors({ ...errors, [e.target.name]: undefined });
    }
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* 3D Background */}
      <ThreeBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-4 py-16 md:py-24">
        <motion.div 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-center mb-10"
        >
          <div className={`inline-flex items-center rounded-full border px-4 py-1 text-[11px] font-medium tracking-[0.28em] backdrop-blur-md mb-4 ${
            theme === 'light'
              ? 'border-signal-blue/20 bg-signal-blue/10 text-signal-blue'
              : 'border-cyan-400/15 bg-cyan-400/10 text-cyan-100/90'
          }`}>
            GET IN TOUCH
          </div>
          <h1 className={`text-4xl md:text-5xl font-bold mb-2 transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}>
            Talk to an Engineer
          </h1>
          <p className={`max-w-2xl mx-auto transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            No discovery calls. Just a direct conversation with the people building your systems.
          </p>
        </motion.div>

        {submitted ? (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className={`rounded-xl p-8 text-center backdrop-blur-sm border transition-colors duration-700 ${
              theme === 'light'
                ? 'bg-circuit-green/10 border-circuit-green/30'
                : 'bg-circuit-green/20 border-circuit-green/40'
            }`}
          >
            <div className="text-4xl mb-4">✅</div>
            <h3 className={`text-xl font-bold transition-colors duration-700 ${
              theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
            }`}>
              Message Received
            </h3>
            <p className={`mt-2 transition-colors duration-700 ${
              theme === 'light' ? 'text-gray-600' : 'text-gray-300'
            }`}>
              We'll respond within one business day. Thank you.
            </p>
          </motion.div>
        ) : (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className={`rounded-xl p-6 backdrop-blur-sm border shadow-lg transition-colors duration-700 ${
              theme === 'light'
                ? 'bg-white/80 border-border shadow-deep-navy/5'
                : 'bg-[rgba(255,255,255,0.04)] border-white/10 shadow-[0_24px_80px_rgba(0,0,0,0.22)]'
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className={`block text-sm font-medium mb-1 transition-colors duration-700 ${
                  theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
                }`}>
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-signal-blue transition-colors duration-700 ${
                    errors.name 
                      ? 'border-red-500' 
                      : theme === 'light'
                        ? 'border-border bg-white'
                        : 'border-white/10 bg-black/20'
                  } ${theme === 'light' ? 'text-deep-navy' : 'text-white placeholder:text-gray-500'}`}
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className={`block text-sm font-medium mb-1 transition-colors duration-700 ${
                  theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
                }`}>
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-signal-blue transition-colors duration-700 ${
                    errors.email 
                      ? 'border-red-500' 
                      : theme === 'light'
                        ? 'border-border bg-white'
                        : 'border-white/10 bg-black/20'
                  } ${theme === 'light' ? 'text-deep-navy' : 'text-white placeholder:text-gray-500'}`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
            </div>
            <div className="mt-6">
              <label htmlFor="message" className={`block text-sm font-medium mb-1 transition-colors duration-700 ${
                theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
              }`}>
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                value={formData.message}
                onChange={handleChange}
                className={`w-full border rounded-lg px-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-signal-blue transition-colors duration-700 ${
                  errors.message 
                    ? 'border-red-500' 
                    : theme === 'light'
                      ? 'border-border bg-white'
                      : 'border-white/10 bg-black/20'
                } ${theme === 'light' ? 'text-deep-navy' : 'text-white placeholder:text-gray-500'}`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            <Button type="submit" variant="primary" className="w-full mt-6">
              Send Message
            </Button>
          </motion.form>
        )}
      </div>
    </section>
  );
}