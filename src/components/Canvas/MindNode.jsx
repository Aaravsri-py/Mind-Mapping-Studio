import React, { useState, useRef, useEffect } from 'react';
import { FileText, Trash2, Link2, Sparkles } from 'lucide-react';
import './Canvas.css';

const MindNode = ({
  node,
  isSelected,
  isConnectSource,
  isConnectTarget,
  connectMode,
  onSelect,
  onNodeChange,
  onDelete,
  onStartConnect,
  onEndConnect,
  zoom = 1,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [label, setLabel] = useState(node.label || 'New Idea');
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const nodeStartRef = useRef({ x: node.x, y: node.y });

  useEffect(() => {
    setLabel(node.label || '');
  }, [node.label]);

  const handleMouseDown = (e) => {
    if (e.button !== 0 || isEditing) return; // Left click only
    e.stopPropagation();

    onSelect(node.id);

    if (connectMode) {
      if (!isConnectSource) {
        onStartConnect(node.id);
      } else {
        onEndConnect(node.id);
      }
      return;
    }

    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    nodeStartRef.current = { x: node.x, y: node.y };

    const handleMouseMove = (moveEvent) => {
      const dx = (moveEvent.clientX - dragStartRef.current.x) / zoom;
      const dy = (moveEvent.clientY - dragStartRef.current.y) / zoom;

      onNodeChange(node.id, {
        x: Math.round(nodeStartRef.current.x + dx),
        y: Math.round(nodeStartRef.current.y + dy),
      });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
  };

  const handleBlur = () => {
    setIsEditing(false);
    if (label.trim() !== node.label) {
      onNodeChange(node.id, { label: label.trim() || 'Untitled Node' });
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleBlur();
    }
  };

  // Node Shape Class
  const shapeClass = node.shape || 'rounded';
  const nodeBgColor = node.color || '#e0e7ff';
  const isRoot = node.isRoot;

  return (
    <div
      id={`node-${node.id}`}
      className={`mind-node shape-${shapeClass} ${isSelected ? 'selected' : ''} ${
        isConnectSource ? 'connect-source' : ''
      } ${isConnectTarget ? 'connect-target' : ''} ${isDragging ? 'dragging' : ''} ${
        isRoot ? 'root-node' : ''
      }`}
      style={{
        transform: `translate(${node.x}px, ${node.y}px)`,
        backgroundColor: nodeBgColor,
        borderColor: node.borderColor || 'rgba(0,0,0,0.1)',
        color: node.textColor || 'inherit',
        width: node.width ? `${node.width}px` : 'auto',
        minWidth: '150px',
        minHeight: '54px',
      }}
      onMouseDown={handleMouseDown}
      onClick={(e) => {
        e.stopPropagation();
        if (connectMode && isConnectSource) {
          onEndConnect(node.id);
        }
      }}
    >
      {/* Node Content */}
      <div className="node-inner">
        {isEditing ? (
          <input
            type="text"
            className="node-input"
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            onBlur={handleBlur}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        ) : (
          <div
            className="node-label"
            onDoubleClick={(e) => {
              e.stopPropagation();
              setIsEditing(true);
            }}
          >
            {isRoot && <Sparkles size={14} className="root-sparkle" />}
            <span>{node.label || 'New Idea'}</span>
          </div>
        )}

        {/* Indicators */}
        {node.notes && (
          <div className="node-notes-badge" title={node.notes}>
            <FileText size={12} />
          </div>
        )}
      </div>

      {/* Floating Action Controls on Selection */}
      {isSelected && !connectMode && (
        <div className="node-controls">
          <button
            className="node-control-btn btn-connect-link"
            title="Connect to another node"
            onClick={(e) => {
              e.stopPropagation();
              onStartConnect(node.id);
            }}
          >
            <Link2 size={13} />
          </button>
          {!isRoot && (
            <button
              className="node-control-btn btn-delete-node"
              title="Delete node"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(node.id);
              }}
            >
              <Trash2 size={13} />
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default MindNode;
