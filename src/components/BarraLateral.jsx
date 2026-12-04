export default function BarraLateral() {
  return (
    <aside className="workspace-side" aria-label="Informações adicionais">
      <div className="ad-placeholder" aria-label="Área reservada para publicidade">
        <span className="ad-label">ESPAÇO PUBLICITÁRIO</span>
        <span className="ad-symbol" aria-hidden="true">▧</span>
        <strong>Seu anúncio aqui</strong>
        <small>300 × 250 • área demonstrativa</small>
      </div>
      <div className="side-tip"><span className="tip-icon">✦</span><strong>Dica de viagem</strong><p>Use o consumo médio real do seu veículo para ter uma estimativa mais próxima da realidade.</p></div>
    </aside>
  );
}
