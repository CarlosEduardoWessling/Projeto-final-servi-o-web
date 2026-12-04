export const CHAVE_HISTORICO = 'rotacerta:historico:v1';
export const CHAVE_FORMULARIO = 'rotacerta:formulario:v1';

export const DADOS_EXEMPLO = Object.freeze({
  distancia: '300', consumo: '12', preco: '6.20',
  passageiros: '2', pedagios: '0', extras: '0', idaVolta: false,
});

function lerJson(chave, fallback, armazenamento) {
  try {
    const texto = armazenamento?.getItem(chave);
    return texto ? JSON.parse(texto) : fallback;
  } catch { return fallback; }
}

export function carregarHistorico(armazenamento = globalThis.localStorage) {
  const itens = lerJson(CHAVE_HISTORICO, [], armazenamento);
  if (!Array.isArray(itens)) return [];
  return itens.filter((item) => item && typeof item.id === 'string'
    && item.dados && Number.isFinite(item.resultado?.custoTotal))
    .slice(0, 20);
}

export function carregarFormulario(armazenamento = globalThis.localStorage) {
  const salvo = lerJson(CHAVE_FORMULARIO, {}, armazenamento);
  if (!salvo || typeof salvo !== 'object' || Array.isArray(salvo)) return { ...DADOS_EXEMPLO };
  const atualizado = { ...DADOS_EXEMPLO };
  for (const chave of Object.keys(DADOS_EXEMPLO)) {
    if (chave === 'idaVolta') {
      if (typeof salvo[chave] === 'boolean') atualizado[chave] = salvo[chave];
    } else if (typeof salvo[chave] === 'string' && salvo[chave].length < 60) {
      atualizado[chave] = salvo[chave];
    }
  }
  return atualizado;
}

export function salvarJson(chave, valor, armazenamento = globalThis.localStorage) {
  try {
    armazenamento?.setItem(chave, JSON.stringify(valor));
    return true;
  } catch { return false; }
}
