import React, { useState } from 'react';
import {
  Plus,
  Link2,
  Undo2,
  Redo2,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Grid,
  Save,
  Download,
  Spline,
  GitCommitHorizontal,
  CornerDownRight,
  Sparkles,
} from 'lucide-react';
import './CanvasToolbar.css';

const CanvasToolbar = ({
  onAddNode,
  connectMode,
  toggleConnectMode,
  lineStyle,
  onLineStyleChange,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  showGrid,
  toggleGrid,
  onSave,
  onOpenExportModal,
}) => {
  const [isStyleMenuOpen, setIsStyleMenuOpen] = useState(false);

  return (
    <div className="floating-toolbar-wrapper">
      <div className="floating-toolbar">
        {/* Add Node Button */}
        <button className="toolbar-btn primary" onClick={onAddNode} title="Add New Idea Node">
          <Plus size={18} />
          <span>Add Node</span>
        </button>

        <div className="toolbar-divider" />

        {/* Connect Mode Toggle */}
        <button
          className={`toolbar-btn ${connectMode ? 'active-connect' : ''}`}
          onClick={toggleConnectMode}
          title="Toggle Connect Mode (Click source node then target node)"
        >
          <Link2 size={18} />
          <span>{connectMode ? 'Connecting...' : 'Connect'}</span>
        </button>

        {/* Line Style Selector */}
        <div className="toolbar-dropdown-rel">
          <button
            className="toolbar-btn"
            onClick={() => setIsStyleMenuOpen(!isStyleMenuOpen)}
            title="Change Connection Line Style"
          >
            {lineStyle === 'bezier' && <Spline size={18} />}
            {lineStyle === 'straight' && <GitCommitHorizontal size={18} />}
            {lineStyle === 'step' && <CornerDownRight size={18} />}
          </button>

          {isStyleMenuOpen && (
            <div className="toolbar-dropdown-menu">
              <button
                className={`dropdown-item ${lineStyle === 'bezier' ? 'active' : ''}`}
                onClick={() => {
                  onLineStyleChange('bezier');
                  setIsStyleMenuOpen(false);
                }}
              >
                <Spline size={16} />
                <span>Curved Bezier</span>
              </button>
              <button
                className={`dropdown-item ${lineStyle === 'straight' ? 'active' : ''}`}
                onClick={() => {
                  onLineStyleChange('straight');
                  setIsStyleMenuOpen(false);
                }}
              >
                <GitCommitHorizontal size={16} />
                <span>Straight Line</span>
              </button>
              <button
                className={`dropdown-item ${lineStyle === 'step' ? 'active' : ''}`}
                onClick={() => {
                  onLineStyleChange('step');
                  setIsStyleMenuOpen(false);
                }}
              >
                <CornerDownRight size={16} />
                <span>Orthogonal Step</span>
              </button>
            </div>
          )}
        </div>

        <div className="toolbar-divider" />

        {/* Undo / Redo */}
        <button className="toolbar-btn" onClick={onUndo} disabled={!canUndo} title="Undo (Ctrl+Z)">
          <Undo2 size={18} />
        </button>
        <button className="toolbar-btn" onClick={onRedo} disabled={!canRedo} title="Redo (Ctrl+Y)">
          <Redo2 size={18} />
        </button>

        <div className="toolbar-divider" />

        {/* Zoom Controls */}
        <div className="zoom-controls-group">
          <button className="toolbar-btn icon-only" onClick={onZoomOut} title="Zoom Out">
            <ZoomOut size={16} />
          </button>
          <span className="zoom-indicator" onClick={onResetZoom} title="Reset Zoom">
            {Math.round(zoom * 100)}%
          </span>
          <button className="toolbar-btn icon-only" onClick={onZoomIn} title="Zoom In">
            <ZoomIn size={16} />
          </button>
        </div>

        <div className="toolbar-divider" />

        {/* Grid Toggle */}
        <button
          className={`toolbar-btn icon-only ${showGrid ? 'active-grid' : ''}`}
          onClick={toggleGrid}
          title="Toggle Canvas Grid"
        >
          <Grid size={18} />
        </button>

        {/* Reset View */}
        <button className="toolbar-btn icon-only" onClick={onResetZoom} title="Reset Canvas Center">
          <Maximize2 size={18} />
        </button>

        <div className="toolbar-divider" />

        {/* Save & Export */}
        <button className="toolbar-btn success" onClick={onSave} title="Save to LocalStorage">
          <Save size={18} />
          <span>Save</span>
        </button>

        <button className="toolbar-btn accent" onClick={onOpenExportModal} title="Export Map">
          <Download size={18} />
          <span>Export</span>
        </button>
      </div>
    </div>
  );
};

export default CanvasToolbar;
