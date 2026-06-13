import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import StatCounter from '../components/StatCounter';
import IntelligenceEngineering from '../components/IntelligenceEngineering';
import { useTheme } from '../context/ThemeContext';
import { fadeInUp, staggerContainer, fadeIn } from '../lib/animations';
import { services, testimonials } from '../lib/data';

export default function Home() {
  const { theme } = useTheme();

  return (
    <>
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-4 pt-20 pb-16 md:pt-32 md:pb-24 text-center transition-colors duration-700">
        <motion.h1
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          className={`text-4xl md:text-6xl font-bold leading-tight transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}
        >
          Digital Transformation.<br />Enterprise Technology.
        </motion.h1>
        <motion.p
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.2 }}
          className={`mt-6 text-lg max-w-2xl mx-auto transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}
        >
          Coginsyst is a global technology services and consulting firm. 
          We partner with leading enterprises to accelerate digital transformation, 
          modernize legacy systems, and build future-ready technology architectures.
        </motion.p>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          animate="show"
          transition={{ delay: 0.4 }}
          className="mt-8 flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/contact"><Button variant="primary">Start your transformation</Button></Link>
          <Link to="/services"><Button variant="outline">Explore our services</Button></Link>
        </motion.div>
      </section>

      {/* Intelligence Engineering - 3D Section */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 py-16"
      >
        <div className="text-center mb-8">
          <h2 className={`text-3xl font-bold transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}>
            Intelligence Engineering
          </h2>
          <p className={`max-w-2xl mx-auto mt-2 transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Our core philosophy – combining deep technical expertise with intelligent design.
          </p>
        </div>
        <IntelligenceEngineering />
      </motion.section>

      {/* Services Preview */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-100px' }}
        className="max-w-7xl mx-auto px-4 pb-16"
      >
        <div className="text-center mb-12">
          <h2 className={`text-3xl font-bold transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}>
            Enterprise Solutions & Services
          </h2>
          <p className={`max-w-2xl mx-auto mt-2 transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            From strategy to execution, we deliver end-to-end technology solutions that drive business outcomes.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.slice(0, 4).map((s) => (
            <motion.div key={s.id} variants={fadeInUp}>
              <ServiceCard {...s} showFeatures={false} showLink={false} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link to="/services"><Button variant="ghost">See all services →</Button></Link>
        </div>
      </motion.section>

      {/* Stats */}
      <section className={`py-16 border-t transition-colors duration-700 ${
        theme === 'light' ? 'bg-white border-border' : 'bg-[rgba(255,255,255,0.04)] border-white/10 backdrop-blur-sm'
      }`}>
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
          <StatCounter target={500} label="Enterprise Clients" suffix="+" />
          <StatCounter target={98} label="Client Retention Rate" suffix="%" />
          <StatCounter target={150} label="Projects Delivered" suffix="+" />
          <StatCounter target={45} label="Countries Served" suffix="+" />
        </div>
      </section>

      {/* Testimonials */}
      <motion.section
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-50px' }}
        className="max-w-7xl mx-auto px-4 py-16"
      >
        <h2 className={`text-3xl font-bold text-center mb-12 transition-colors duration-700 ${
          theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
        }`}>
          What Our Enterprise Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <motion.div key={t.id} variants={fadeInUp}>
              <TestimonialCard {...t} />
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* CTA */}
      <motion.section
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4 py-16 text-center"
      >
        <div className={`rounded-2xl p-8 md:p-12 transition-colors duration-700 ${
          theme === 'light'
            ? 'bg-linear-to-br from-signal-blue/5 to-ice-tint'
            : 'bg-linear-to-br from-deep-navy/50 to-[rgba(0,7,39,0.92)]'
        }`}>
          <h2 className={`text-3xl font-bold mb-4 transition-colors duration-700 ${
            theme === 'light' ? 'text-deep-navy' : 'text-ice-tint'
          }`}>
            Ready to transform your business?
          </h2>
          <p className={`max-w-xl mx-auto mb-6 transition-colors duration-700 ${
            theme === 'light' ? 'text-gray-600' : 'text-gray-300'
          }`}>
            Join the 500+ enterprises that trust Coginsyst to deliver their technology transformation.
          </p>
          <Link to="/contact"><Button variant="primary">Speak with an expert</Button></Link>
        </div>
      </motion.section>
    </>
  );
}