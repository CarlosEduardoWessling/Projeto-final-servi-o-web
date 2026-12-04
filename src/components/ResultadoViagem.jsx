import { useState } from 'react';
import { moeda, numeroBR } from '../utils/calcularViagem.js';
import ConversaoMoedas from './ConversaoMoedas.jsx';

export function montarResumo(resultado) {
  return `RotaCerta — estimativa de viagem\nCusto total: ${moeda(resultado.custoTotal)}\nPor pessoa: ${moeda(resultado.custoPorPessoa)}\nDistância: ${numeroBR(resultado.distanciaTotal)} km\nCombustível: ${moeda(resultado.custoCombustivel)}\nPedágios: ${moeda(resultado.custoPedagios)}\nExtras: ${moeda(resultado.custoExtras)}\nValores aproximados.`;
}

export default function ResultadoViagem({ resultado, onNovo, cotacoes }) {
  const [mensagem, setMensagem] = useState('');
  if (!resultado) return null;

  async function copiar() {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard indisponível');
      await navigator.clipboard.writeText(montarResumo(resultado));
      setMensagem('Resumo copiado!');
    } catch { setMensagem('Não foi possível copiar automaticamente neste navegador.'); }
  }

  async function compartilhar() {
    if (!navigator.share) { await copiar(); return; }
    try {
      await navigator.share({ title: 'Minha viagem — RotaCerta', text: montarResumo(resultado) });
      setMensagem('Resumo compartilhado.');
    } catch (erro) {
      if (erro?.name !== 'AbortError') setMensagem('Não foi possível compartilhar.');
    }
  }

  return <section className="results-card" aria-labelledby="titulo-resultado">
    <div className="result-topline"><span className="section-number">02 / RESULTADO</span><span className="result-status">ESTIMATIVA CONCLUÍDA ✓</span></div>
    <h2 id="titulo-resultado">Pronto, aqui está sua estimativa.</h2>
    <p className="result-caption">Custo total aproximado da viagem</p>
    <p className="result-total">{moeda(resultado.custoTotal)}</p>
    <div className="result-stats">
      <div><small>Por pessoa</small><strong>{moeda(resultado.custoPorPessoa)}</strong></div>
      <div><small>Distância total</small><strong>{numeroBR(resultado.distanciaTotal)} km</strong></div>
      <div><small>Combustível estimado</small><strong>{numeroBR(resultado.litros, 2)} L</strong></div>
    </div>
    <div className="breakdown"><h3>Para onde vai o dinheiro?</h3>
      <div><span>Combustível</span><strong>{moeda(resultado.custoCombustivel)}</strong></div>
      <div><span>Pedágios</span><strong>{moeda(resultado.custoPedagios)}</strong></div>
      <div><span>Outras despesas</span><strong>{moeda(resultado.custoExtras)}</strong></div>
    </div>
    <ConversaoMoedas reais={resultado.custoTotal} cotacoes={cotacoes} />
    <div className="result-actions"><button type="button" className="reset-btn" onClick={copiar}>Copiar resumo</button><button type="button" className="reset-btn" onClick={compartilhar}>Compartilhar</button><button className="text-link new-calc-btn" type="button" onClick={onNovo}>Fazer outro cálculo ↗</button></div>
    <p role="status" aria-live="polite" className="status-calculo">{mensagem}</p>
    <p className="result-note">Valores estimados: consumo real, pedágios e despesas podem variar.</p>
  </section>;
}
