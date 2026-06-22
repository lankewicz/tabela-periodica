import periodicDataPt from './tabela_periodica_elementos_ptbr_v2_1_meia_vida.json';
import periodicDataEn from './tabela_periodica_elementos_en_v2_1_meia_vida.json';

// Keep raw PT-BR database exports for default admin editor or simple imports
export const elements = periodicDataPt.elementos;

// Mapeamento de categorias para as classes CSS
const categoryMap = {
  // PT-BR
  'metal alcalino': 'alkali-metal',
  'metal alcalino-terroso': 'alkaline-earth',
  'metal de transição': 'transition-metal',
  'lantanídeo': 'lanthanide',
  'actinídeo': 'actinide',
  'metal pós-transição': 'post-transition',
  'metaloide': 'metalloid',
  'não metal diatômico': 'nonmetal',
  'não metal poliatômico': 'nonmetal',
  'halogênio': 'halogen',
  'gás nobre': 'noble-gas',
  // EN
  'alkali metal': 'alkali-metal',
  'alkaline earth metal': 'alkaline-earth',
  'transition metal': 'transition-metal',
  'lanthanide': 'lanthanide',
  'actinide': 'actinide',
  'post-transition metal': 'post-transition',
  'metalloid': 'metalloid',
  'diatomic nonmetal': 'nonmetal',
  'polyatomic nonmetal': 'nonmetal',
  'halogen': 'halogen',
  'noble gas': 'noble-gas'
};

// Mapeamento de estados físicos para as cores de estado
const stateMap = {
  // PT-BR
  'sólido': 'solid',
  'líquido': 'liquid',
  'gasoso': 'gas',
  'sintético': 'synthetic',
  // EN
  'solid': 'solid',
  'liquid': 'liquid',
  'gas': 'gas',
  'synthetic': 'synthetic'
};

// Returns raw elements array based on language
export function getRawElements(lang = 'pt') {
  return lang === 'en' ? periodicDataEn.elementos : periodicDataPt.elementos;
}

// Maps periodic table layout based on language
export function getPeriodicTableLayout(lang = 'pt') {
  const dataset = getRawElements(lang);
  return dataset.map(el => {
    const category = categoryMap[el.categoria] || 'unknown';
    let period = el.posicao_tabela?.periodo_visual || el.periodo;
    let group = el.posicao_tabela?.x || el.grupo_iupac;

    if (category === 'lanthanide') {
      period = 9;
      group = group + 1;
    } else if (category === 'actinide') {
      period = 10;
      group = group + 1;
    }

    return {
      number: el.numero_atomico,
      symbol: el.simbolo,
      name: lang === 'en' ? el.nome.en : el.nome.pt_BR,
      mass: el.massa_atomica_aproximada,
      category,
      period,
      group,
      state: stateMap[el.estado_ambiente] || 'solid'
    };
  });
}

// For backward compatibility, default layout mapped in PT
export const fullPeriodicTableLayout = getPeriodicTableLayout('pt');

// Helper para obter dados enriquecidos de um elemento pelo número atômico e idioma
export function getElementData(number, lang = 'pt') {
  // Lanthanide/Actinide placeholders
  if (number === 'lanthanide' || number === 'actinide') {
    return {
      number: number === 'lanthanide' ? '57-71' : '89-103',
      symbol: number === 'lanthanide' ? 'La-Lu' : 'Ac-Lr',
      name: lang === 'en' ? (number === 'lanthanide' ? 'Lanthanides' : 'Actinides') : (number === 'lanthanide' ? 'Lantanídeos' : 'Actinídeos'),
      category: number,
      summary: lang === 'en' 
        ? (number === 'lanthanide' 
            ? 'The lanthanide series consists of 15 metallic chemical elements with atomic numbers 57 through 71, from lanthanum through lutetium.' 
            : 'The actinide series consists of 15 metallic chemical elements with atomic numbers 89 through 103, from actinium through lawrencium.')
        : (number === 'lanthanide'
            ? 'A série dos lantanídeos é composta por 15 elementos metálicos com números atômicos de 57 a 71, do lantânio ao lutécio.'
            : 'A série dos actinídeos é composta por 15 elementos metálicos com números atômicos de 89 a 103, do actínio ao laurêncio.'),
      isPlaceholder: true
    };
  }

  const dataset = getRawElements(lang);
  const el = dataset.find(e => e.numero_atomico === number);
  if (!el) return null;

  const category = categoryMap[el.categoria] || 'unknown';
  let period = el.posicao_tabela?.periodo_visual || el.periodo;
  let group = el.posicao_tabela?.x || el.grupo_iupac;

  if (category === 'lanthanide') {
    period = 9;
    group = group + 1;
  } else if (category === 'actinide') {
    period = 10;
    group = group + 1;
  }

  return {
    number: el.numero_atomico,
    symbol: el.simbolo,
    name: lang === 'en' ? el.nome.en : el.nome.pt_BR,
    nameEn: el.nome.en,
    mass: el.massa_atomica_aproximada,
    category,
    period,
    group,
    state: stateMap[el.estado_ambiente] || 'solid',
    estadoAmbienteTexto: el.estado_ambiente,
    radioativo: el.radioativo,
    sintetico: el.sintetico,
    
    // Propriedades físicas e químicas
    electronegativity: el.propriedades.eletronegatividade_pauling,
    meltingPoint: el.propriedades.ponto_fusao_celsius,
    boilingPoint: el.propriedades.ponto_ebulicao_celsius,
    densidadeValor: el.propriedades.densidade?.valor,
    densidadeUnidade: el.propriedades.densidade?.unidade,
    afinidadeEletronica: el.propriedades.afinidade_eletronica_kj_mol,
    primeiraIonizacao: el.propriedades.primeira_energia_ionizacao_kj_mol,

    // Estrutura atômica
    shells: el.estrutura_atomica.distribuicao_eletronica_por_camadas,
    electronConfig: el.estrutura_atomica.configuracao_eletronica,
    electronConfigAbreviada: el.estrutura_atomica.configuracao_eletronica_abreviada,
    eletronsValenca: el.estrutura_atomica.numero_eletrons_valencia,
    valenciasComuns: el.estrutura_atomica.valencias_comuns,
    isotoposEstaveis: el.estrutura_atomica.isotopos_estaveis,

    // Descoberta
    descobertaAno: el.descoberta.ano_texto || el.descoberta.ano,
    descobertaPor: el.descoberta.descoberto_por,
    descobertaLocal: el.descoberta.local,
    descobertaObservacao: el.descoberta.observacao,

    // Curiosidades e Aplicações
    summary: el.curiosidade_curta || el.curiosidades?.[0] || (lang === 'en' ? 'No descriptive data available.' : 'Sem dados descritivos disponíveis.'),
    curiosidades: el.curiosidades || [],
    uses: el.aplicacoes || [],

    // Meia Vida
    meiaVidaTexto: el.meia_vida?.texto_pt_BR,
    meiaVidaClassificacao: el.meia_vida?.classificacao,
    meiaVidaObservacao: el.meia_vida?.observacao
  };
}
