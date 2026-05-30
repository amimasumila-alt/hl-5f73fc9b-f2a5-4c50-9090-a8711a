import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Lock, Play, CheckCircle, ChevronRight, BookOpen, Clock, Star } from 'lucide-react';
import { modules, lessons } from '../data/seeds';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import type { Module, Lesson } from '../types';

/* ── MODULE CARD ─────────────────────────────────────────────────── */
function ModuleCard({
  mod,
  moduleLessons,
  isSelected,
  onClick,
}: {
  mod: Module;
  moduleLessons: Lesson[];
  isSelected: boolean;
  onClick: () => void;
}) {
  const freeCount  = moduleLessons.filter(l => !l.is_locked).length;
  const progress   = mod.is_premium ? 0 : Math.round((freeCount / (moduleLessons.length || 1)) * 40);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      onClick={onClick}
      className={`cursor-pointer rounded-xl border p-5 transition-all duration-300 ${
        isSelected
          ? 'border-[rgba(197,162,62,0.40)] bg-[rgba(197,162,62,0.06)] shadow-[0_0_20px_rgba(197,162,62,0.08)]'
          : 'border-[#1F1F2E] bg-[#111118] hover:border-[rgba(197,162,62,0.20)] hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[#3A3A4A]">
            {mod.order < 10 ? `0${mod.order}` : mod.order}
          </span>
          {mod.is_premium ? (
            <Lock size={13} className="text-[#C5A23E]" />
          ) : (
            <Star size={13} className="text-[#00FF9F]" />
          )}
        </div>
        <Badge variant={mod.is_premium ? 'gold' : 'green'} className="text-[10px]">
          {mod.is_premium ? 'Premium' : 'Free'}
        </Badge>
      </div>

      <h3 className={`font-display font-bold text-sm mb-2 leading-tight ${isSelected ? 'text-[#C5A23E]' : 'text-[#E8E6E3]'}`}>
        {mod.title}
      </h3>

      <p className="text-xs text-[#3A3A4A] leading-relaxed mb-4 line-clamp-2">
        {mod.description}
      </p>

      <div className="flex items-center justify-between text-[10px] font-mono text-[#3A3A4A] mb-3">
        <span>{moduleLessons.length} lessons</span>
        <span>{progress}% complete</span>
      </div>

      {/* Progress bar */}
      <div className="h-0.5 bg-[#1F1F2E] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${progress}%`,
            background: mod.is_premium ? '#C5A23E' : '#00FF9F',
          }}
        />
      </div>
    </motion.div>
  );
}

/* ── LESSON ROW ──────────────────────────────────────────────────── */
function LessonRow({
  lesson,
  index,
  onSelect,
}: {
  lesson: Lesson;
  index: number;
  onSelect: () => void;
}) {
  return (
    <div
      className={`flex items-center gap-4 p-4 rounded-lg border transition-all duration-200 ${
        lesson.is_locked
          ? 'border-[#1F1F2E] bg-[#0A0A12] cursor-not-allowed opacity-60'
          : 'border-[#1F1F2E] bg-[#111118] hover:border-[rgba(197,162,62,0.20)] cursor-pointer hover:bg-[#1A1A25]'
      }`}
      onClick={lesson.is_locked ? undefined : onSelect}
      role={lesson.is_locked ? undefined : 'button'}
      tabIndex={lesson.is_locked ? -1 : 0}
      onKeyDown={e => { if (!lesson.is_locked && (e.key === 'Enter' || e.key === ' ')) onSelect(); }}
      aria-label={lesson.is_locked ? `${lesson.title} — Premium locked` : `Open lesson: ${lesson.title}`}
    >
      <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 bg-[#0A0A12] border border-[#1F1F2E]">
        {lesson.is_locked ? (
          <Lock size={14} className="text-[#3A3A4A]" />
        ) : (
          <Play size={14} className="text-[#C5A23E]" />
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="font-medium text-sm text-[#E8E6E3] truncate">{lesson.title}</div>
        <div className="flex items-center gap-3 mt-0.5">
          <span className="text-[10px] font-mono text-[#3A3A4A]">Lesson {index + 1}</span>
          {lesson.duration && (
            <span className="text-[10px] font-mono text-[#3A3A4A] flex items-center gap-1">
              <Clock size={9} />{lesson.duration} min
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        {lesson.is_locked ? (
          <Badge variant="gold" className="text-[10px]">Premium</Badge>
        ) : (
          <ChevronRight size={16} className="text-[#3A3A4A]" />
        )}
      </div>
    </div>
  );
}

/* ── LESSON VIEWER ───────────────────────────────────────────────── */
function LessonViewer({ lesson, onClose }: { lesson: Lesson; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.4 }}
      className="fixed inset-0 z-50 bg-[#050505] overflow-auto"
    >
      {/* Header */}
      <div className="sticky top-0 bg-[rgba(5,5,5,0.95)] backdrop-blur border-b border-[#1F1F2E] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="text-[#6B6B7B] hover:text-[#E8E6E3] transition-colors p-1"
            aria-label="Close lesson"
          >
            ← Back
          </button>
          <span className="text-[#1F1F2E]">|</span>
          <span className="font-display font-semibold text-[#E8E6E3] text-sm">{lesson.title}</span>
        </div>
        <Badge variant="green">
          <CheckCircle size={10} /> In Progress
        </Badge>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Video placeholder */}
        <div className="aspect-video rounded-xl border border-[#1F1F2E] bg-[#0A0A12] flex items-center justify-center mb-8 relative overflow-hidden">
          <div className="absolute inset-0" style={{
            background: 'linear-gradient(135deg, #0A0A12 0%, #111118 50%, #0A0A12 100%)',
          }} />
          <div className="relative text-center">
            <div className="w-16 h-16 rounded-full border border-[rgba(197,162,62,0.4)] bg-[rgba(197,162,62,0.08)] flex items-center justify-center mx-auto mb-4 animate-gold-pulse">
              <Play size={24} className="text-[#C5A23E] ml-1" />
            </div>
            <p className="text-[#3A3A4A] text-sm font-mono">Video content available for Strategist & Architect members</p>
          </div>
        </div>

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <h1 className="font-display text-3xl font-bold text-[#E8E6E3] mb-4">{lesson.title}</h1>
          <div className="flex items-center gap-4 mb-8 text-xs font-mono text-[#3A3A4A]">
            {lesson.duration && <span className="flex items-center gap-1"><Clock size={11} />{lesson.duration} min</span>}
            <Badge variant="green" className="text-[10px]">Free Lesson</Badge>
          </div>

          <div className="rounded-xl border border-[rgba(197,162,62,0.10)] bg-[rgba(197,162,62,0.04)] p-6 mb-8">
            <p className="text-[#6B6B7B] text-sm leading-relaxed">
              <strong className="text-[#C5A23E]">Key Concept:</strong>{' '}
              This lesson covers foundational concepts that form the bedrock of the SB TRADEX methodology. 
              Understanding these principles is essential before advancing to premium signal analysis.
            </p>
          </div>

          <div className="space-y-4 text-[#6B6B7B] leading-relaxed">
            <p>
              Every professional trader understands that the market is simply a mechanism for price discovery — 
              a continuous auction where buyers and sellers express their views on value. Before placing a single trade, 
              you must understand the forces that drive price.
            </p>
            <p>
              Supply and demand remain the most fundamental forces. When more buyers than sellers exist at a given price, 
              price rises. When sellers dominate, price falls. Everything else — indicators, patterns, news — is noise 
              layered over this simple truth.
            </p>
            <h2 className="font-display font-bold text-[#E8E6E3] text-xl mt-8 mb-4">The Three-Layer Analysis Framework</h2>
            <p>
              The SB TRADEX methodology begins with a three-layer approach to every market decision:
            </p>
            <ol className="list-decimal list-inside space-y-2 ml-4">
              <li><strong className="text-[#E8E6E3]">Macro Context</strong> — What is the fundamental backdrop? Interest rates, economic data, geopolitical factors.</li>
              <li><strong className="text-[#E8E6E3]">Technical Structure</strong> — Where is price relative to key levels? What is the trend on higher timeframes?</li>
              <li><strong className="text-[#E8E6E3]">Entry Precision</strong> — What is the optimal entry point that maximizes reward relative to risk?</li>
            </ol>
            <p>
              Only when all three layers align does a high-conviction signal emerge. This is the discipline that 
              separates the 87% win rate from random trading.
            </p>
          </div>
        </div>

        {/* Navigation */}
        <div className="mt-12 flex items-center justify-between border-t border-[#1F1F2E] pt-6">
          <Button variant="muted" onClick={onClose}>← Back to Academy</Button>
          <Button variant="gold">Next Lesson →</Button>
        </div>
      </div>
    </motion.div>
  );
}

/* ── PAGE ────────────────────────────────────────────────────────── */
export const AcademyPage: React.FC = () => {
  const [selectedModule, setSelectedModule] = useState<Module>(modules[0]);
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const moduleLessons = lessons.filter(l => l.module_id === selectedModule.id);

  return (
    <>
      <div className="flex-1 overflow-auto">
        {/* Sub-header */}
        <div className="border-b border-[#1F1F2E] bg-[#0A0A12] px-6 py-3 flex items-center gap-2">
          <BookOpen size={15} className="text-[#C5A23E]" />
          <span className="text-xs uppercase tracking-[0.3em] text-[#C5A23E] font-mono">The Architect's Library</span>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-3 border-b border-[#1F1F2E] bg-[#0A0A12]">
          {[
            { label: 'Total Modules', value: String(modules.length) },
            { label: 'Total Lessons', value: String(lessons.length) + '+' },
            { label: 'Free Lessons', value: String(lessons.filter(l => !l.is_locked).length) },
          ].map((s, i) => (
            <div key={s.label} className={`px-6 py-4 text-center ${i < 2 ? 'border-r border-[#1F1F2E]' : ''}`}>
              <div className="font-display font-bold text-lg text-[#C5A23E]">{s.value}</div>
              <div className="text-[10px] text-[#3A3A4A] font-mono mt-0.5">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="p-6 grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Module list — 2 cols */}
          <div className="lg:col-span-2">
            <h2 className="font-display font-semibold text-[#E8E6E3] mb-4 text-sm uppercase tracking-[0.1em]">
              Modules
            </h2>
            <div className="flex flex-col gap-3">
              {modules.map(mod => (
                <ModuleCard
                  key={mod.id}
                  mod={mod}
                  moduleLessons={lessons.filter(l => l.module_id === mod.id)}
                  isSelected={selectedModule.id === mod.id}
                  onClick={() => setSelectedModule(mod)}
                />
              ))}
            </div>
          </div>

          {/* Lesson list — 3 cols */}
          <div className="lg:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="font-display font-semibold text-[#E8E6E3] text-sm uppercase tracking-[0.1em]">
                  {selectedModule.title}
                </h2>
                <p className="text-xs text-[#3A3A4A] font-mono mt-1">{selectedModule.description}</p>
              </div>
              {selectedModule.is_premium && (
                <Link to="/signup">
                  <Button variant="gold" size="sm" icon={<Lock size={12} />}>Unlock Premium</Button>
                </Link>
              )}
            </div>

            {moduleLessons.length === 0 ? (
              <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] p-8 text-center">
                <Lock size={24} className="text-[#3A3A4A] mx-auto mb-3" />
                <p className="text-[#3A3A4A] text-sm font-mono">Lessons coming soon</p>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                {moduleLessons.map((lesson, i) => (
                  <LessonRow
                    key={lesson.id}
                    lesson={lesson}
                    index={i}
                    onSelect={() => setSelectedLesson(lesson)}
                  />
                ))}
              </div>
            )}

            {/* Premium upsell */}
            {selectedModule.is_premium && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-6 rounded-xl border border-[rgba(197,162,62,0.20)] bg-[rgba(197,162,62,0.04)] p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[rgba(197,162,62,0.10)] flex items-center justify-center flex-shrink-0">
                    <Lock size={18} className="text-[#C5A23E]" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-[#E8E6E3] mb-2">Premium Module</h3>
                    <p className="text-xs text-[#6B6B7B] leading-relaxed mb-4">
                      This module is available to Strategist and Architect members. 
                      Unlock full access to all {modules.filter(m => m.is_premium).length} premium modules 
                      and advanced signal frameworks.
                    </p>
                    <Link to="/signup">
                      <Button variant="gold" size="sm">Upgrade Membership</Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Lesson viewer overlay */}
      <AnimatePresence>
        {selectedLesson && (
          <LessonViewer lesson={selectedLesson} onClose={() => setSelectedLesson(null)} />
        )}
      </AnimatePresence>
    </>
  );
};
