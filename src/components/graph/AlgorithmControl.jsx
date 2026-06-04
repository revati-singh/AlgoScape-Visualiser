import React from 'react';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import {
  Play, Pause, SkipForward, SkipBack, RotateCcw, Zap, Gauge
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { getAlgorithmById } from '@/lib/algorithmData';

const SPEED_PRESETS = [
  { label: '0.5×', ms: 1400 },
  { label: '1×',   ms: 700  },
  { label: '2×',   ms: 350  },
  { label: '4×',   ms: 120  },
];

export default function AlgorithmControls({
  algorithmId, nodes, steps,
  currentStepIndex, isPlaying, speed,
  startNode, endNode,
  onStartNodeChange, onEndNodeChange,
  onPlay, onPause, onStep, onStepBack, onReset,
  onSpeedChange, onRun,
}) {
  const algo = getAlgorithmById(algorithmId);
  if (!algo) return null;

  const hasSteps = steps.length > 0;
  const isLastStep = currentStepIndex >= steps.length - 1;

  return (
    <div className="bg-card border-t border-border p-3 space-y-3">
      {/* Node Selection */}
      <div className="flex items-center gap-3 flex-wrap">
        {algo.requiresStart && (
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted-foreground whitespace-nowrap">Start</label>
            <Select value={startNode || ''} onValueChange={onStartNodeChange}>
              <SelectTrigger className="w-20 h-8 text-xs">
                <SelectValue placeholder="Node" />
              </SelectTrigger>
              <SelectContent>
                {nodes.map(n => (
                  <SelectItem key={n.id} value={n.id}>{n.id}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        {algo.requiresEnd && (
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted-foreground whitespace-nowrap">End</label>
            <Select value={endNode || ''} onValueChange={onEndNodeChange}>
              <SelectTrigger className="w-20 h-8 text-xs">
                <SelectValue placeholder="Node" />
              </SelectTrigger>
              <SelectContent>
                {nodes.map(n => (
                  <SelectItem key={n.id} value={n.id}>{n.id}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}

        <Button size="sm" onClick={onRun} className="h-8 text-xs bg-primary hover:bg-primary/80">
          <Zap className="w-3.5 h-3.5 mr-1" />
          Run {algo.shortName}
        </Button>

        {hasSteps && (
          <Badge variant="outline" className="text-[10px] font-mono">
            Step {currentStepIndex + 1} / {steps.length}
          </Badge>
        )}
      </div>

      {/* Playback Controls */}
      {hasSteps && (
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 bg-secondary/50 rounded-lg p-0.5">
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onStepBack}
              disabled={currentStepIndex <= 0}>
              <SkipBack className="w-3.5 h-3.5" />
            </Button>
            {isPlaying ? (
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onPause}>
                <Pause className="w-3.5 h-3.5" />
              </Button>
            ) : (
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onPlay}
                disabled={isLastStep}>
                <Play className="w-3.5 h-3.5" />
              </Button>
            )}
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onStep}
              disabled={isLastStep}>
              <SkipForward className="w-3.5 h-3.5" />
            </Button>
            <Button variant="ghost" size="icon" className="h-7 w-7" onClick={onReset}>
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>

          <div className="flex items-center gap-1.5 ml-2">
            <Gauge className="w-3.5 h-3.5 text-muted-foreground flex-shrink-0" />
            <div className="flex items-center gap-0.5 bg-secondary/50 rounded-lg p-0.5">
              {SPEED_PRESETS.map(p => (
                <button
                  key={p.label}
                  onClick={() => onSpeedChange(p.ms)}
                  className={cn(
                    "px-2 py-1 rounded-md text-[10px] font-semibold transition-all",
                    speed === p.ms
                      ? "bg-primary/20 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  {p.label}
                </button>
              ))}
            </div>
            <Slider
              value={[speed]}
              min={80}
              max={1800}
              step={20}
              onValueChange={([v]) => onSpeedChange(v)}
              className="w-20"
            />
          </div>
        </div>
      )}

      {/* Step Description */}
      {hasSteps && steps[currentStepIndex] && (
        <div className="bg-secondary/50 rounded-lg px-3 py-2">
          <p className="text-xs text-foreground font-mono leading-relaxed">
            {steps[currentStepIndex].description}
          </p>
        </div>
      )}
    </div>
  );
}