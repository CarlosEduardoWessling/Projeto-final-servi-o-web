// Duas requisições independentes, executadas simultaneamente com Promise.all.
// A API Frankfurter é pública e não exige chave. Cotação é informativa, não em tempo real.
const URL_BASE = 'https://api.frankfurter.dev/v2/rate/brl';

async function buscarMoeda(moeda, signal, buscar) {
  const resposta = await buscar(`${URL_BASE}/${moeda}`, { signal });
  if (!resposta.ok) throw new Error(`Falha HTTP ${resposta.status} ao consultar ${moeda.toUpperCase()}.`);
  const dados = await resposta.json();
  if (!Number.isFinite(dados.rate) || dados.rate <= 0 ||
      String(dados.base).toUpperCase() !== 'BRL' ||
      String(dados.quote).toUpperCase() !== moeda.toUpperCase() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(dados.date)) {
    throw new Error('A API devolveu dados de câmbio inválidos.');
  }
  return { taxa: dados.rate, data: dados.date };
}

export async function buscarCotacoes(signal, buscar = fetch) {
  const [usd, eur] = await Promise.all([
    buscarMoeda('usd', signal, buscar),
    buscarMoeda('eur', signal, buscar),
  ]);
  return { USD: usd, EUR: eur };
}
