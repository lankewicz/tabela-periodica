import React, { useState, useEffect } from 'react';
import PeriodicTable from './components/PeriodicTable';
import ElementDetails from './components/ElementDetails';
import AdminEditor from './components/AdminEditor';
import { getElementData, getRawElements } from './data/elements';
import i18n from './data/i18n.json';

export default function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'pt');
  const [selectedElement, setSelectedElement] = useState(null);
  const [logoClicks, setLogoClicks] = useState(0);
  const [clickTimeout, setClickTimeout] = useState(null);
  const [showEditor, setShowEditor] = useState(false);

  // Translation helper function
  const t = (path) => {
    const keys = path.split('.');
    let value = i18n[language];
    for (const key of keys) {
      if (!value) return path;
      value = value[key];
    }
    return value || path;
  };

  // Sync selected element details if language changes
  useEffect(() => {
    if (selectedElement) {
      if (selectedElement.isPlaceholder) {
        // Recalculate placeholder
        const updatedPlaceholder = getElementData(selectedElement.number.includes('57') ? 'lanthanide' : 'actinide', language);
        setSelectedElement(updatedPlaceholder);
      } else {
        const updatedData = getElementData(selectedElement.number, language);
        setSelectedElement(updatedData);
      }
    }
  }, [language]);

  const handleSelectElement = (element) => {
    const fullData = getElementData(element.number, language);
    setSelectedElement(fullData);
  };

  const handleCloseDetails = () => {
    setSelectedElement(null);
  };

  const handleLogoClick = () => {
    if (clickTimeout) {
      clearTimeout(clickTimeout);
    }

    setLogoClicks(prev => {
      const nextClicks = prev + 1;
      
      if (nextClicks >= 10) {
        const pw = prompt(t('admin.enterPw'));
        if (pw === "HeNeAr") {
          setShowEditor(true);
        } else if (pw !== null) {
          alert(t('admin.incorrectPw'));
        }
        return 0; // reset
      }

      const timeout = setTimeout(() => {
        setLogoClicks(currentClicks => {
          if (currentClicks === 1) {
            window.print();
          }
          return 0; // reset
        });
      }, 350);

      setClickTimeout(timeout);
      return nextClicks;
    });
  };

  const handleSaveElement = (updatedElement) => {
    const savedEdits = localStorage.getItem('periodic_table_edits');
    let edits = [];
    if (savedEdits) {
      try {
        edits = JSON.parse(savedEdits);
      } catch (e) {
        console.error(e);
      }
    }
    
    // Remove if already exists, then add updated
    edits = edits.filter(el => el.numero_atomico !== updatedElement.numero_atomico);
    edits.push(updatedElement);
    
    // Save back to localStorage
    localStorage.setItem('periodic_table_edits', JSON.stringify(edits));
    alert(t('admin.success'));
    window.location.reload();
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  return (
    <div className="app-container">
      {/* Top Bar with Language Selector */}
      <header className="app-top-bar">
        <div className="language-selector">
          <button 
            className={`lang-btn ${language === 'pt' ? 'active' : ''}`} 
            onClick={() => handleLanguageChange('pt')}
            title="Português (Brasil)"
            aria-label="Selecionar Português"
          >
            <svg width="24" height="16" viewBox="0 0 720 500" className="flag-svg">
              <rect width="720" height="500" fill="#009c3b"/>
              <polygon points="360,80 80,250 360,420 640,250" fill="#ffdf00"/>
              <circle cx="360" cy="250" r="120" fill="#002776"/>
              <path d="M 240,250 A 120,120 0 0,0 480,250" fill="none" stroke="#ffffff" strokeWidth="15"/>
            </svg>
            <span className="lang-label">PT</span>
          </button>
          
          <button 
            className={`lang-btn ${language === 'en' ? 'active' : ''}`} 
            onClick={() => handleLanguageChange('en')}
            title="English (US)"
            aria-label="Select English"
          >
            <svg width="24" height="16" viewBox="0 0 741 390" className="flag-svg">
              <rect width="741" height="390" fill="#ffffff"/>
              <path d="M0,0h741v30H0v30h741v30H0v30h741v30H0v30h741v30H0v30h741v30H0v30h741v30H0v30h741v30H0v30h741v30H0" fill="#b22234"/>
              <rect width="296" height="210" fill="#3c3b6e"/>
              <circle cx="30" cy="30" r="4" fill="#fff"/>
              <circle cx="80" cy="30" r="4" fill="#fff"/>
              <circle cx="130" cy="30" r="4" fill="#fff"/>
              <circle cx="180" cy="30" r="4" fill="#fff"/>
              <circle cx="230" cy="30" r="4" fill="#fff"/>
              <circle cx="55" cy="70" r="4" fill="#fff"/>
              <circle cx="105" cy="70" r="4" fill="#fff"/>
              <circle cx="155" cy="70" r="4" fill="#fff"/>
              <circle cx="205" cy="70" r="4" fill="#fff"/>
              <circle cx="30" cy="110" r="4" fill="#fff"/>
              <circle cx="80" cy="110" r="4" fill="#fff"/>
              <circle cx="130" cy="110" r="4" fill="#fff"/>
              <circle cx="180" cy="110" r="4" fill="#fff"/>
              <circle cx="230" cy="110" r="4" fill="#fff"/>
              <circle cx="55" cy="150" r="4" fill="#fff"/>
              <circle cx="105" cy="150" r="4" fill="#fff"/>
              <circle cx="155" cy="150" r="4" fill="#fff"/>
              <circle cx="205" cy="150" r="4" fill="#fff"/>
              <circle cx="30" cy="190" r="4" fill="#fff"/>
              <circle cx="80" cy="190" r="4" fill="#fff"/>
              <circle cx="130" cy="190" r="4" fill="#fff"/>
              <circle cx="180" cy="190" r="4" fill="#fff"/>
              <circle cx="230" cy="190" r="4" fill="#fff"/>
            </svg>
            <span className="lang-label">EN</span>
          </button>
        </div>
      </header>

      <main className="main-layout">
        <PeriodicTable 
          selectedElement={selectedElement} 
          onSelectElement={handleSelectElement} 
          onLogoClick={handleLogoClick}
          language={language}
          t={t}
        />
      </main>

      {/* Janela flutuante (modal) de detalhes */}
      {selectedElement && (
        <div className="modal-overlay" onClick={handleCloseDetails}>
          <ElementDetails 
            element={selectedElement} 
            onClose={handleCloseDetails}
            language={language}
            t={t}
          />
        </div>
      )}

      {/* Modal do Painel de Edição de Administração */}
      {showEditor && (
        <AdminEditor 
          elements={getRawElements(language)}
          onClose={() => setShowEditor(false)}
          onSave={handleSaveElement}
          language={language}
          t={t}
        />
      )}
    </div>
  );
}
