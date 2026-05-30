import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { cn } from '../../utils/cn';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

function AccordionRow({ item, index }: { item: AccordionItem; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <div className={cn(
      'border-b border-[#1F1F2E] last:border-0 transition-all duration-200',
      open && 'bg-[rgba(197,162,62,0.03)]'
    )}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-5 px-6 text-left group"
        aria-expanded={open}
      >
        <span className={cn(
          'font-display font-semibold text-sm md:text-base transition-colors duration-200',
          open ? 'text-[#C5A23E]' : 'text-[#E8E6E3] group-hover:text-[#C5A23E]'
        )}>
          {index + 1 < 10 ? `0${index + 1}` : index + 1}. {item.question}
        </span>
        <span className={cn(
          'flex-shrink-0 w-6 h-6 flex items-center justify-center rounded-full border transition-all duration-200',
          open
            ? 'border-[rgba(197,162,62,0.4)] text-[#C5A23E] bg-[rgba(197,162,62,0.08)] rotate-45'
            : 'border-[#1F1F2E] text-[#6B6B7B] group-hover:border-[rgba(197,162,62,0.3)]'
        )}>
          <Plus size={12} />
        </span>
      </button>

      <div className={cn(
        'overflow-hidden transition-all duration-300',
        open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
      )}>
        <p className="text-[#6B6B7B] text-sm leading-relaxed px-6 pb-5">
          {item.answer}
        </p>
      </div>
    </div>
  );
}

export const Accordion: React.FC<AccordionProps> = ({ items }) => {
  return (
    <div className="rounded-xl border border-[#1F1F2E] bg-[#111118] overflow-hidden">
      {items.map((item, i) => (
        <AccordionRow key={i} item={item} index={i} />
      ))}
    </div>
  );
};
