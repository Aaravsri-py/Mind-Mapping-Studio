import React from 'react';
import { X, Image, FileCode, Download, CheckCircle2 } from 'lucide-react';
import { exportToPNG, exportToJSON } from '../../utils/exportUtils';
import './Modal.css';

const ExportModal = ({ mapData, onClose }) => {
  const handleExportPNG = () => {
    exportToPNG('canvas-export-target', mapData.title || 'mindmap');
    onClose();
  };

  const handleExportJSON = () => {
    exportToJSON(mapData);
    onClose();
  };

  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="modal-container zoom-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Export Mind Map</h3>
          <button className="btn-close-modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-subtitle">Choose your preferred export format for "{mapData.title || 'Untitled Map'}":</p>

          <div className="export-options-grid">
            <div className="export-card" onClick={handleExportPNG}>
              <div className="export-icon-wrapper png">
                <Image size={28} />
              </div>
              <div className="export-info">
                <h4>PNG High-Res Image</h4>
                <p>Export canvas visual render as a high resolution PNG image for presentations & documents.</p>
              </div>
              <button className="btn-card-action">
                <Download size={16} />
                <span>Download PNG</span>
              </button>
            </div>

            <div className="export-card" onClick={handleExportJSON}>
              <div className="export-icon-wrapper json">
                <FileCode size={28} />
              </div>
              <div className="export-info">
                <h4>JSON Project Backup</h4>
                <p>Save full nodes, shapes, notes & connections structure to restore or import later.</p>
              </div>
              <button className="btn-card-action">
                <Download size={16} />
                <span>Export JSON</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportModal;
