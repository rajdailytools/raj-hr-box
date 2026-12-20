import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe, Search, X } from 'lucide-react';
import { getCategoryById, HR_TOOLS, searchTools } from '../data/tools';
import { PREMIUM_CATEGORIES } from '../data/categories15';
import { COUNTRIES } from '../data/countries';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_TERMS = ['Salary', 'Gross to Net', 'Overtime', 'Leave Accrual', 'Cost Per Hire', 'Employee Cost', 'Offer Letter'];

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query).slice(0, 8), [query]);
  const countryMatches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.shortName.toLowerCase().includes(q) ||
        c.currency.toLowerCase().includes(q)
    ).slice(0, 3);
  }, [query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[selectedIndex]) {
        e.preventDefault();
        navigate(results[selectedIndex].path);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, results, selectedIndex, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#031B19]/75 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search HR tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#062F2C] rounded-2xl border border-[#0F766E]/30 dark:border-[#14B8A6]/45 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/25">
          <Search className="w-5 h-5 text-[#0F766E] dark:text-[#22D3EE] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search salary, payroll, recruitment, attendance, or countries..."
            className="w-full bg-transparent text-[#062F2C] dark:text-white placeholder:text-[#0F2E2B]/55 dark:placeholder:text-[#B8D7D1]/60 text-sm sm:text-base focus:outline-none"
            aria-label="Search HR tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 text-[#0F766E] dark:text-[#B8D7D1] hover:text-[#22D3EE] rounded-md cursor-pointer"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-medium text-[#0F2E2B]/70 dark:text-[#B8D7D1] border border-[#0F766E]/25 dark:border-[#14B8A6]/35 rounded-md hover:border-[#22D3EE] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query && (
            <div className="px-2 pb-3 mb-2 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#D6A84F] mb-2">
                  Suggested searches
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {SUGGESTED_TERMS.map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-2.5 py-1 text-xs font-semibold rounded-full bg-[#14B8A6]/15 text-[#062F2C] dark:text-[#22D3EE] hover:bg-[#14B8A6] hover:text-white transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#0F766E] dark:text-[#D6A84F] mb-2">
                  Browse by category (15)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {PREMIUM_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => {
                        navigate(cat.path);
                        onClose();
                      }}
                      className="px-2.5 py-1 text-xs font-medium rounded-lg bg-[#F0F7F5] dark:bg-[#031B19]/80 text-[#062F2C] dark:text-[#B8D7D1] hover:bg-[#14B8A6] hover:text-white transition-colors whitespace-nowrap cursor-pointer"
                    >
                      {cat.shortName}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {countryMatches.length > 0 && (
            <div className="px-2 pb-3 mb-2 border-b border-[#0F766E]/15 dark:border-[#14B8A6]/20">
              <p className="text-xs font-semibold text-[#0F766E] dark:text-[#22D3EE] mb-1.5 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Country HR Hubs</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {countryMatches.map((c) => (
                  <button
                    key={c.slug}
                    type="button"
                    onClick={() => {
                      navigate(c.path);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#14B8A6]/15 text-[#062F2C] dark:text-[#22D3EE] text-xs font-semibold hover:bg-[#14B8A6] hover:text-white transition-colors cursor-pointer"
                  >
                    <span>{c.flag}</span>
                    <span>{c.name} ({c.currency})</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-10 text-center px-4">
              <p className="text-sm font-medium text-[#062F2C] dark:text-white">
                No HR tools matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 mt-1">
                Try keywords like &ldquo;salary&rdquo;, &ldquo;overtime&rdquo;, &ldquo;offer&rdquo;, &ldquo;attendance&rdquo;, or &ldquo;cost per hire&rdquo;.
              </p>
            </div>
          ) : (
            <ul className="space-y-1" role="listbox">
              {results.map((tool, index) => {
                const cat = getCategoryById(tool.primaryCategory);
                const isSelected = index === selectedIndex;
                return (
                  <li key={tool.slug} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => {
                        navigate(tool.path);
                        onClose();
                      }}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#14B8A6]/20 text-[#062F2C] dark:text-white'
                          : 'text-[#062F2C] dark:text-[#B8D7D1] hover:bg-[#14B8A6]/10'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-[#0F766E]/10 dark:bg-[#031B19] border border-[#0F766E]/20 dark:border-[#14B8A6]/35 flex items-center justify-center text-[#0F766E] dark:text-[#22D3EE] shrink-0">
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{tool.name}</p>
                          <p className="text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/75 truncate">
                            {cat?.name} · {tool.shortDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-[#22D3EE] translate-x-0.5' : 'text-[#0F766E]/50'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 py-2.5 bg-[#F0F7F5] dark:bg-[#031B19] border-t border-[#0F766E]/15 dark:border-[#14B8A6]/25 flex items-center justify-between text-xs text-[#0F2E2B]/70 dark:text-[#B8D7D1]/80">
          <span>Use Up/Down arrows and Enter to open a tool</span>
          <button
            type="button"
            onClick={() => {
              navigate('/tools');
              onClose();
            }}
            className="font-semibold text-[#0F766E] dark:text-[#D6A84F] hover:underline whitespace-nowrap cursor-pointer"
          >
            View all {HR_TOOLS.length} tools
          </button>
        </div>
      </div>
    </div>
  );
}
