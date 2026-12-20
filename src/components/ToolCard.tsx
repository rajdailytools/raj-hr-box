import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { getCategoryById, type HRToolMeta } from '../data/tools';
import { useSavedTools } from '../hooks/useSavedTools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: HRToolMeta;
}

export function ToolCard({ tool }: ToolCardProps) {
  const primaryCategory = getCategoryById(tool.primaryCategory);
  const { isSaved, toggleSaved } = useSavedTools();
  const saved = isSaved(tool.slug);

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaved(tool.slug);
  };

  return (
    <Link
      to={tool.path}
      className="group relative hr-glass-card rounded-2xl p-5 sm:p-6 hover:border-[#22D3EE]/70 dark:hover:border-[#22D3EE]/70 hover:-translate-y-1 hover:shadow-[0_14px_34px_-10px_rgba(20,184,166,0.3)] transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-4">
          <div className="w-11 h-11 rounded-xl bg-[#0F766E]/10 dark:bg-[#031B19]/75 border border-[#0F766E]/20 dark:border-[#14B8A6]/35 text-[#0F766E] dark:text-[#22D3EE] flex items-center justify-center group-hover:bg-gradient-to-br group-hover:from-[#14B8A6] group-hover:to-[#0F766E] group-hover:text-white group-hover:border-[#22D3EE] group-hover:shadow-[0_0_16px_rgba(20,184,166,0.45)] transition-all duration-200">
            <ToolIcon name={tool.iconName} className="w-5 h-5" />
          </div>
          <button
            type="button"
            onClick={handleToggleFavorite}
            aria-label={saved ? `Remove ${tool.name} from saved tools` : `Save ${tool.name} to favorites`}
            aria-pressed={saved}
            className={`p-2 rounded-lg border transition-all ${
              saved
                ? 'bg-[#F97316]/15 border-[#F97316]/50 text-[#F97316]'
                : 'border-transparent text-[#0F766E]/55 dark:text-[#B8D7D1]/60 hover:text-[#F97316] hover:bg-[#F97316]/10'
            }`}
          >
            <Heart className={`w-4 h-4 ${saved ? 'fill-[#F97316]' : ''}`} aria-hidden="true" />
          </button>
        </div>

        <p className="text-xs font-medium text-[#0F766E] dark:text-[#D6A84F] mb-1">
          {primaryCategory?.name}
        </p>
        <h3 className="text-base sm:text-[17px] font-bold text-[#062F2C] dark:text-white group-hover:text-[#0F766E] dark:group-hover:text-[#22D3EE] transition-colors leading-snug">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm text-[#0F2E2B]/75 dark:text-[#B8D7D1]/85 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-3.5 border-t border-[#0F766E]/15 dark:border-[#14B8A6]/20 flex items-center justify-between text-xs font-semibold text-[#0F766E] dark:text-[#22D3EE]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
