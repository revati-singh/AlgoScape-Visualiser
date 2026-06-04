// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { ArrowRight, Weight, RotateCcw, Trash2, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';

const hints = [
  { action: 'Click canvas',     result: 'Add a node' },
  { action: 'Drag from node edge',  result: 'Draw an edge' },
  { action: 'Drag node center',     result: 'Move the node' },
  { action: 'Double-click node',    result: 'Delete node + edges' },
  { action: 'Right-click node',     result: 'Delete node' },
  { action: 'Right-click edge',     result: 'Delete edge' },
  { action: 'Click weight label',   result: 'Edit weight' },
];

export default function GraphToolbar({
  directed, onDirectedChange,
  weighted, onWeightedChange,
  onClear, onLoadSample,
}) {
  return (
    <TooltipProvider delayDuration={300}>
      <div className="flex items-center gap-1 px-2 py-1.5 bg-card border-b border-border flex-wrap">

        {/* Graph type toggles */}
        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => onDirectedChange(!directed)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
                directed
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <ArrowRight className="w-3.5 h-3.5" />
              Directed
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom"><p className="text-xs">Toggle directed edges</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <button
              onClick={() => onWeightedChange(!weighted)}
              className={cn(
                "flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all",
                weighted
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <Weight className="w-3.5 h-3.5" />
              Weighted
            </button>
          </TooltipTrigger>
          <TooltipContent side="bottom"><p className="text-xs">Toggle edge weights</p></TooltipContent>
        </Tooltip>

        {/* Replaced Missing Separator Component with a Tailwind Native Line */}
        <div className="w-px h-5 bg-border mx-0.5" />

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="sm" onClick={onLoadSample} className="text-xs text-muted-foreground h-7">
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Sample
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom"><p className="text-xs">Load sample graph</p></TooltipContent>
        </Tooltip>

        <Tooltip>
          <TooltipTrigger asChild>
            <Button variant="ghost" size="sm" onClick={onClear}
              className="text-xs text-muted-foreground hover:text-destructive h-7">
              <Trash2 className="w-3.5 h-3.5 mr-1" />
              Clear
            </Button>
          </TooltipTrigger>
          <TooltipContent side="bottom"><p className="text-xs">Clear graph</p></TooltipContent>
        </Tooltip>

        {/* Replaced Missing Separator Component with a Tailwind Native Line */}
        <div className="w-px h-5 bg-border mx-0.5" />

        {/* Controls hint popover */}
        <Popover>
          <PopoverTrigger asChild>
            <button className="flex items-center gap-1.5 px-2 py-1.5 rounded-md text-xs text-muted-foreground hover:text-foreground hover:bg-secondary transition-all">
              <Info className="w-3.5 h-3.5" />
              Controls
            </button>
          </PopoverTrigger>
          <PopoverContent side="bottom" align="end" className="w-72 p-3">
            <p className="text-xs font-semibold text-foreground mb-2">Graph Builder Controls</p>
            <div className="space-y-1.5">
              {hints.map(h => (
                <div key={h.action} className="flex items-center justify-between gap-4">
                  <span className="text-[11px] font-mono text-primary bg-primary/10 px-1.5 py-0.5 rounded whitespace-nowrap">
                    {h.action}
                  </span>
                  <span className="text-[11px] text-muted-foreground text-right">{h.result}</span>
                </div>
              ))}
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </TooltipProvider>
  );
}