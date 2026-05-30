import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Analysis } from '../../types';
import { formatDate } from '../../utils/formatters';
import { Badge } from '../ui/Badge';

interface AnalysisCardProps {
  analysis: Analysis;
  index?: number;
}

export const AnalysisCard: React.FC<AnalysisCardProps> = ({ analysis, index = 0 }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group rounded-xl border border-[#1F1F2E] bg-[#111118] p-6 hover:border-[rgba(197,162,62,0.25)] hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
    >
      {/* Tags */}
      {analysis.tags && (
        <div className="flex flex-wrap gap-2 mb-4">
          {analysis.tags.map(tag => (
            <Badge key={tag} variant="muted" className="text-[10px]">{tag}</Badge>
          ))}
        </div>
      )}

      {/* Title */}
      <h3 className="font-display font-bold text-[#E8E6E3] text-lg mb-3 leading-tight group-hover:text-[#C5A23E] transition-colors duration-200">
        {analysis.title}
      </h3>

      {/* Excerpt */}
      <p className="text-[#6B6B7B] text-sm leading-relaxed mb-6 line-clamp-3">
        {analysis.excerpt}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 text-xs text-[#3A3A4A] font-mono">
            <Clock size={11} />
            {formatDate(analysis.created_at)}
          </div>
          {analysis.read_time && (
            <div className="text-xs text-[#3A3A4A] font-mono">
              {analysis.read_time} min read
            </div>
          )}
        </div>

        <Link
          to={`/academy`}
          className="flex items-center gap-1 text-xs text-[#C5A23E] opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-medium"
          aria-label={`Read ${analysis.title}`}
        >
          Read <ArrowRight size={12} />
        </Link>
      </div>

      {/* Bottom gold accent */}
      <div className="mt-4 h-px bg-gradient-to-r from-transparent via-[rgba(197,162,62,0.15)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </motion.article>
  );
};
