/**
 * Calculates node center coordinate.
 */
export const getNodeCenter = (node) => {
  const width = node.width || 160;
  const height = node.height || 60;
  return {
    x: node.x + width / 2,
    y: node.y + height / 2,
  };
};

/**
 * Calculates SVG Cubic Bezier Path or Straight path between source and target nodes.
 */
export const calculateConnectionPath = (sourceNode, targetNode, lineStyle = 'bezier') => {
  if (!sourceNode || !targetNode) return { path: '', start: { x: 0, y: 0 }, end: { x: 0, y: 0 } };

  const start = getNodeCenter(sourceNode);
  const end = getNodeCenter(targetNode);

  if (lineStyle === 'straight') {
    return {
      path: `M ${start.x} ${start.y} L ${end.x} ${end.y}`,
      start,
      end,
      midPoint: { x: (start.x + end.x) / 2, y: (start.y + end.y) / 2 },
    };
  }

  if (lineStyle === 'step') {
    const midX = (start.x + end.x) / 2;
    return {
      path: `M ${start.x} ${start.y} L ${midX} ${start.y} L ${midX} ${end.y} L ${end.x} ${end.y}`,
      start,
      end,
      midPoint: { x: midX, y: (start.y + end.y) / 2 },
    };
  }

  // Default: Smooth Bezier
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const controlDist = Math.max(Math.abs(dx) * 0.45, Math.abs(dy) * 0.45, 60);

  const cp1 = { x: start.x + (dx > 0 ? controlDist : -controlDist), y: start.y };
  const cp2 = { x: end.x - (dx > 0 ? controlDist : -controlDist), y: end.y };

  const path = `M ${start.x} ${start.y} C ${cp1.x} ${cp1.y}, ${cp2.x} ${cp2.y}, ${end.x} ${end.y}`;
  
  // Bezier midpoint approximation for label placement
  const midPoint = {
    x: 0.125 * start.x + 0.375 * cp1.x + 0.375 * cp2.x + 0.125 * end.x,
    y: 0.125 * start.y + 0.375 * cp1.y + 0.375 * cp2.y + 0.125 * end.y,
  };

  return { path, start, end, midPoint };
};

export const COLOR_PALETTES = [
  { name: 'Indigo Accent', bg: '#e0e7ff', border: '#6366f1', text: '#312e81', headerBg: '#6366f1' },
  { name: 'Emerald Fresh', bg: '#d1fae5', border: '#10b981', text: '#064e3b', headerBg: '#10b981' },
  { name: 'Amber Warning', bg: '#fef3c7', border: '#f59e0b', text: '#78350f', headerBg: '#f59e0b' },
  { name: 'Rose Sunset', bg: '#ffe4e6', border: '#f43f5e', text: '#881337', headerBg: '#f43f5e' },
  { name: 'Cyan Sky', bg: '#cffafe', border: '#06b6d4', text: '#164e63', headerBg: '#06b6d4' },
  { name: 'Purple Dream', bg: '#f3e8ff', border: '#a855f7', text: '#581c87', headerBg: '#a855f7' },
  { name: 'Dark Slate', bg: '#1e293b', border: '#475569', text: '#f8fafc', headerBg: '#475569' },
  { name: 'Minimal White', bg: '#ffffff', border: '#cbd5e1', text: '#0f172a', headerBg: '#94a3b8' },
];

export const NODE_SHAPES = [
  { id: 'rounded', name: 'Rounded Rectangle', icon: 'Square' },
  { id: 'pill', name: 'Pill / Capsule', icon: 'CircleDot' },
  { id: 'circle', name: 'Circle', icon: 'Circle' },
  { id: 'diamond', name: 'Diamond', icon: 'Diamond' },
  { id: 'hexagon', name: 'Hexagon', icon: 'Hexagon' },
];
