import React, { useState } from 'react';
import { getPeriodicTableLayout, getElementData } from '../data/elements';
import ElementCard from './ElementCard';

const legendCategories = [
  'alkali-metal',
  'alkaline-earth',
  'transition-metal',
  'post-transition',
  'metalloid',
  'nonmetal',
  'halogen',
  'noble-gas',
  'lanthanide',
  'actinide'
];

export default function PeriodicTable({ selectedElement, onSelectElement, onLogoClick, language, t }) {
  const [hoveredData, setHoveredData] = useState(null);

  const handleMouseEnter = (elem) => {
    const data = getElementData(elem.number, language);
    setHoveredData(data);
  };

  const handleMouseLeave = () => {
    setHoveredData(null);
  };

  const handleMouseEnterPlaceholder = (type) => {
    const data = getElementData(type, language);
    setHoveredData(data);
  };

  const activePreview = hoveredData || selectedElement || null;
  const layout = getPeriodicTableLayout(language);
  const legends = legendCategories.map(cat => ({
    category: cat,
    label: t(`categories.${cat}`)
  }));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div className="table-wrapper">
        <div className="periodic-table-grid">
          <div className="grid-header-container">
            <div className="logo-tooltip-container" onClick={onLogoClick}>
              <img 
                src="/logo.png" 
                alt="Logo Tabela Periódica" 
                className="app-logo" 
              />
              <span className="logo-tooltip-text">{t('clickToPrint')}</span>
            </div>
            <h1>{t('title')} <span className="screen-only-text">{t('subtitle')}</span></h1>
          </div>

          {/* Cartão exclusivo de Impressão (QR Code, URL e Legenda) */}
          <div className="print-only-card">
            <div className="print-qr-section">
              <img 
                src="https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=https://tabelaperiodica.web.app" 
                alt="QR Code tabelaperiodica.web.app" 
                className="print-qrcode"
              />
              <div className="print-url-text">
                <strong>{t('accessOnline')}</strong>
                <span>tabelaperiodica.web.app</span>
              </div>
            </div>
            <div className="print-legend-section">
              {legends.map((item) => (
                <div key={item.category} className="print-legend-item">
                  <span 
                    className="print-legend-color" 
                    style={{ backgroundColor: `var(--group-${item.category})` }} 
                  />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Caixa de Pré-visualização posicionada no espaço vazio no topo */}
          <div className="preview-box">
            {activePreview ? (
              <div className="preview-content" style={{ '--element-color': `var(--group-${activePreview.category})` }}>
                <div className="preview-header">
                  <h3>{activePreview.name}</h3>
                  <span className="preview-category-name">{t(`categories.${activePreview.category}`)}</span>
                </div>
                <div className="preview-body">
                  <div className="preview-atom-badge">
                    <span className="p-number">{activePreview.number}</span>
                    <span className="p-symbol">{activePreview.symbol}</span>
                    <span className="p-name">{activePreview.nameEn}</span>
                    <span className="p-mass">{activePreview.mass}</span>
                  </div>
                  {!activePreview.isPlaceholder && (
                    <div className="preview-details-table">
                      <div className="preview-detail-row">
                        <span className="detail-lbl">{t('symbol')}</span>
                        <span className="detail-val">{activePreview.symbol}</span>
                      </div>
                      <div className="preview-detail-row">
                        <span className="detail-lbl">{t('atomicNumber')}</span>
                        <span className="detail-val">{activePreview.number}</span>
                      </div>
                      <div className="preview-detail-row">
                        <span className="detail-lbl">{t('atomicMass')}</span>
                        <span className="detail-val">{activePreview.mass} u</span>
                      </div>
                      <div className="preview-detail-row">
                        <span className="detail-lbl">{t('electronConfig')}</span>
                        <span className="detail-val" style={{ fontStyle: 'italic' }}>{activePreview.electronConfig}</span>
                      </div>
                    </div>
                  )}
                  {activePreview.isPlaceholder && (
                    <div className="preview-details-table placeholder-preview-text" style={{ padding: '0.5rem 0', fontSize: '0.8rem', lineHeight: '1.4', color: 'var(--text-secondary)' }}>
                      {activePreview.summary}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="preview-placeholder">
                <div className="placeholder-icon">⚛</div>
                <div className="placeholder-title">{t('title')} {t('subtitle')}</div>
                <div className="placeholder-subtitle">{t('hoverInstruction')}</div>
              </div>
            )}
          </div>

          {/* Cartões de Espaço Reservado para Lantanídeos e Actinídeos no Grupo 3 */}
          <div 
            className="element-card placeholder-card lanthanide-placeholder"
            style={{ 
              gridRow: 6, 
              gridColumn: 3, 
              '--element-color': 'var(--group-lanthanide)',
              cursor: 'pointer'
            }}
            onMouseEnter={() => handleMouseEnterPlaceholder('lanthanide')}
            onMouseLeave={handleMouseLeave}
            onClick={() => onSelectElement({ number: 'lanthanide' })}
          >
            <span className="element-number">57-71</span>
            <span className="element-symbol-circle" style={{ backgroundColor: 'var(--group-lanthanide)' }} />
            <span className="element-name">{t('lanthanides')}</span>
          </div>

          <div 
            className="element-card placeholder-card actinide-placeholder"
            style={{ 
              gridRow: 7, 
              gridColumn: 3, 
              '--element-color': 'var(--group-actinide)',
              cursor: 'pointer'
            }}
            onMouseEnter={() => handleMouseEnterPlaceholder('actinide')}
            onMouseLeave={handleMouseLeave}
            onClick={() => onSelectElement({ number: 'actinide' })}
          >
            <span className="element-number">89-103</span>
            <span className="element-symbol-circle" style={{ backgroundColor: 'var(--group-actinide)' }} />
            <span className="element-name">{t('actinides')}</span>
          </div>

          {/* Linhas conectoras decorativas */}
          <div className="connector-line lanthanide-line" />
          <div className="connector-line actinide-line" />

          {layout.map((elem) => (
            <ElementCard
              key={elem.number}
              element={elem}
              active={selectedElement && selectedElement.number === elem.number}
              onClick={onSelectElement}
              onMouseEnter={() => handleMouseEnter(elem)}
              onMouseLeave={handleMouseLeave}
            />
          ))}
          {/* Espaçamento vazio entre a tabela principal e lantanídeos/actinídeos */}
          <div className="grid-gap-row" />
        </div>
      </div>

      <div className="table-legend">
        {legends.map((item) => (
          <div key={item.category} className="legend-item">
            <span 
              className="legend-color" 
              style={{ backgroundColor: `var(--group-${item.category})` }} 
            />
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
