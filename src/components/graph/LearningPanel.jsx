import React from 'react';
import { getAlgorithmById } from '@/lib/algorithmData';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Clock, HardDrive, BookOpen, Code, ListOrdered, Terminal } from 'lucide-react';
import CppHighlight from '@/components/graph/CppHighlight';

export default function LearningPanel({ algorithmId }) {
  const algo = getAlgorithmById(algorithmId);

  if (!algo) {
    return (
      <div className="h-full flex items-center justify-center p-8">
        <div className="text-center space-y-3">
          <div className="w-16 h-16 rounded-2xl bg-secondary/50 flex items-center justify-center mx-auto">
            <BookOpen className="w-7 h-7 text-muted-foreground" />
          </div>
          <div>
            <p className="text-sm font-medium text-foreground">Select an Algorithm</p>
            <p className="text-xs text-muted-foreground mt-1">
              Choose an algorithm from the sidebar to learn about it
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <Badge variant="outline" className="text-[10px] mb-2">{algo.category}</Badge>
        <h2 className="text-lg font-semibold text-foreground">{algo.name}</h2>
        <div className="flex items-center gap-3 mt-2">
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3 text-primary" />
            <span className="text-[11px] font-mono text-muted-foreground">{algo.timeComplexity}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <HardDrive className="w-3 h-3 text-accent" />
            <span className="text-[11px] font-mono text-muted-foreground">{algo.spaceComplexity}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <Tabs defaultValue="overview" className="flex-1 flex flex-col min-h-0">
        <TabsList className="bg-secondary/30 mx-4 mt-3 flex-shrink-0 grid grid-cols-4">
          <TabsTrigger value="overview" className="text-xs gap-1">
            <BookOpen className="w-3 h-3" /> Overview
          </TabsTrigger>
          <TabsTrigger value="pseudocode" className="text-xs gap-1">
            <Code className="w-3 h-3" /> Pseudo
          </TabsTrigger>
          <TabsTrigger value="cpp" className="text-xs gap-1">
            <Terminal className="w-3 h-3" /> C++
          </TabsTrigger>
          <TabsTrigger value="walkthrough" className="text-xs gap-1">
            <ListOrdered className="w-3 h-3" /> Steps
          </TabsTrigger>
        </TabsList>

        <ScrollArea className="flex-1">
          <TabsContent value="overview" className="px-4 pb-4 mt-0">
            <p className="text-sm text-secondary-foreground leading-relaxed">
              {algo.description}
            </p>

            <div className="mt-4 space-y-3">
              <div className="bg-secondary/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">
                  Time Complexity
                </p>
                <p className="text-sm font-mono text-primary font-semibold">{algo.timeComplexity}</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Where V = vertices and E = edges
                </p>
              </div>
              <div className="bg-secondary/30 rounded-lg p-3">
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">
                  Space Complexity
                </p>
                <p className="text-sm font-mono text-accent font-semibold">{algo.spaceComplexity}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="pseudocode" className="px-4 pb-4 mt-0">
            <pre className="bg-secondary/40 rounded-lg p-4 text-xs font-mono text-foreground leading-relaxed overflow-x-auto whitespace-pre-wrap">
              {algo.pseudocode}
            </pre>
          </TabsContent>

          <TabsContent value="cpp" className="px-4 pb-4 mt-0">
            <div className="rounded-lg overflow-hidden border border-border">
              <div className="flex items-center gap-2 px-3 py-2 bg-secondary/60 border-b border-border">
                <Terminal className="w-3.5 h-3.5 text-primary" />
                <span className="text-[11px] font-semibold text-muted-foreground">C++ Implementation</span>
                <span className="ml-auto text-[10px] text-muted-foreground font-mono">C++17</span>
              </div>
              <pre className="bg-[hsl(228,20%,7%)] p-4 text-xs font-mono leading-relaxed overflow-x-auto whitespace-pre"
                style={{ color: 'hsl(220,15%,85%)' }}>
                <CppHighlight code={algo.cppCode || '// No C++ implementation available.'} />
              </pre>
            </div>
          </TabsContent>
          <TabsContent value="walkthrough" className="px-4 pb-4 mt-0">
            {algo.walkthrough && algo.walkthrough.length > 0 ? (
    <ol className="space-y-2">
      {algo.walkthrough.map((step, i) => (
        <li key={i}>
          {step}
        </li>
      ))}
    </ol>
  ) : (
    <p>No walkthrough available yet.</p>
  )}
</TabsContent>
        </ScrollArea>
      </Tabs>
    </div>
  );
}