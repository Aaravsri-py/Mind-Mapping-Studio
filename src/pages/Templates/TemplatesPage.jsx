import React from 'react';
import { STARTER_TEMPLATES } from '../../data/starterTemplates';
import { Compass, Sparkles, ArrowRight, Layout, CheckCircle2 } from 'lucide-react';
import './TemplatesPage.css';

const TemplatesPage = ({ onSelectTemplate }) => {
  return (
    <div className="templates-page-container fade-in">
      <div className="templates-header">
        <div className="header-badge">
          <Sparkles size={14} />
          <span>Curated Brainstorming Models</span>
        </div>
        <h1>Mind Map Templates Library</h1>
        <p>
          Kickstart your workflow with pre-built mind maps tailored for studying, business analysis, and project planning.
        </p>
      </div>

      <div className="templates-grid-full">
        {STARTER_TEMPLATES.map((tmpl) => (
          <div key={tmpl.id} className="template-full-card">
            <div className="card-badge-row">
              <span className="cat-tag">{tmpl.category}</span>
              {tmpl.badge && <span className="highlight-tag">{tmpl.badge}</span>}
            </div>

            <h2>{tmpl.title}</h2>
            <p className="card-desc">{tmpl.description}</p>

            <div className="template-preview-box">
              <div className="preview-nodes-list">
                {tmpl.nodes.slice(0, 4).map((n) => (
                  <span key={n.id} className="preview-node-pill">
                    {n.label}
                  </span>
                ))}
                {tmpl.nodes.length > 4 && (
                  <span className="preview-node-more">+{tmpl.nodes.length - 4} more</span>
                )}
              </div>
            </div>

            <div className="card-bottom">
              <div className="card-meta">
                <Layout size={14} />
                <span>{tmpl.nodes.length} Nodes Configured</span>
              </div>
              <button className="btn-launch-tmpl" onClick={() => onSelectTemplate(tmpl)}>
                <span>Create From Template</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TemplatesPage;
