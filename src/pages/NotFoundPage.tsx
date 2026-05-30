import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Monogram } from '../components/visuals/Monogram';
import { Button } from '../components/ui/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-md"
      >
        <Monogram size={64} className="mx-auto mb-8 opacity-40" />
        <div className="font-mono text-[120px] font-bold leading-none text-[#1F1F2E] mb-4">
          404
        </div>
        <h1 className="font-display text-2xl font-bold text-[#E8E6E3] mb-4">Page Not Found</h1>
        <p className="text-[#3A3A4A] text-sm font-mono leading-relaxed mb-8">
          This page doesn't exist or you don't have access. Even our 404 looks expensive.
        </p>
        <Link to="/">
          <Button variant="gold" icon={<ArrowRight size={16} />} iconPosition="right">
            Return to Platform
          </Button>
        </Link>
      </motion.div>
    </div>
  );
};
