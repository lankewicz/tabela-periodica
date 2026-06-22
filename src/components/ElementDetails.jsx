import React, { useState } from 'react';

const stateColors = {
  "solid": "var(--state-solid)",
  "liquid": "var(--state-liquid)",
  "gas": "var(--state-gas)",
  "synthetic": "var(--state-synthetic)"
};

export default function ElementDetails({ element, onClose, language, t }) {
  const [activeTab, setActiveTab] = useState('general');

  if (!element) return null;

  const elementColor = `var(--group-${element.category})`;

  // Render simple details modal for Lantanídeos/Actinídeos placeholders
  if (element.isPlaceholder) {
    return (
      <div 
        className="details-panel" 
        style={{ 
          '--element-color': elementColor, 
          maxWidth: '550px', 
          background: 'rgba(12, 18, 30, 0.95)',
          padding: '2rem'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="close-btn" onClick={onClose} aria-label={t('close')}>
          &times;
        </button>
        <div className="details-header" style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1rem' }}>
          <div className="details-title">
            <h2 style={{ margin: 0 }}>{element.name}</h2>
            <div className="details-category">{t(`categories.${element.category}`)}</div>
          </div>
        </div>
        <div style={{ marginTop: '1.5rem', fontSize: '0.95rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
          {element.summary}
        </div>
      </div>
    );
  }

  return (
    <div 
      className="details-panel" 
      style={{ 
        '--element-color': elementColor, 
        maxWidth: '700px', 
        maxHeight: '92vh',
        background: 'rgba(12, 18, 30, 0.95)' 
      }}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Botão de Fechar */}
      <button className="close-btn" onClick={onClose} aria-label={t('close')}>
        &times;
      </button>

      {/* Header do Elemento */}
      <div className="details-header" style={{ paddingRight: '2.5rem' }}>
        <div className="details-badge">
          <span className="number">{element.number}</span>
          <span className="symbol" style={{ color: elementColor }}>{element.symbol}</span>
        </div>
        <div className="details-title">
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
            <h2 style={{ margin: 0 }}>{element.name}</h2>
            {language !== 'en' && element.nameEn && (
              <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>({element.nameEn})</span>
            )}
          </div>
          <div className="details-category">{t(`categories.${element.category}`)}</div>
        </div>
      </div>

      {/* Layout de duas colunas */}
      <div className="details-body-layout">
        
        {/* Coluna Esquerda: Abas Verticais com Ícones */}
        <div className="details-tabs">
          <button className={`tab-btn ${activeTab === 'general' ? 'active' : ''}`} onClick={() => setActiveTab('general')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="10"/>
              <path d="M12 16v-4M12 8h.01"/>
            </svg>
            <span>{t('tabs.general')}</span>
          </button>
          
          <button className={`tab-btn ${activeTab === 'properties' ? 'active' : ''}`} onClick={() => setActiveTab('properties')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
            <span>{t('tabs.properties')}</span>
          </button>
          
          <button className={`tab-btn ${activeTab === 'electron' ? 'active' : ''}`} onClick={() => setActiveTab('electron')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <circle cx="12" cy="12" r="3"/>
              <circle cx="12" cy="12" r="9" strokeDasharray="4"/>
              <path d="M12 2v2M12 20v2M2 12h2M20 12h2"/>
            </svg>
            <span>{t('tabs.structure')}</span>
          </button>
          
          <button className={`tab-btn ${activeTab === 'discovery' ? 'active' : ''}`} onClick={() => setActiveTab('discovery')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>{t('tabs.discovery')}</span>
          </button>
          
          <button className={`tab-btn ${activeTab === 'uses_curiosities' ? 'active' : ''}`} onClick={() => setActiveTab('uses_curiosities')}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A5 5 0 0 0 8 8c0 1 .5 2.5 1.5 3.5.7.8 1.3 1.5 1.5 2.5h4zM9 18h6M10 22h4"/>
            </svg>
            <span>{t('tabs.uses')}</span>
          </button>
        </div>

        {/* Coluna Direita: Conteúdo Ativo */}
        <div className="tab-content">
          
          {/* ABA 1: GERAL */}
          {activeTab === 'general' && (
            <div className="properties-grid">
              <p style={{ fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {element.summary}
              </p>
              
              <div className="property-row">
                <span className="property-label">{t('properties.atomicMass')}</span>
                <span className="property-value">{element.mass} u</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.physicalState')}</span>
                <span className="property-value" style={{ color: stateColors[element.state], fontWeight: 'bold' }}>
                  {t(`states.${element.state}`)}
                </span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.groupPeriod')}</span>
                <span className="property-value">{t('properties.group')} {element.group || 'N/A'}, {t('properties.period')} {element.period}</span>
              </div>
              
              {/* Painel de Estabilidade (Verde se Estável, Vermelho se Radioativo) */}
              {element.radioativo || element.sintetico ? (
                <div style={{ 
                  margin: '1rem 0 0.5rem 0', 
                  padding: '0.85rem', 
                  borderRadius: '8px', 
                  background: 'rgba(239, 68, 68, 0.08)',
                  border: '1px solid rgba(239, 68, 68, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.85rem', color: '#EF4444' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                      <line x1="12" y1="9" x2="12" y2="13"/>
                      <line x1="12" y1="17" x2="12.01" y2="17"/>
                    </svg>
                    <span>
                      {element.radioativo && element.sintetico 
                        ? t('stability.radioactiveSynthetic') 
                        : element.radioativo 
                          ? t('stability.radioactive') 
                          : t('stability.synthetic')}
                    </span>
                  </div>
                  {element.meiaVidaTexto && (
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      <strong>{t('stability.referenceHalfLife')}</strong> {element.meiaVidaTexto}
                      {element.meiaVidaObservacao && <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{element.meiaVidaObservacao}</div>}
                    </div>
                  )}
                </div>
              ) : (
                <div style={{ 
                  margin: '1rem 0 0.5rem 0', 
                  padding: '0.85rem', 
                  borderRadius: '8px', 
                  background: 'rgba(16, 185, 129, 0.08)',
                  border: '1px solid rgba(16, 185, 129, 0.2)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.4rem'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold', fontSize: '0.85rem', color: '#10B981' }}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    <span>{t('stability.stable')}</span>
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    {element.meiaVidaTexto || t('stability.stableHalfLife')}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ABA 2: PROPRIEDADES FÍSICO-QUÍMICAS */}
          {activeTab === 'properties' && (
            <div className="properties-grid">
              <div className="property-row">
                <span className="property-label">{t('properties.electronegativity')}</span>
                <span className="property-value">{element.electronegativity !== null ? element.electronegativity : 'N/A'}</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.meltingPoint')}</span>
                <span className="property-value">{element.meltingPoint !== null ? `${element.meltingPoint} °C` : 'N/A'}</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.boilingPoint')}</span>
                <span className="property-value">{element.boilingPoint !== null ? `${element.boilingPoint} °C` : 'N/A'}</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.density')}</span>
                <span className="property-value">
                  {element.densidadeValor !== undefined && element.densidadeValor !== null ? `${element.densidadeValor} ${element.densidadeUnidade || 'g/cm³'}` : 'N/A'}
                </span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.electronAffinity')}</span>
                <span className="property-value">{element.afinidadeEletronica !== null ? `${element.afinidadeEletronica} kJ/mol` : 'N/A'}</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.firstIonization')}</span>
                <span className="property-value">{element.primeiraIonizacao !== null ? `${element.primeiraIonizacao} kJ/mol` : 'N/A'}</span>
              </div>
            </div>
          )}

          {/* ABA 3: ESTRUTURA ATÔMICA */}
          {activeTab === 'electron' && (
            <div className="bohr-model-container">
              <div className="bohr-canvas-wrapper" style={{ width: '150px', height: '150px' }}>
                <div className="atom-nucleus" style={{ '--element-color': elementColor }}>
                  {element.symbol}
                </div>
                
                {element.shells && element.shells.map((numElectrons, index) => {
                  const orbitSize = 40 + index * 18;
                  return (
                    <div 
                      key={index} 
                      className="atom-orbit" 
                      style={{ 
                        width: `${orbitSize}px`, 
                        height: `${orbitSize}px`,
                        animationDuration: `${12 + index * 4}s`
                      }}
                    >
                      {Array.from({ length: numElectrons }).map((_, elecIndex) => {
                        const angle = (360 / numElectrons) * elecIndex;
                        return (
                          <div 
                            key={elecIndex} 
                            className="atom-electron" 
                            style={{
                              left: 'calc(50% - 3px)',
                              top: 'calc(50% - 3px)',
                              transform: `rotate(${angle}deg) translate(${orbitSize / 2}px) rotate(-${angle}deg)`,
                              '--element-color': elementColor
                            }} 
                          />
                        );
                      })}
                    </div>
                  );
                })}
              </div>

              <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <div className="property-row">
                  <span className="property-label">{t('properties.shells')}</span>
                  <span className="property-value">{(element.shells || []).join(', ')}</span>
                </div>
                <div className="property-row">
                  <span className="property-label">{t('properties.valenceElectrons')}</span>
                  <span className="property-value">{element.eletronsValenca !== null ? element.eletronsValenca : 'N/A'}</span>
                </div>
                <div className="config-text-display" style={{ fontSize: '0.8rem', padding: '0.5rem' }}>
                  <span style={{ color: 'var(--text-muted)' }}>{t('properties.config')} </span>
                  <span style={{ color: elementColor, fontWeight: 'bold' }}>{element.electronConfigAbreviada || element.electronConfig}</span>
                </div>
              </div>
            </div>
          )}

          {/* ABA 4: DESCOBERTA */}
          {activeTab === 'discovery' && (
            <div className="properties-grid">
              <div className="property-row">
                <span className="property-label">{t('properties.discoveryYear')}</span>
                <span className="property-value" style={{ fontWeight: '600' }}>
                  {element.descobertaAno === 'pré-história' ? t('properties.unknownAntiquity') : (element.descobertaAno || t('properties.unknownAntiquity'))}
                </span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.discoverer')}</span>
                <span className="property-value">{element.descobertaPor || 'N/A'}</span>
              </div>
              <div className="property-row">
                <span className="property-label">{t('properties.location')}</span>
                <span className="property-value">{element.descobertaLocal || 'N/A'}</span>
              </div>
              {element.descobertaObservacao && (
                <div style={{ 
                  marginTop: '0.75rem', 
                  padding: '0.65rem', 
                  borderRadius: '8px', 
                  background: 'rgba(255,255,255,0.02)', 
                  border: '1px solid var(--border-glass)',
                  fontSize: '0.8rem',
                  lineHeight: '1.5',
                  color: 'var(--text-secondary)'
                }}>
                  <strong>{t('properties.details')}</strong> {element.descobertaObservacao}
                </div>
              )}
            </div>
          )}

          {/* ABA 5: APLICAÇÕES E CURIOSIDADES */}
          {activeTab === 'uses_curiosities' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ marginBottom: '0.4rem', fontSize: '0.85rem', color: elementColor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('properties.practicalUses')}</h4>
                {element.uses && element.uses.length > 0 ? (
                  <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
                    {element.uses.map((use, i) => <li key={i}>{use}</li>)}
                  </ul>
                ) : (
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{t('properties.noUses')}</p>
                )}
              </div>

              {element.curiosidades && element.curiosidades.length > 0 && (
                <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '0.75rem' }}>
                  <h4 style={{ marginBottom: '0.4rem', fontSize: '0.85rem', color: elementColor, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{t('properties.didYouKnow')}</h4>
                  <ul style={{ paddingLeft: '1.2rem', fontSize: '0.8rem', lineHeight: '1.5', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.3rem', listStyleType: 'square' }}>
                    {element.curiosidades.map((curio, i) => <li key={i}>{curio}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
