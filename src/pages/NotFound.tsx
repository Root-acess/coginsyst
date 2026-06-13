import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-lg"
      >
        <h1 className="text-6xl font-bold text-deep-navy mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">This page doesn't exist. But our systems are still running.</p>
        <Link to="/"><Button variant="primary">Go home</Button></Link>
      </motion.div>
    </div>
  );
}