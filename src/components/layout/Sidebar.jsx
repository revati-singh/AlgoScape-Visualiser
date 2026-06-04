import React, { useState } from 'react';
import { ALGORITHM_CATEGORIES } from '@/lib/algorithmData';
import { cn } from '@/lib/utils';
import { GitBranch, ChevronDown, Zap, Route, Network } from 'lucide-react';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';

const categoryIcons = {
  "Traversal": Zap,
  "Shortest Path": Route,
  "Minimum Spanning Tree": Network,
};

export default function Sidebar({ selectedAlgorithm, onSelectAlgorithm, collapsed }) {
  const [openCategories, setOpenCategories] = React.useState(
    ALGORITHM_CATEGORIES.map(c => c.name)
  );

  const toggleCategory = (name) => {
    setOpenCategories(prev =>
      prev.includes(name) ? prev.filter(n => n !== name) : [...prev, name]
    );
  };

  if (collapsed) return null;

  return (
    <aside className="w-64 min-w-64 h-full bg-card border-r border-border flex flex-col overflow-hidden">
      {/* Logo */}
      <div className="p-5 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
            <GitBranch className="w-5 h-5 text-primary" />
          </div>
          <div>
            <h1 className="text-base font-semibold text-foreground tracking-tight">AlgoScape</h1>
            <p className="text-[11px] text-muted-foreground">Graph Visualizer</p>
          </div>
        </div>
      </div>

      {/* Algorithm List */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-2 mb-2">
          Algorithms
        </p>
        {ALGORITHM_CATEGORIES.map((category) => {
          const Icon = categoryIcons[category.name] || Zap;
          const isOpen = openCategories.includes(category.name);

          return (
            <Collapsible key={category.name} open={isOpen} onOpenChange={() => toggleCategory(category.name)}>
              <CollapsibleTrigger className="flex items-center justify-between w-full px-2 py-2 rounded-md text-sm font-medium text-secondary-foreground hover:bg-secondary/60 transition-colors">
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-muted-foreground" />
                  <span>{category.name}</span>
                </div>
                <ChevronDown className={cn(
                  "w-3.5 h-3.5 text-muted-foreground transition-transform",
                  isOpen && "rotate-180"
                )} />
              </CollapsibleTrigger>
              <CollapsibleContent className="ml-4 mt-0.5 space-y-0.5">
                {category.algorithms.map((algo) => (
                  <button
                    key={algo.id}
                    onClick={() => onSelectAlgorithm(algo.id)}
                    className={cn(
                      "w-full text-left px-3 py-1.5 rounded-md text-sm transition-all",
                      selectedAlgorithm === algo.id
                        ? "bg-primary/15 text-primary font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/40"
                    )}
                  >
                    {algo.shortName}
                  </button>
                ))}
              </CollapsibleContent>
            </Collapsible>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <p className="text-[10px] text-muted-foreground text-center">
          Built for CS Students
        </p>
      </div>
    </aside>
  );
}