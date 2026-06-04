import React, { useRef, useCallback, useState, useEffect } from 'react';

const NODE_RADIUS = 22;
const DRAG_THRESHOLD = 6;

// ─── helpers ─────────────────────────────────────────

function getSvgPoint(svgEl, e) {
  const rect = svgEl.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: clientX - rect.left, y: clientY - rect.top };
}

function hitNode(nodes, x, y) {
  return nodes.find(n => Math.hypot(n.x - x, n.y - y) <= NODE_RADIUS) ?? null;
}

function getEdgePath(fromNode, toNode) {
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;
  const dist = Math.sqrt(dx * dx + dy * dy) || 1;
  const ox = (dx / dist) * NODE_RADIUS;
  const oy = (dy / dist) * NODE_RADIUS;

  return {
    x1: fromNode.x + ox,
    y1: fromNode.y + oy,
    x2: toNode.x - ox,
    y2: toNode.y - oy,
    mx: (fromNode.x + toNode.x) / 2,
    my: (fromNode.y + toNode.y) / 2,
  };
}

// ─── component ──────────────────────────────────────

export default function GraphCanvas({
  nodes, edges, directed, weighted,
  onNodesChange, onEdgesChange,
  currentStep, startNode, endNode,
}) {
  const svgRef = useRef(null);

  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [movingNode, setMovingNode] = useState(null);
  const moveOriginRef = useRef(null);
  const hasDraggedRef = useRef(false);

  const [edgeSrc, setEdgeSrc] = useState(null);
  const [edgeDragging, setEdgeDragging] = useState(false);

  const [editingEdge, setEditingEdge] = useState(null);
  const [weightInput, setWeightInput] = useState('');
  const weightInputRef = useRef(null);

  const [hoveredNode, setHoveredNode] = useState(null);
  const [hoveredEdge, setHoveredEdge] = useState(null);

  useEffect(() => {
    if (editingEdge && weightInputRef.current) {
      weightInputRef.current.focus();
    }
  }, [editingEdge]);

  const getPoint = useCallback((e) => {
    return getSvgPoint(svgRef.current, e);
  }, []);

  // ─── POINTER DOWN ───
  const handleNodePointerDown = useCallback((e, nodeId) => {
    e.stopPropagation();

    const pt = getPoint(e);
    moveOriginRef.current = pt;
    hasDraggedRef.current = false;

    setEdgeSrc(nodeId);
    setEdgeDragging(false);
    setMovingNode(null);
  }, [getPoint]);

  // ─── POINTER MOVE ───
  const handleSvgPointerMove = useCallback((e) => {
    const pt = getPoint(e);
    setMousePos(pt);

    if (!edgeSrc) return;

    const origin = moveOriginRef.current;
    const dist = Math.hypot(pt.x - origin.x, pt.y - origin.y);

    if (dist < DRAG_THRESHOLD) return;

    const srcNode = nodes.find(n => n.id === edgeSrc);

    if (!edgeDragging && !movingNode) {
      const distFromCenter = srcNode
        ? Math.hypot(origin.x - srcNode.x, origin.y - srcNode.y)
        : 999;

      if (distFromCenter < NODE_RADIUS * 0.5) {
        setMovingNode(edgeSrc);
        setEdgeSrc(null);
        return;
      }

      setEdgeDragging(true);
    }

    if (movingNode) {
      hasDraggedRef.current = true;

      onNodesChange(nodes.map(n =>
        n.id === movingNode ? { ...n, x: pt.x, y: pt.y } : n
      ));
    }
  }, [edgeSrc, edgeDragging, movingNode, nodes, onNodesChange, getPoint]);

  // ─── POINTER UP ───
  const handleSvgPointerUp = useCallback((e) => {
    const pt = getPoint(e);

    if (movingNode) {
      setMovingNode(null);
      return;
    }

    if (edgeSrc && edgeDragging) {
      const target = hitNode(nodes, pt.x, pt.y);

      if (target && target.id !== edgeSrc) {
        const exists = edges.find(ed =>
          (ed.from === edgeSrc && ed.to === target.id) ||
          (!directed && ed.from === target.id && ed.to === edgeSrc)
        );

        if (!exists) {
          onEdgesChange([...edges, {
            id: `e${Date.now()}`,
            from: edgeSrc,
            to: target.id,
            weight: 1,
          }]);
        }
      }
    }

    setEdgeSrc(null);
    setEdgeDragging(false);
  }, [movingNode, edgeSrc, edgeDragging, nodes, edges, directed, onEdgesChange, getPoint]);

  // ─── CLICK EMPTY SPACE → ADD NODE ───
  const handleSvgClick = useCallback((e) => {
    if (hasDraggedRef.current) return;

    const pt = getPoint(e);
    if (hitNode(nodes, pt.x, pt.y)) return;
    if (nodes.length >= 26) return;

    const used = new Set(nodes.map(n => n.id));
    let id = '';

    for (let i = 0; i < 26; i++) {
      const c = String.fromCharCode(65 + i);
      if (!used.has(c)) { id = c; break; }
    }

    onNodesChange([...nodes, { id, x: pt.x, y: pt.y }]);
  }, [nodes, onNodesChange, getPoint]);

  // ─── DELETE NODE ───
  const handleNodeDoubleClick = useCallback((e, nodeId) => {
    e.stopPropagation();
    onNodesChange(nodes.filter(n => n.id !== nodeId));
    onEdgesChange(edges.filter(e => e.from !== nodeId && e.to !== nodeId));
  }, [nodes, edges, onNodesChange, onEdgesChange]);

  const handleNodeContextMenu = useCallback((e, nodeId) => {
    e.preventDefault();
    handleNodeDoubleClick(e, nodeId);
  }, [handleNodeDoubleClick]);

  const handleEdgeContextMenu = useCallback((e, edgeId) => {
    e.preventDefault();
    onEdgesChange(edges.filter(e => e.id !== edgeId));
  }, [edges, onEdgesChange]);

  // ─── EDGE WEIGHT EDIT ───
  const handleWeightClick = (e, edge) => {
    if (!weighted) return;
    e.stopPropagation();
    setEditingEdge(edge.id);
    setWeightInput(String(edge.weight));
  };

  const commitWeight = () => {
    const val = parseFloat(weightInput);
    if (!isNaN(val)) {
      onEdgesChange(edges.map(e =>
        e.id === editingEdge ? { ...e, weight: val } : e
      ));
    }
    setEditingEdge(null);
  };

  // ─── RENDER ───

  const nodeMap = Object.fromEntries(nodes.map(n => [n.id, n]));

  return (
    <svg
      ref={svgRef}
      className="w-full h-full"
      style={{ background: '#0f172a' }}
      onClick={handleSvgClick}
      onPointerMove={handleSvgPointerMove}
      onPointerUp={handleSvgPointerUp}
      onPointerLeave={handleSvgPointerUp}
    >
      {/* EDGES */}
      {edges.map(edge => {
        const fn = nodeMap[edge.from];
        const tn = nodeMap[edge.to];
        if (!fn || !tn) return null;

        const p = getEdgePath(fn, tn);

        return (
          <g key={edge.id} onContextMenu={(e) => handleEdgeContextMenu(e, edge.id)}>
            <line
              x1={p.x1} y1={p.y1}
              x2={p.x2} y2={p.y2}
              stroke="#64748b"
              strokeWidth={2}
            />

            {weighted && (
              <text
                x={p.mx}
                y={p.my}
                fontSize={12}
                fill="#e2e8f0"
                textAnchor="middle"
                onClick={(e) => handleWeightClick(e, edge)}
              >
                {edge.weight}
              </text>
            )}
          </g>
        );
      })}

      {/* NODES */}
      {nodes.map(node => (
        <g
          key={node.id}
          onPointerDown={(e) => handleNodePointerDown(e, node.id)}
          onDoubleClick={(e) => handleNodeDoubleClick(e, node.id)}
          onContextMenu={(e) => handleNodeContextMenu(e, node.id)}
        >
          <circle
            cx={node.x}
            cy={node.y}
            r={NODE_RADIUS}
            fill="#1e293b"
            stroke="#94a3b8"
            strokeWidth={2}
          />
          <text
            x={node.x}
            y={node.y + 5}
            textAnchor="middle"
            fill="white"
            fontSize={14}
          >
            {node.id}
          </text>
        </g>
      ))}
    </svg>
  );
}