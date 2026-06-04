import React, { useState, useCallback, useRef, useEffect } from 'react';
import Sidebar from '@/components/layout/Sidebar';
import MobileSidebar from '@/components/graph/MobileSidebar';
import GraphCanvas from '@/components/graph/GraphCanvas';
import GraphToolbar from '@/components/graph/GraphToolbar';
import LearningPanel from '@/components/graph/LearningPanel';
import DistanceTable from '@/components/graph/DistanceTable';
import { createSampleGraph } from '@/lib/sampleGraphs';
import { runAlgorithm } from '@/lib/graphAlgorithms';
import { getAlgorithmById } from '@/lib/algorithmData';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import AlgorithmControl from '@/components/graph/AlgorithmControl';

export default function Visualizer() {
  // Graph state
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [directed, setDirected] = useState(false);
  const [weighted, setWeighted] = useState(true);

  // Algorithm state
  const [selectedAlgorithm, setSelectedAlgorithm] = useState(null);
  const [startNode, setStartNode] = useState(null);
  const [endNode, setEndNode] = useState(null);
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(700);

  const playIntervalRef = useRef(null);

  // Load sample on mount
  useEffect(() => {
    const sample = createSampleGraph(true);
    setNodes(sample.nodes);
    setEdges(sample.edges);
    setStartNode('A');
    setEndNode('G');
  }, []);

  // Auto-play logic
  useEffect(() => {
    if (isPlaying) {
      playIntervalRef.current = setInterval(() => {
        setCurrentStepIndex(prev => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, speed);
    }
    return () => clearInterval(playIntervalRef.current);
  }, [isPlaying, speed, steps.length]);

  const handleSelectAlgorithm = useCallback((id) => {
    setSelectedAlgorithm(id);
    setSteps([]);
    setCurrentStepIndex(0);
    setIsPlaying(false);

    const algo = getAlgorithmById(id);
    if (algo?.requiresWeighted && !weighted) {
      setWeighted(true);
    }
  }, [weighted]);

  const handleRun = useCallback(() => {
    if (!selectedAlgorithm || nodes.length === 0) return;
    const algo = getAlgorithmById(selectedAlgorithm);
    const effectiveStart = algo.requiresStart ? (startNode || nodes[0]?.id) : nodes[0]?.id;
    const effectiveEnd = algo.requiresEnd ? endNode : null;

    if (algo.requiresStart && !effectiveStart) return;

    const result = runAlgorithm(selectedAlgorithm, nodes, edges, effectiveStart, effectiveEnd, directed);
    setSteps(result);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  }, [selectedAlgorithm, nodes, edges, startNode, endNode, directed]);

  const handleClear = useCallback(() => {
    setNodes([]);
    setEdges([]);
    setSteps([]);
    setCurrentStepIndex(0);
    setIsPlaying(false);
    setStartNode(null);
    setEndNode(null);
  }, []);

  const handleLoadSample = useCallback(() => {
    const sample = createSampleGraph(weighted);
    setNodes(sample.nodes);
    setEdges(sample.edges);
    setSteps([]);
    setCurrentStepIndex(0);
    setStartNode('A');
    setEndNode('G');
  }, [weighted]);



  const currentStep = steps[currentStepIndex] || null;
  const showDistances = currentStep?.distances && (selectedAlgorithm === 'dijkstra' || selectedAlgorithm === 'bellman-ford');

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Desktop sidebar */}
      <div className="hidden lg:block">
        <Sidebar
          selectedAlgorithm={selectedAlgorithm}
          onSelectAlgorithm={handleSelectAlgorithm}
        />
      </div>

      {/* Main area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar for mobile */}
        <div className="lg:hidden flex items-center gap-2 p-2 border-b border-border bg-card">
          <MobileSidebar
            selectedAlgorithm={selectedAlgorithm}
            onSelectAlgorithm={handleSelectAlgorithm}
          />
          <span className="text-sm font-semibold text-foreground">AlgoScape</span>
        </div>

        <ResizablePanelGroup direction="horizontal">
          {/* Graph Section */}
          <ResizablePanel defaultSize={65} minSize={40}>
            <div className="flex flex-col h-full">
              <GraphToolbar
                directed={directed}
                onDirectedChange={setDirected}
                weighted={weighted}
                onWeightedChange={setWeighted}
                onClear={handleClear}
                onLoadSample={handleLoadSample}
              />

              <div className="flex-1 relative">
                <GraphCanvas
                  nodes={nodes}
                  edges={edges}
                  currentStep={currentStep}
                  startNode={startNode}
                  endNode={endNode}
                />

                {/* Legend overlay */}
                <div className="absolute bottom-3 left-3 bg-card/90 backdrop-blur-sm border border-border rounded-lg p-2.5 space-y-1.5">
                  <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-semibold mb-1">Legend</p>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(270,65%,30%)', border: '2px solid hsl(270,75%,65%)' }} />
                    <span className="text-[10px] text-muted-foreground">Active node</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(38,90%,22%)', border: '2px solid hsl(38,90%,55%)' }} />
                    <span className="text-[10px] text-muted-foreground">Considering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(199,55%,16%)', border: '2px solid hsl(199,55%,38%)' }} />
                    <span className="text-[10px] text-muted-foreground">Visited</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ background: 'hsl(142,60%,18%)', border: '2px solid hsl(142,60%,42%)' }} />
                    <span className="text-[10px] text-muted-foreground">Path / MST</span>
                  </div>
                  <div className="flex items-center gap-2 pt-0.5 border-t border-border">
                    <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: 'hsl(160, 60%, 45%)', borderStyle: 'dashed' }} />
                    <span className="text-[10px] text-muted-foreground">Start node</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full border-2" style={{ borderColor: 'hsl(0, 72%, 51%)', borderStyle: 'dashed' }} />
                    <span className="text-[10px] text-muted-foreground">End node</span>
                  </div>
                </div>
              </div>

              {showDistances && (
                <DistanceTable
                  distances={currentStep.distances}
                  nodes={nodes}
                  startNode={startNode}
                />
              )}

              {selectedAlgorithm && (
                <AlgorithmControl
                  algorithmId={selectedAlgorithm}
                  nodes={nodes}
                  steps={steps}
                  currentStepIndex={currentStepIndex}
                  isPlaying={isPlaying}
                  speed={speed}
                  startNode={startNode}
                  endNode={endNode}
                  onStartNodeChange={setStartNode}
                  onEndNodeChange={setEndNode}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onStep={() => setCurrentStepIndex(prev => Math.min(prev + 1, steps.length - 1))}
                  onStepBack={() => setCurrentStepIndex(prev => Math.max(prev - 1, 0))}
                  onReset={() => { setCurrentStepIndex(0); setIsPlaying(false); }}
                  onSpeedChange={setSpeed}
                  onRun={handleRun}
                />
              )}
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Learning Panel */}
          <ResizablePanel defaultSize={35} minSize={20}>
            <LearningPanel algorithmId={selectedAlgorithm} />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}