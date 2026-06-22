import React, { useState } from 'react';

export default function AdminEditor({ elements, onClose, onSave, language, t }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedNum, setSelectedNum] = useState(1);
  
  // Find current element data
  const originalElement = elements.find(el => el.numero_atomico === selectedNum);
  
  // Local state for the form inputs
  const [formData, setFormData] = useState({
    nome_pt: originalElement.nome.pt_BR,
    nome_en: originalElement.nome.en,
    simbolo: originalElement.simbolo,
    massa: originalElement.massa_atomica_aproximada || '',
    grupo_iupac: originalElement.grupo_iupac || '',
    grupo_nome: originalElement.grupo_nome || '',
    familia: originalElement.familia || '',
    periodo: originalElement.periodo,
    bloco: originalElement.bloco,
    estado_ambiente: originalElement.estado_ambiente,
    radioativo: originalElement.radioativo,
    sintetico: originalElement.sintetico,
    meia_vida: typeof originalElement.meia_vida === 'object' ? originalElement.meia_vida?.texto_pt_BR || '' : originalElement.meia_vida || '',
    eletronegatividade: originalElement.propriedades.eletronegatividade_pauling || '',
    ponto_fusao: originalElement.propriedades.ponto_fusao_celsius || '',
    ponto_ebulicao: originalElement.propriedades.ponto_ebulicao_celsius || '',
    densidade_valor: originalElement.propriedades.densidade?.valor || '',
    densidade_unidade: originalElement.propriedades.densidade?.unidade || 'g/cm³',
    densidade_obs: originalElement.propriedades.densidade?.observacao || '',
    curiosidade_curta: originalElement.curiosidade_curta || '',
    aplicacoes: (originalElement.aplicacoes || []).join(', '),
    curiosidades: (originalElement.curiosidades || []).join('\n')
  });

  // Handle selecting an element from the list
  const handleSelectElement = (num) => {
    setSelectedNum(num);
    const el = elements.find(e => e.numero_atomico === num);
    setFormData({
      nome_pt: el.nome.pt_BR,
      nome_en: el.nome.en,
      simbolo: el.simbolo,
      massa: el.massa_atomica_aproximada !== null ? el.massa_atomica_aproximada : '',
      grupo_iupac: el.grupo_iupac !== null ? el.grupo_iupac : '',
      grupo_nome: el.grupo_nome || '',
      familia: el.familia || '',
      periodo: el.periodo,
      bloco: el.bloco,
      estado_ambiente: el.estado_ambiente,
      radioativo: el.radioativo,
      sintetico: el.sintetico,
      meia_vida: typeof el.meia_vida === 'object' ? el.meia_vida?.texto_pt_BR || '' : el.meia_vida || '',
      eletronegatividade: el.propriedades.eletronegatividade_pauling !== null ? el.propriedades.eletronegatividade_pauling : '',
      ponto_fusao: el.propriedades.ponto_fusao_celsius !== null ? el.propriedades.ponto_fusao_celsius : '',
      ponto_ebulicao: el.propriedades.ponto_ebulicao_celsius !== null ? el.propriedades.ponto_ebulicao_celsius : '',
      densidade_valor: el.propriedades.densidade?.valor !== null ? el.propriedades.densidade?.valor : '',
      densidade_unidade: el.propriedades.densidade?.unidade || 'g/cm³',
      densidade_obs: el.propriedades.densidade?.observacao || '',
      curiosidade_curta: el.curiosidade_curta || '',
      aplicacoes: (el.aplicacoes || []).join(', '),
      curiosidades: (el.curiosidades || []).join('\n')
    });
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    
    // Construct updated element object
    const updatedElement = {
      numero_atomico: selectedNum,
      simbolo: formData.simbolo,
      nome: {
        pt_BR: formData.nome_pt,
        en: formData.nome_en
      },
      massa_atomica_aproximada: formData.massa !== '' ? parseFloat(formData.massa) : null,
      grupo_iupac: formData.grupo_iupac !== '' ? parseInt(formData.grupo_iupac) : null,
      grupo_nome: formData.grupo_nome || null,
      familia: formData.familia || '',
      periodo: parseInt(formData.periodo),
      bloco: formData.bloco,
      estado_ambiente: formData.estado_ambiente,
      radioativo: !!formData.radioativo,
      sintetico: !!formData.sintetico,
      meia_vida: formData.meia_vida || null,
      propriedades: {
        ...originalElement.propriedades,
        eletronegatividade_pauling: formData.eletronegatividade !== '' ? parseFloat(formData.eletronegatividade) : null,
        ponto_fusao_celsius: formData.ponto_fusao !== '' ? parseFloat(formData.ponto_fusao) : null,
        ponto_ebulicao_celsius: formData.ponto_ebulicao !== '' ? parseFloat(formData.ponto_ebulicao) : null,
        densidade: {
          valor: formData.densidade_valor !== '' ? parseFloat(formData.densidade_valor) : null,
          unidade: formData.densidade_unidade,
          observacao: formData.densidade_obs || null
        }
      },
      curiosidade_curta: formData.curiosidade_curta || null,
      aplicacoes: formData.aplicacoes.split(',').map(s => s.trim()).filter(Boolean),
      curiosidades: formData.curiosidades.split('\n').map(s => s.trim()).filter(Boolean)
    };

    onSave(updatedElement);
  };

  // Filter elements list
  const filteredElements = elements.filter(el => 
    el.numero_atomico.toString().includes(searchTerm) ||
    el.simbolo.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (el.nome.pt_BR && el.nome.pt_BR.toLowerCase().includes(searchTerm.toLowerCase())) ||
    (el.nome.en && el.nome.en.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="admin-editor-overlay" onClick={onClose}>
      <div className="admin-editor-panel" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="admin-header">
          <h2>{t('admin.title')}</h2>
          <button className="close-btn" onClick={onClose} aria-label={t('close')}>
            &times;
          </button>
        </div>

        {/* Content Body */}
        <div className="admin-body">
          {/* Left Column: Element List */}
          <div className="admin-left-col">
            <input 
              type="text" 
              className="admin-search-input"
              placeholder={t('admin.searchPlaceholder')} 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <div className="admin-elements-list">
              {filteredElements.map((el) => (
                <button 
                  key={el.numero_atomico}
                  className={`admin-list-item ${selectedNum === el.numero_atomico ? 'active' : ''}`}
                  onClick={() => handleSelectElement(el.numero_atomico)}
                >
                  <span className="el-num">{el.numero_atomico}</span>
                  <span className="el-sym">{el.simbolo}</span>
                  <span className="el-name">{language === 'en' ? el.nome.en : el.nome.pt_BR}</span>
                </button>
              ))}
              {filteredElements.length === 0 && (
                <div style={{ padding: '1rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {t('admin.noElement')}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="admin-right-col">
            <form onSubmit={handleSave} className="admin-form">
              <h3>{t('admin.editing')}: {language === 'en' ? originalElement.nome.en : originalElement.nome.pt_BR} ({originalElement.simbolo})</h3>
              
              <div className="form-grid">
                <div className="form-group">
                  <label>{t('admin.labels.namePt')}</label>
                  <input type="text" name="nome_pt" value={formData.nome_pt} onChange={handleInputChange} required />
                </div>
                
                <div className="form-group">
                  <label>{t('admin.labels.nameEn')}</label>
                  <input type="text" name="nome_en" value={formData.nome_en} onChange={handleInputChange} required />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.symbol')}</label>
                  <input type="text" name="simbolo" value={formData.simbolo} onChange={handleInputChange} required />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.mass')}</label>
                  <input type="number" step="any" name="massa" value={formData.massa} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.groupIupac')}</label>
                  <input type="number" name="grupo_iupac" value={formData.grupo_iupac} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.groupName')}</label>
                  <input type="text" name="grupo_nome" value={formData.grupo_nome} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.family')}</label>
                  <input type="text" name="familia" value={formData.familia} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.period')}</label>
                  <input type="number" name="periodo" value={formData.periodo} onChange={handleInputChange} min="1" max="7" required />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.block')}</label>
                  <select name="bloco" value={formData.bloco} onChange={handleInputChange}>
                    <option value="s">s</option>
                    <option value="p">p</option>
                    <option value="d">d</option>
                    <option value="f">f</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.physicalState')}</label>
                  <select name="estado_ambiente" value={formData.estado_ambiente} onChange={handleInputChange}>
                    <option value="sólido">{language === 'en' ? 'Solid' : 'Sólido'}</option>
                    <option value="líquido">{language === 'en' ? 'Liquid' : 'Líquido'}</option>
                    <option value="gasoso">{language === 'en' ? 'Gas' : 'Gasoso'}</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.halfLife')}</label>
                  <input type="text" name="meia_vida" value={formData.meia_vida} onChange={handleInputChange} placeholder="Ex: 5730 anos, 24.1 mil anos, Estável" />
                </div>

                <div className="form-group checkbox-group">
                  <label>
                    <input type="checkbox" name="radioativo" checked={formData.radioativo} onChange={handleInputChange} />
                    {t('admin.labels.radioactive')}
                  </label>
                </div>

                <div className="form-group checkbox-group">
                  <label>
                    <input type="checkbox" name="sintetico" checked={formData.sintetico} onChange={handleInputChange} />
                    {t('admin.labels.synthetic')}
                  </label>
                </div>
              </div>

              <h4 className="section-title">{t('tabs.properties')}</h4>
              <div className="form-grid">
                <div className="form-group">
                  <label>{t('admin.labels.electronegativity')}</label>
                  <input type="number" step="any" name="eletronegatividade" value={formData.eletronegatividade} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.meltingPoint')}</label>
                  <input type="number" step="any" name="ponto_fusao" value={formData.ponto_fusao} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.boilingPoint')}</label>
                  <input type="number" step="any" name="ponto_ebulicao" value={formData.ponto_ebulicao} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.densityValue')}</label>
                  <input type="number" step="any" name="densidade_valor" value={formData.densidade_valor} onChange={handleInputChange} />
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.densityUnit')}</label>
                  <select name="densidade_unidade" value={formData.densidade_unidade} onChange={handleInputChange}>
                    <option value="g/cm³">g/cm³</option>
                    <option value="g/L">g/L</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>{t('admin.labels.densityObs')}</label>
                  <input type="text" name="densidade_obs" value={formData.densidade_obs} onChange={handleInputChange} />
                </div>
              </div>

              <h4 className="section-title">{t('admin.labels.trivia')}</h4>
              <div className="form-group">
                <label>{t('admin.labels.summary')}</label>
                <textarea name="curiosidade_curta" rows="2" value={formData.curiosidade_curta} onChange={handleInputChange}></textarea>
              </div>

              <div className="form-group">
                <label>{t('admin.labels.uses')}</label>
                <input type="text" name="aplicacoes" value={formData.aplicacoes} onChange={handleInputChange} />
              </div>

              <div className="form-group">
                <label>{t('admin.labels.trivia')}</label>
                <textarea name="curiosidades" rows="4" value={formData.curiosidades} onChange={handleInputChange}></textarea>
              </div>

              <div className="form-actions">
                <button type="submit" className="save-btn">{t('admin.save')}</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
