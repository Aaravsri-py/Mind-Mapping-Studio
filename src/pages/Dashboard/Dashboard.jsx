import React, { useState, useEffect } from 'react';
import { getSavedMaps, deleteMapFromStorage, duplicateMapInStorage, saveMapToStorage } from '../../utils/storage';
import { importFromJSON } from '../../utils/exportUtils';
import { STARTER_TEMPLATES } from '../../data/starterTemplates';
import {
  Plus,
  Brain,
  Search,
  Upload,
  Sparkles,
  Calendar,
  Layers,
  Copy,
  Trash2,
  ExternalLink,
  Compass,
} from 'lucide-react';
import './Dashboard.css';

const Dashboard = ({ onOpenMap, onCreateNewMap, onSelectTemplate }) => {
  const [maps, setMaps] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const reloadMaps = () => {
    setMaps(getSavedMaps());
  };

  useEffect(() => {
    reloadMaps();
  }, []);

  const handleDelete = (id, title, e) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete "${title}"?`)) {
      deleteMapFromStorage(id);
      reloadMaps();
    }
  };

  const handleDuplicate = (id, e) => {
    e.stopPropagation();
    duplicateMapInStorage(id);
    reloadMaps();
  };

  const handleImportJSON = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    importFromJSON(file)
      .then((importedMap) => {
        const newMap = {
          ...importedMap,
          id: 'map_' + Date.now(),
          title: importedMap.title ? `${importedMap.title} (Imported)` : 'Imported Mind Map',
        };
        saveMapToStorage(newMap);
        reloadMaps();
        onOpenMap(newMap.id);
      })
      .catch((err) => {
        alert('Failed to import JSON file: ' + err.message);
      });
  };

  const filteredMaps = maps.filter((m) =>
    m.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="dashboard-page fade-in">
      {/* Hero Welcome Banner */}
      <section className="dashboard-hero">
        <div className="hero-content">
          <div className="hero-badge">
            <Sparkles size={14} />
            <span>Visual Brainstorming Workspace</span>
          </div>
          <h1>Organize Ideas visually into Mind Maps</h1>
          <p>
            Connect concepts, structure thoughts, drag nodes freely, and export high-res diagrams in seconds.
          </p>

          <div className="hero-actions">
            <button className="btn-hero-primary" onClick={onCreateNewMap}>
              <Plus size={18} />
              <span>Create New Mind Map</span>
            </button>
            <label className="btn-hero-secondary">
              <Upload size={18} />
              <span>Import JSON</span>
              <input type="file" accept=".json" onChange={handleImportJSON} hidden />
            </label>
          </div>
        </div>
      </section>

      {/* Starter Templates Highlight Bar */}
      <section className="templates-bar-section">
        <div className="section-header">
          <div className="section-title">
            <Compass size={20} className="text-indigo" />
            <h2>Starter Templates</h2>
          </div>
          <p>Jumpstart your map with curated structures</p>
        </div>

        <div className="templates-row">
          {STARTER_TEMPLATES.map((tmpl) => (
            <div key={tmpl.id} className="tmpl-dash-card" onClick={() => onSelectTemplate(tmpl)}>
              <div className="tmpl-card-top">
                <span className="tmpl-category-tag">{tmpl.category}</span>
                <h4>{tmpl.title}</h4>
              </div>
              <p>{tmpl.description}</p>
              <div className="tmpl-card-footer">
                <span>{tmpl.nodes.length} Nodes</span>
                <span className="use-tmpl-link">Use Template &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Saved Maps List Section */}
      <section className="saved-maps-section">
        <div className="section-header space-between">
          <div>
            <h2>Your Mind Maps ({maps.length})</h2>
            <p>Saved locally in your browser workspace</p>
          </div>

          <div className="search-box-wrapper">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search mind maps..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {filteredMaps.length === 0 ? (
          <div className="empty-state-card">
            <Brain size={48} className="empty-icon" />
            <h3>No Mind Maps Found</h3>
            <p>
              {searchQuery
                ? 'No saved maps match your search query.'
                : 'You have not created any mind maps yet. Click below to start!'}
            </p>
            <button className="btn-hero-primary" onClick={onCreateNewMap}>
              <Plus size={16} />
              <span>Create Your First Mind Map</span>
            </button>
          </div>
        ) : (
          <div className="maps-grid">
            {filteredMaps.map((map) => (
              <div key={map.id} className="map-card" onClick={() => onOpenMap(map.id)}>
                <div className="map-card-header">
                  <div className="map-icon-badge">
                    <Brain size={20} />
                  </div>
                  <div className="map-card-actions">
                    <button
                      className="btn-card-icon"
                      title="Duplicate map"
                      onClick={(e) => handleDuplicate(map.id, e)}
                    >
                      <Copy size={15} />
                    </button>
                    <button
                      className="btn-card-icon danger"
                      title="Delete map"
                      onClick={(e) => handleDelete(map.id, map.title, e)}
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <div className="map-card-body">
                  <h3>{map.title || 'Untitled Mind Map'}</h3>
                  <div className="map-stats-row">
                    <span className="stat-badge">
                      <Layers size={13} />
                      <span>{map.nodes ? map.nodes.length : 0} Nodes</span>
                    </span>
                    <span className="stat-badge">
                      <Calendar size={13} />
                      <span>
                        {map.updatedAt
                          ? new Date(map.updatedAt).toLocaleDateString()
                          : 'Just now'}
                      </span>
                    </span>
                  </div>
                </div>

                <div className="map-card-footer">
                  <span className="open-link">
                    Open Studio
                    <ExternalLink size={14} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;
