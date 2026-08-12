import React, { useState, useEffect, useCallback } from 'react';
import Canvas from '../../components/Canvas/Canvas';
import CanvasToolbar from '../../components/Toolbar/CanvasToolbar';
import NodeInspector from '../../components/Sidebar/NodeInspector';
import ExportModal from '../../components/Modal/ExportModal';
import { useUndoRedo } from '../../hooks/useUndoRedo';
import { getMapById, saveMapToStorage } from '../../utils/storage';
import { ArrowLeft, Save, Sparkles, Edit3 } from 'lucide-react';
import confetti from 'canvas-confetti';
import './EditorPage.css';

const DEFAULT_MAP = {
  id: 'map_demo',
  title: 'My Brainstorm Mind Map',
  nodes: [
    {
      id: 'root_1',
      x: 420,
      y: 240,
      label: '💡 Central Idea',
      notes: 'Main starting concept for your mind map.',
      color: '#e0e7ff',
      borderColor: '#6366f1',
      textColor: '#312e81',
      shape: 'pill',
      width: 200,
      height: 64,
      isRoot: true,
    },
    {
      id: 'node_2',
      x: 140,
      y: 120,
      label: '📌 Key Branch A',
      notes: 'First key takeaway or pillar.',
      color: '#cffafe',
      borderColor: '#06b6d4',
      textColor: '#164e63',
      shape: 'rounded',
      width: 170,
      height: 54,
    },
    {
      id: 'node_3',
      x: 720,
      y: 120,
      label: '🚀 Key Branch B',
      notes: 'Actionable goal or strategy.',
      color: '#d1fae5',
      borderColor: '#10b981',
      textColor: '#064e3b',
      shape: 'rounded',
      width: 170,
      height: 54,
    },
  ],
  connections: [
    { id: 'conn_1', fromId: 'root_1', toId: 'node_2', lineStyle: 'bezier' },
    { id: 'conn_2', fromId: 'root_1', toId: 'node_3', lineStyle: 'bezier' },
  ],
};

const EditorPage = ({ mapId, initialTemplate, onBackToDashboard }) => {
  // Load map or initialize state
  const getInitialMapState = () => {
    if (initialTemplate) {
      return {
        id: 'map_' + Date.now(),
        title: initialTemplate.title,
        nodes: initialTemplate.nodes || [],
        connections: initialTemplate.connections || [],
      };
    }
    if (mapId) {
      const saved = getMapById(mapId);
      if (saved) return saved;
    }
    return {
      ...DEFAULT_MAP,
      id: 'map_' + Date.now(),
    };
  };

  const {
    state: currentMap,
    setState: setMapState,
    undo,
    redo,
    canUndo,
    canRedo,
  } = useUndoRedo(getInitialMapState());

  const [mapTitle, setMapTitle] = useState(currentMap.title || 'Untitled Mind Map');
  const [isEditingTitle, setIsEditingTitle] = useState(false);

  const [selectedNodeId, setSelectedNodeId] = useState(null);
  const [selectedConnectionId, setSelectedConnectionId] = useState(null);

  const [connectMode, setConnectMode] = useState(false);
  const [connectSourceId, setConnectSourceId] = useState(null);

  const [lineStyle, setLineStyle] = useState('bezier');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [showGrid, setShowGrid] = useState(true);

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [isSavedFeedback, setIsSavedFeedback] = useState(false);

  // Sync title changes
  useEffect(() => {
    setMapTitle(currentMap.title || 'Untitled Mind Map');
  }, [currentMap.title]);

  // Handle Save
  const handleSave = useCallback(() => {
    const updated = {
      ...currentMap,
      title: mapTitle,
    };
    saveMapToStorage(updated);
    setIsSavedFeedback(true);
    setTimeout(() => setIsSavedFeedback(false), 2000);

    // Fire confetti burst for celebration
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.9 },
      });
    } catch (e) {}
  }, [currentMap, mapTitle]);

  // Node Mutations
  const handleNodeChange = (nodeId, changes) => {
    setMapState((prev) => ({
      ...prev,
      nodes: prev.nodes.map((n) => (n.id === nodeId ? { ...n, ...changes } : n)),
    }));
  };

  const handleAddNode = (x = 350, y = 250) => {
    const newNodeId = 'node_' + Date.now();
    const newNode = {
      id: newNodeId,
      x: x + Math.round((Math.random() - 0.5) * 40),
      y: y + Math.round((Math.random() - 0.5) * 40),
      label: 'New Sub-Idea',
      notes: '',
      color: '#e0e7ff',
      borderColor: '#6366f1',
      textColor: '#312e81',
      shape: 'rounded',
      width: 160,
      height: 56,
    };

    let newConnections = [...currentMap.connections];
    // If a node is selected, connect new node to it automatically
    if (selectedNodeId) {
      newConnections.push({
        id: 'conn_' + Date.now(),
        fromId: selectedNodeId,
        toId: newNodeId,
        lineStyle,
      });
    }

    setMapState((prev) => ({
      ...prev,
      nodes: [...prev.nodes, newNode],
      connections: newConnections,
    }));

    setSelectedNodeId(newNodeId);
  };

  const handleDeleteNode = (nodeId) => {
    setMapState((prev) => ({
      ...prev,
      nodes: prev.nodes.filter((n) => n.id !== nodeId),
      connections: prev.connections.filter((c) => c.fromId !== nodeId && c.toId !== nodeId),
    }));
    if (selectedNodeId === nodeId) setSelectedNodeId(null);
  };

  // Connection Mutations
  const handleStartConnect = (sourceId) => {
    setConnectMode(true);
    setConnectSourceId(sourceId);
  };

  const handleEndConnect = (targetId) => {
    if (connectSourceId && connectSourceId !== targetId) {
      const exists = currentMap.connections.some(
        (c) =>
          (c.fromId === connectSourceId && c.toId === targetId) ||
          (c.fromId === targetId && c.toId === connectSourceId)
      );

      if (!exists) {
        const newConn = {
          id: 'conn_' + Date.now(),
          fromId: connectSourceId,
          toId: targetId,
          lineStyle,
        };
        setMapState((prev) => ({
          ...prev,
          connections: [...prev.connections, newConn],
        }));
      }
    }

    setConnectMode(false);
    setConnectSourceId(null);
  };

  const handleDeleteConnection = (connId) => {
    setMapState((prev) => ({
      ...prev,
      connections: prev.connections.filter((c) => c.id !== connId),
    }));
    if (selectedConnectionId === connId) setSelectedConnectionId(null);
  };

  // Keyboard Shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (
        e.target.tagName === 'INPUT' ||
        e.target.tagName === 'TEXTAREA' ||
        e.target.isContentEditable
      ) {
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 'y') {
        e.preventDefault();
        redo();
      } else if ((e.metaKey || e.ctrlKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      } else if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedNodeId) {
          const target = currentMap.nodes.find((n) => n.id === selectedNodeId);
          if (target && !target.isRoot) handleDeleteNode(selectedNodeId);
        } else if (selectedConnectionId) {
          handleDeleteConnection(selectedConnectionId);
        }
      } else if (e.key === 'Escape') {
        setSelectedNodeId(null);
        setSelectedConnectionId(null);
        setConnectMode(false);
        setConnectSourceId(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [undo, redo, handleSave, selectedNodeId, selectedConnectionId, currentMap]);

  const selectedNodeObj = currentMap.nodes.find((n) => n.id === selectedNodeId);

  return (
    <div className="editor-page-container">
      {/* Editor Sub-Header */}
      <div className="editor-top-bar">
        <div className="top-bar-left">
          <button className="btn-back" onClick={onBackToDashboard} title="Back to Dashboard">
            <ArrowLeft size={18} />
          </button>

          <div className="title-edit-wrapper">
            {isEditingTitle ? (
              <input
                type="text"
                className="map-title-input"
                value={mapTitle}
                onChange={(e) => setMapTitle(e.target.value)}
                onBlur={() => setIsEditingTitle(false)}
                onKeyDown={(e) => e.key === 'Enter' && setIsEditingTitle(false)}
                autoFocus
              />
            ) : (
              <h2
                className="map-title-display"
                onDoubleClick={() => setIsEditingTitle(true)}
                title="Double click to rename"
              >
                <span>{mapTitle}</span>
                <Edit3 size={14} className="edit-icon" />
              </h2>
            )}
          </div>

          {isSavedFeedback && (
            <div className="saved-feedback-badge fade-in">
              <Sparkles size={13} />
              <span>Saved!</span>
            </div>
          )}
        </div>

        <div className="top-bar-right">
          <button className="btn-save-top" onClick={handleSave}>
            <Save size={16} />
            <span>Save Project</span>
          </button>
        </div>
      </div>

      {/* Main Canvas Workspace */}
      <div className="editor-workspace">
        <Canvas
          nodes={currentMap.nodes}
          connections={currentMap.connections}
          selectedNodeId={selectedNodeId}
          selectedConnectionId={selectedConnectionId}
          connectSourceId={connectSourceId}
          connectMode={connectMode}
          showGrid={showGrid}
          lineStyle={lineStyle}
          zoom={zoom}
          pan={pan}
          onPanChange={setPan}
          onSelectNode={(id) => {
            setSelectedNodeId(id);
            setSelectedConnectionId(null);
          }}
          onSelectConnection={(id) => {
            setSelectedConnectionId(id);
            setSelectedNodeId(null);
          }}
          onNodeChange={handleNodeChange}
          onDeleteNode={handleDeleteNode}
          onDeleteConnection={handleDeleteConnection}
          onStartConnect={handleStartConnect}
          onEndConnect={handleEndConnect}
          onAddNodeAtPosition={(x, y) => handleAddNode(x, y)}
        />

        {/* Floating Controls Toolbar */}
        <CanvasToolbar
          onAddNode={() => handleAddNode(400, 250)}
          connectMode={connectMode}
          toggleConnectMode={() => {
            setConnectMode(!connectMode);
            setConnectSourceId(null);
          }}
          lineStyle={lineStyle}
          onLineStyleChange={setLineStyle}
          canUndo={canUndo}
          canRedo={canRedo}
          onUndo={undo}
          onRedo={redo}
          zoom={zoom}
          onZoomIn={() => setZoom((z) => Math.min(z + 0.15, 2))}
          onZoomOut={() => setZoom((z) => Math.max(z - 0.15, 0.4))}
          onResetZoom={() => {
            setZoom(1);
            setPan({ x: 0, y: 0 });
          }}
          showGrid={showGrid}
          toggleGrid={() => setShowGrid(!showGrid)}
          onSave={handleSave}
          onOpenExportModal={() => setIsExportModalOpen(true)}
        />

        {/* Right Sidebar Node Inspector */}
        {selectedNodeObj && (
          <NodeInspector
            selectedNode={selectedNodeObj}
            onUpdateNode={handleNodeChange}
            onDeleteNode={handleDeleteNode}
            onClose={() => setSelectedNodeId(null)}
          />
        )}
      </div>

      {/* Export Modal */}
      {isExportModalOpen && (
        <ExportModal
          mapData={{ ...currentMap, title: mapTitle }}
          onClose={() => setIsExportModalOpen(false)}
        />
      )}
    </div>
  );
};

export default EditorPage;
