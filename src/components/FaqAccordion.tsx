import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export interface FaqItem {
  id?: string;
  question: string;
  answer: string;
}

interface FaqAccordionProps {
  items: FaqItem[];
}

export function FaqAccordion({ items }: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-purple-100 dark:divide-purple-800/50 rounded-3xl bg-white dark:bg-[#1F143A] border border-purple-100/90 dark:border-purple-800/45 rsb-card-shadow overflow-hidden">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `faq-panel-${item.id ?? idx}`;
        const btnId = `faq-btn-${item.id ?? idx}`;
        return (
          <div key={item.id ?? item.question}>
            <button
              id={btnId}
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#FAF5FF]/70 dark:hover:bg-purple-900/20 transition-colors cursor-pointer"
            >
              <span className="text-base font-bold text-[#1E1038] dark:text-white">
                {item.question}
              </span>
              <ChevronDown
                size={19}
                className={`text-[#6D28D9] dark:text-[#EC4899] shrink-0 transition-transform duration-150 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                className="px-6 pb-5 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-purple-100/80"
              >
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
