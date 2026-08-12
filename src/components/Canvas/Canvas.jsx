import React, { useState, useRef, useEffect } from 'react';
import MindNode from './MindNode';
import ConnectionLine from './ConnectionLine';
import { calculateConnectionPath, getNodeCenter } from '../../utils/graphUtils';
import './Canvas.css';

const Canvas = ({
  nodes,
  connections,
  selectedNodeId,
  selectedConnectionId,
  connectSourceId,
  connectMode,
  showGrid = true,
  gridStyle = 'dots',
  lineStyle = 'bezier',
  zoom = 1,
  pan = { x: 0, y: 0 },
  onPanChange,
  onSelectNode,
  onSelectConnection,
  onNodeChange,
  onDeleteNode,
  onDeleteConnection,
  onStartConnect,
  onEndConnect,
  onAddNodeAtPosition,
}) => {
  const canvasRef = useRef(null);
  const [isPanning, setIsPanning] = useState(false);
  const panStartRef = useRef({ x: 0, y: 0 });
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  // Handle Pan Dragging on Empty Canvas
  const handleCanvasMouseDown = (e) => {
    // Only pan on background left click or middle click
    if (e.target.classList.contains('canvas-viewport') || e.target.classList.contains('canvas-grid')) {
      onSelectNode(null);
      onSelectConnection(null);

      setIsPanning(true);
      panStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
    }
  };

  const handleCanvasMouseMove = (e) => {
    // Track cursor for connecting draft line
    if (canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left - pan.x) / zoom,
        y: (e.clientY - rect.top - pan.y) / zoom,
      });
    }

    if (isPanning) {
      onPanChange({
        x: e.clientX - panStartRef.current.x,
        y: e.clientY - panStartRef.current.y,
      });
    }
  };

  const handleCanvasMouseUp = () => {
    setIsPanning(false);
  };

  const handleDoubleClick = (e) => {
    if (e.target.classList.contains('canvas-viewport') || e.target.classList.contains('canvas-grid')) {
      const rect = canvasRef.current.getBoundingClientRect();
      const clickX = (e.clientX - rect.left - pan.x) / zoom;
      const clickY = (e.clientY - rect.top - pan.y) / zoom;
      onAddNodeAtPosition(Math.round(clickX), Math.round(clickY));
    }
  };

  // Source node object for connecting line draft
  const sourceNode = nodes.find((n) => n.id === connectSourceId);

  return (
    <div
      id="canvas-export-target"
      ref={canvasRef}
      className={`canvas-viewport ${isPanning ? 'panning' : ''} ${
        connectMode ? 'connect-active' : ''
      }`}
      onMouseDown={handleCanvasMouseDown}
      onMouseMove={handleCanvasMouseMove}
      onMouseUp={handleCanvasMouseUp}
      onDoubleClick={handleDoubleClick}
    >
      {/* Dynamic Grid Background */}
      {showGrid && (
        <div
          className={`canvas-grid grid-${gridStyle}`}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: '0 0',
          }}
        />
      )}

      {/* Main Canvas World Transform Layer */}
      <div
        className="canvas-world"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: '0 0',
        }}
      >
        {/* SVG Connections Layer */}
        <svg className="connections-svg">
          {connections.map((conn) => {
            const sNode = nodes.find((n) => n.id === conn.fromId);
            const tNode = nodes.find((n) => n.id === conn.toId);
            return (
              <ConnectionLine
                key={conn.id}
                connection={{ ...conn, lineStyle }}
                sourceNode={sNode}
                targetNode={tNode}
                isSelected={selectedConnectionId === conn.id}
                onSelect={onSelectConnection}
                onDelete={onDeleteConnection}
              />
            );
          })}

          {/* Connect Mode Active Line Draft */}
          {connectSourceId && sourceNode && (
            <g className="draft-connection">
              <path
                d={
                  calculateConnectionPath(sourceNode, {
                    x: mousePos.x - 75,
                    y: mousePos.y - 25,
                    width: 150,
                    height: 50,
                  }, lineStyle).path
                }
                fill="none"
                stroke="#6366f1"
                strokeWidth="2"
                strokeDasharray="5,5"
              />
            </g>
          )}
        </svg>

        {/* Nodes Layer */}
        {nodes.map((node) => (
          <MindNode
            key={node.id}
            node={node}
            isSelected={selectedNodeId === node.id}
            isConnectSource={connectSourceId === node.id}
            isConnectTarget={connectMode && connectSourceId && connectSourceId !== node.id}
            connectMode={connectMode}
            onSelect={onSelectNode}
            onNodeChange={onNodeChange}
            onDelete={onDeleteNode}
            onStartConnect={onStartConnect}
            onEndConnect={onEndConnect}
            zoom={zoom}
          />
        ))}
      </div>
    </div>
  );
};

export default Canvas;
