import React from 'react';
import { STARTER_TEMPLATES } from '../../data/starterTemplates';
import { X, Sparkles, ArrowRight, Layout } from 'lucide-react';
import './Modal.css';

const TemplateModal = ({ onSelectTemplate, onClose }) => {
  return (
    <div className="modal-backdrop fade-in" onClick={onClose}>
      <div className="modal-container large zoom-in" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-title">
            <Sparkles size={20} className="text-amber" />
            <h3>Choose a Starter Template</h3>
          </div>
          <button className="btn-close-modal" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          <p className="modal-subtitle">
            Jumpstart your visual brainstorming with pre-structured mind maps:
          </p>

          <div className="templates-modal-grid">
            {STARTER_TEMPLATES.map((tmpl) => (
              <div key={tmpl.id} className="template-modal-card">
                <div className="tmpl-badge-row">
                  <span className="tmpl-cat-badge">{tmpl.category}</span>
                  {tmpl.badge && <span className="tmpl-highlight-badge">{tmpl.badge}</span>}
                </div>
                <h4>{tmpl.title}</h4>
                <p>{tmpl.description}</p>
                <div className="tmpl-meta-info">
                  <Layout size={14} />
                  <span>{tmpl.nodes.length} Pre-configured Nodes</span>
                </div>
                <button
                  className="btn-use-tmpl"
                  onClick={() => {
                    onSelectTemplate(tmpl);
                    onClose();
                  }}
                >
                  <span>Use Template</span>
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateModal;
