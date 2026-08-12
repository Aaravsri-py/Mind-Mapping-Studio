import React from 'react';
import { COLOR_PALETTES, NODE_SHAPES } from '../../utils/graphUtils';
import { X, Trash2, Sliders, Palette, Shapes, AlignLeft, Layers } from 'lucide-react';
import './NodeInspector.css';

const NodeInspector = ({ selectedNode, onUpdateNode, onDeleteNode, onClose }) => {
  if (!selectedNode) return null;

  return (
    <aside className="node-inspector-panel fade-in">
      {/* Panel Header */}
      <div className="inspector-header">
        <div className="inspector-title">
          <Sliders size={18} className="inspector-icon" />
          <span>Inspect & Customize Node</span>
        </div>
        <button className="btn-close-inspector" onClick={onClose}>
          <X size={16} />
        </button>
      </div>

      <div className="inspector-body">
        {/* Node Label Section */}
        <div className="inspector-section">
          <label className="inspector-label">Node Title</label>
          <input
            type="text"
            className="inspector-input"
            value={selectedNode.label || ''}
            onChange={(e) => onUpdateNode(selectedNode.id, { label: e.target.value })}
            placeholder="Enter idea description..."
          />
        </div>

        {/* Detailed Notes Section */}
        <div className="inspector-section">
          <label className="inspector-label">
            <AlignLeft size={14} />
            <span>Notes & Details</span>
          </label>
          <textarea
            className="inspector-textarea"
            rows="3"
            value={selectedNode.notes || ''}
            onChange={(e) => onUpdateNode(selectedNode.id, { notes: e.target.value })}
            placeholder="Add detailed notes, sub-tasks, or thoughts..."
          />
        </div>

        {/* Color Palette Picker */}
        <div className="inspector-section">
          <label className="inspector-label">
            <Palette size={14} />
            <span>Color Theme</span>
          </label>
          <div className="color-swatches-grid">
            {COLOR_PALETTES.map((pal) => (
              <button
                key={pal.name}
                className={`swatch-btn ${selectedNode.color === pal.bg ? 'active' : ''}`}
                style={{ backgroundColor: pal.bg, borderColor: pal.border }}
                title={pal.name}
                onClick={() =>
                  onUpdateNode(selectedNode.id, {
                    color: pal.bg,
                    borderColor: pal.border,
                    textColor: pal.text,
                  })
                }
              />
            ))}
          </div>
        </div>

        {/* Shape Picker */}
        <div className="inspector-section">
          <label className="inspector-label">
            <Shapes size={14} />
            <span>Node Shape</span>
          </label>
          <div className="shapes-grid">
            {NODE_SHAPES.map((shape) => (
              <button
                key={shape.id}
                className={`shape-btn ${selectedNode.shape === shape.id ? 'active' : ''}`}
                onClick={() => onUpdateNode(selectedNode.id, { shape: shape.id })}
              >
                <span>{shape.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Dimensions */}
        <div className="inspector-section">
          <label className="inspector-label">
            <Layers size={14} />
            <span>Width (px)</span>
          </label>
          <input
            type="range"
            min="120"
            max="350"
            step="10"
            className="inspector-range"
            value={selectedNode.width || 160}
            onChange={(e) => onUpdateNode(selectedNode.id, { width: parseInt(e.target.value) })}
          />
          <div className="range-value-label">{selectedNode.width || 160} px</div>
        </div>
      </div>

      {/* Footer Delete Action */}
      {!selectedNode.isRoot && (
        <div className="inspector-footer">
          <button
            className="btn-delete-node-full"
            onClick={() => onDeleteNode(selectedNode.id)}
          >
            <Trash2 size={16} />
            <span>Delete Node</span>
          </button>
        </div>
      )}
    </aside>
  );
};

export default NodeInspector;
