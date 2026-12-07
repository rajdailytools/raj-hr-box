import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { getCategoryById, searchTools, TOOL_CATEGORIES } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const results = useMemo(() => searchTools(query).slice(0, 8), [query]);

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
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#101B3D]/50 dark:bg-black/70 backdrop-blur-xs px-4 pt-16 sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search HR tools"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200 dark:border-slate-800">
          <Search className="w-5 h-5 text-[#68738A] dark:text-slate-400 shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search HR tools by name, category, or task (e.g. offer letter, attendance, CSV)..."
            className="w-full bg-transparent text-[#172033] dark:text-white placeholder:text-[#68738A] dark:placeholder:text-slate-400 text-sm sm:text-base focus:outline-none"
            aria-label="Search HR tools"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1.5 text-[#68738A] hover:text-[#172033] dark:hover:text-white rounded-md"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-2.5 py-1 text-xs font-medium text-[#68738A] dark:text-slate-400 border border-slate-200 dark:border-slate-700 rounded-md hover:text-[#172033] dark:hover:text-white whitespace-nowrap shrink-0"
          >
            Esc
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-3">
          {!query && (
            <div className="px-2 pb-3 mb-2 border-b border-slate-100 dark:border-slate-800">
              <p className="text-xs font-medium text-[#68738A] dark:text-slate-400 mb-2">
                Browse by category
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TOOL_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      navigate(`/tools?category=${cat.id}`);
                      onClose();
                    }}
                    className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] text-[#172033] dark:text-slate-200 hover:bg-[#3157D5] hover:text-white transition-colors whitespace-nowrap"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {results.length === 0 ? (
            <div className="py-10 text-center px-4">
              <p className="text-sm font-medium text-[#172033] dark:text-white">
                No HR tools matched "{query}"
              </p>
              <p className="text-xs text-[#68738A] dark:text-slate-400 mt-1">
                Try keywords like "offer", "attendance", "notice period", "shift", or "ID card".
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
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                        isSelected
                          ? 'bg-[#3157D5]/10 dark:bg-[#3157D5]/20 text-[#101B3D] dark:text-white'
                          : 'text-[#172033] dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span className="w-9 h-9 rounded-lg bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center text-[#3157D5] dark:text-[#7C9BFF] shrink-0">
                          <ToolIcon name={tool.iconName} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold truncate">{tool.name}</p>
                          <p className="text-xs text-[#68738A] dark:text-slate-400 truncate">
                            {cat?.name} · {tool.shortDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-[#3157D5] dark:text-[#7C9BFF] translate-x-0.5' : 'text-slate-400'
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

        <div className="px-4 py-2.5 bg-[#F7F8FC] dark:bg-[#0C1224] border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-[#68738A] dark:text-slate-400">
          <span>Use Up/Down arrows and Enter to open a tool</span>
          <button
            type="button"
            onClick={() => {
              navigate('/tools');
              onClose();
            }}
            className="font-medium text-[#3157D5] dark:text-[#7C9BFF] hover:underline whitespace-nowrap"
          >
            View all 18 tools
          </button>
        </div>
      </div>
    </div>
  );
}
