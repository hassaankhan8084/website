import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { toolsList, Tool } from '../data/tools';

interface RelatedToolsProps {
  currentSlug: string;
  maxTools?: number;
}

export default function RelatedTools({ currentSlug, maxTools = 4 }: RelatedToolsProps) {
  const currentTool = toolsList.find(t => t.slug === currentSlug);
  const currentCategory = currentTool?.category;

  const relatedTools: Tool[] = [];
  
  // Same category first
  toolsList
    .filter(t => t.slug !== currentSlug && t.ready && t.category === currentCategory)
    .forEach(t => relatedTools.push(t));
  
  // Other live tools
  toolsList
    .filter(t => t.slug !== currentSlug && t.ready && t.category !== currentCategory)
    .forEach(t => relatedTools.push(t));
  
  // Coming soon tools
  toolsList
    .filter(t => t.slug !== currentSlug && !t.ready)
    .slice(0, maxTools - relatedTools.length)
    .forEach(t => relatedTools.push(t));

  const displayTools = relatedTools.slice(0, maxTools);

  if (displayTools.length === 0) return null;

  return (
    <div className="glass-card p-6 sm:p-8">
      <div className="flex items-center gap-2 mb-5">
        <Sparkles className="w-5 h-5 text-[#FF9500]" />
        <h3 className="font-semibold text-[#1D1D1F]">You Might Also Need...</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {displayTools.map(tool => (
          <Link
            key={tool.slug}
            to={tool.ready ? `/${tool.slug}` : '#'}
            className={`flex items-center gap-3 p-4 bg-white/50 rounded-2xl border border-gray-200/50 hover:bg-white hover:shadow-md apple-spring apple-press ${!tool.ready ? 'opacity-60' : ''}`}
          >
            <div className="w-11 h-11 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center text-xl flex-shrink-0">
              {tool.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[14px] font-semibold text-[#1D1D1F] truncate">{tool.name}</p>
              <p className="text-[12px] text-[#6E6E73] truncate">{tool.shortDesc}</p>
            </div>
            {tool.ready ? (
              <ArrowRight className="w-4 h-4 text-[#0071E3] flex-shrink-0" />
            ) : (
              <span className="text-[9px] text-[#86868B] font-medium bg-gray-100 px-2 py-0.5 rounded-full flex-shrink-0">SOON</span>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-5 pt-5 border-t border-gray-200/50 text-center">
        <Link 
          to="/#all-tools" 
          className="inline-flex items-center gap-1 text-[14px] font-semibold text-[#0071E3] hover:text-[#0077ED] apple-spring"
        >
          Browse All {toolsList.length}+ Tools <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
