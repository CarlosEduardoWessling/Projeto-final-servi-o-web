import { moeda, numeroBR } from '../utils/calcularViagem.js';

export default function HistoricoPage({ historico, onReutilizar, onExcluir, onLimpar }) {
  return <main className="container page-main">
    <div className="page-heading"><p className="section-number">MINHAS VIAGENS</p><h1>Histórico de cálculos</h1><p>Os últimos 20 cálculos ficam salvos neste navegador. Você pode consultar, refazer ou apagar quando quiser.</p></div>
    {historico.length === 0 ? <section className="content-card empty-history">
      <h2>Nenhuma viagem salva ainda.</h2>
      <p>Faça um cálculo para ver o histórico aparecer aqui.</p>
      <button className="calculate-btn compact" onClick={() => onReutilizar(null)}>Abrir calculadora →</button>
    </section> : <>
      <div className="history-toolbar"><strong>{historico.length} cálculo(s) salvo(s)</strong><button className="reset-btn" onClick={() => { if (window.confirm('Apagar todo o histórico salvo neste navegador?')) onLimpar(); }}>Apagar todo o histórico</button></div>
      <div className="history-grid">
        {historico.map(item => <article className="content-card history-item" key={item.id}>
          <div className="history-meta"><span>{new Date(item.criadoEm).toLocaleString('pt-BR')}</span><span>{item.dados.idaVolta ? 'Ida e volta' : 'Somente ida'}</span></div>
          <h2>{moeda(item.resultado.custoTotal)}</h2>
          <div className="history-stats"><span>{numeroBR(item.resultado.distanciaTotal)} km</span><span>{moeda(item.resultado.custoPorPessoa)} por pessoa</span></div>
          <div className="history-actions"><button className="calculate-btn compact" onClick={() => onReutilizar(item.dados)}>Refazer cálculo →</button><button className="reset-btn" onClick={() => onExcluir(item.id)}>Excluir</button></div>
        </article>)}
      </div>
    </>}
    <p className="privacy-note">Os dados são guardados apenas no localStorage deste navegador, e não são enviados para nenhum servidor do RotaCerta.</p>
  </main>;
}
