import React from 'react';

export default function DistanceTable({ distances, nodes, startNode }) {
  if (!distances) return null;

  return (
    <div className="bg-card border-t border-border p-3">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold mb-2">
        Distance Table
      </p>
      <div className="flex flex-wrap gap-2">
        {nodes.map((node) => {
          const dist = distances[node.id];
          const isStart = node.id === startNode;
          return (
            <div
              key={node.id}
              className="flex items-center gap-1.5 bg-secondary/50 rounded-md px-2 py-1"
            >
              <span className="text-xs font-semibold text-foreground">{node.id}</span>
              <span className="text-[10px] font-mono text-muted-foreground">
                {isStart ? '0' : dist === Infinity ? '∞' : dist}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}