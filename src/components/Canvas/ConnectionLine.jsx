import React from 'react';
import { calculateConnectionPath } from '../../utils/graphUtils';
import { X } from 'lucide-react';

const ConnectionLine = ({
  connection,
  sourceNode,
  targetNode,
  isSelected,
  onSelect,
  onDelete,
}) => {
  if (!sourceNode || !targetNode) return null;

  const lineStyle = connection.lineStyle || 'bezier';
  const { path, midPoint } = calculateConnectionPath(sourceNode, targetNode, lineStyle);

  const connectionColor = connection.color || (isSelected ? '#6366f1' : '#94a3b8');
  const markerId = `arrow-${connection.id}`;

  return (
    <g className={`connection-group ${isSelected ? 'selected' : ''}`} onClick={(e) => {
      e.stopPropagation();
      onSelect(connection.id);
    }}>
      <defs>
        <marker
          id={markerId}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 1 L 10 5 L 0 9 z" fill={connectionColor} />
        </marker>
      </defs>

      {/* Invisible wider stroke for easier clicking */}
      <path
        d={path}
        fill="none"
        stroke="transparent"
        strokeWidth="14"
        style={{ cursor: 'pointer' }}
      />

      {/* Visible Path */}
      <path
        d={path}
        fill="none"
        stroke={connectionColor}
        strokeWidth={isSelected ? "3" : "2"}
        strokeDasharray={connection.style === 'dashed' ? "6,6" : "none"}
        markerEnd={`url(#${markerId})`}
        style={{
          transition: 'stroke 0.2s ease, stroke-width 0.2s ease',
        }}
      />

      {/* Midpoint Label or Delete Button */}
      {isSelected && midPoint && (
        <foreignObject
          x={midPoint.x - 12}
          y={midPoint.y - 12}
          width="24"
          height="24"
          className="connection-delete-wrapper"
        >
          <button
            className="btn-delete-connection"
            title="Remove connection"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(connection.id);
            }}
          >
            <X size={12} />
          </button>
        </foreignObject>
      )}
    </g>
  );
};

export default ConnectionLine;
