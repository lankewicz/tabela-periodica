import { readFileSync } from 'fs';

const data = JSON.parse(readFileSync('d:\\programas\\tabela-periodica\\src\\data\\tabela_periodica_elementos_ptbr_v2_1_meia_vida.json', 'utf8'));

const mapped = data.elementos.filter(el => el.categoria === 'lantanídeo' || el.categoria === 'actinídeo').map(el => ({
  num: el.numero_atomico,
  sym: el.simbolo,
  cat: el.categoria,
  pos: el.posicao_tabela,
  p: el.periodo,
  g: el.grupo_iupac
}));
console.log(JSON.stringify(mapped, null, 2));
