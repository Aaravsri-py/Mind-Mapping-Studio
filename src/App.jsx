import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar/Navbar';
import Dashboard from './pages/Dashboard/Dashboard';
import EditorPage from './pages/Editor/EditorPage';
import TemplatesPage from './pages/Templates/TemplatesPage';
import TemplateModal from './components/Modal/TemplateModal';

function App() {
  const [activePage, setActivePage] = useState('dashboard');
  const [activeMapId, setActiveMapId] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [isTemplateModalOpen, setIsTemplateModalOpen] = useState(false);

  // Theme state
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('app_theme') || 'light';
  });

  useEffect(() => {
    document.body.setAttribute('data-theme', theme);
    localStorage.setItem('app_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleOpenMap = (mapId) => {
    setActiveMapId(mapId);
    setSelectedTemplate(null);
    setActivePage('editor');
  };

  const handleCreateNewMap = () => {
    setActiveMapId(null);
    setSelectedTemplate(null);
    setActivePage('editor');
  };

  const handleSelectTemplate = (template) => {
    setSelectedTemplate(template);
    setActiveMapId(null);
    setActivePage('editor');
  };

  return (
    <div className="app-root">
      {/* Global Navigation Bar */}
      <Navbar
        activePage={activePage}
        setActivePage={(page) => {
          setActivePage(page);
          if (page === 'dashboard') {
            setActiveMapId(null);
            setSelectedTemplate(null);
          }
        }}
        theme={theme}
        toggleTheme={toggleTheme}
        onNewMap={() => setIsTemplateModalOpen(true)}
      />

      {/* Pages View Router */}
      <main className="app-content">
        {activePage === 'dashboard' && (
          <Dashboard
            onOpenMap={handleOpenMap}
            onCreateNewMap={handleCreateNewMap}
            onSelectTemplate={handleSelectTemplate}
          />
        )}

        {activePage === 'editor' && (
          <EditorPage
            mapId={activeMapId}
            initialTemplate={selectedTemplate}
            onBackToDashboard={() => {
              setActivePage('dashboard');
              setActiveMapId(null);
              setSelectedTemplate(null);
            }}
          />
        )}

        {activePage === 'templates' && (
          <TemplatesPage onSelectTemplate={handleSelectTemplate} />
        )}
      </main>

      {/* Template Launcher Modal */}
      {isTemplateModalOpen && (
        <TemplateModal
          onSelectTemplate={handleSelectTemplate}
          onClose={() => setIsTemplateModalOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
