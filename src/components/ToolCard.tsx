import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getCategoryById, type HRToolMeta } from '../data/tools';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: HRToolMeta;
}

export function ToolCard({ tool }: ToolCardProps) {
  const primaryCategory = getCategoryById(tool.primaryCategory);

  return (
    <Link
      to={tool.path}
      className="group bg-white dark:bg-[#131C35] rounded-2xl border border-slate-200/80 dark:border-slate-800 p-6 hover:border-[#3157D5]/55 dark:hover:border-[#6C8EFF]/60 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#101B3D]/[0.05] dark:hover:shadow-black/30 transition-all duration-200 flex flex-col justify-between"
    >
      <div>
        <div className="w-11 h-11 rounded-xl bg-[#F7F8FC] dark:bg-[#0C1224] border border-slate-200/70 dark:border-slate-800 text-[#3157D5] dark:text-[#7C9BFF] flex items-center justify-center mb-4 group-hover:bg-[#3157D5] group-hover:text-white group-hover:border-[#3157D5] transition-colors duration-200">
          <ToolIcon name={tool.iconName} className="w-5 h-5" />
        </div>
        <p className="text-xs font-medium text-[#68738A] dark:text-slate-400 mb-1.5">
          {primaryCategory?.name}
        </p>
        <h3 className="text-base sm:text-[17px] font-bold text-[#101B3D] dark:text-white group-hover:text-[#3157D5] dark:group-hover:text-[#7C9BFF] transition-colors leading-snug">
          {tool.name}
        </h3>
        <p className="mt-2 text-sm text-[#68738A] dark:text-slate-400 leading-relaxed line-clamp-2">
          {tool.shortDescription}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/90 flex items-center justify-between text-xs font-semibold text-[#3157D5] dark:text-[#7C9BFF]">
        <span>Open Tool</span>
        <ArrowRight
          className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
