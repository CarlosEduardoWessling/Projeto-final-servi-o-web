export default function Apresentacao() {
  return (
    <section className="hero container" aria-labelledby="titulo-principal">
      <div className="hero-content">
        <p className="eyebrow"><span className="eyebrow-line" /> SIMPLES • RÁPIDO • GRATUITO</p>
        <h1 id="titulo-principal">Sua viagem começa com <em>uma boa conta.</em></h1>
        <p className="hero-subtitle">Descubra quanto vai gastar com combustível e despesas da estrada — e quanto fica para cada pessoa, sem atualizar a página.</p>
        <div className="hero-points" aria-label="Vantagens da calculadora">
          <span><span className="point-icon">✓</span> Sem cadastro</span>
          <span><span className="point-icon">✓</span> Resultado em segundos</span>
        </div>
      </div>
      <div className="hero-art" aria-hidden="true">
        <div className="art-orbit art-orbit-one" /><div className="art-orbit art-orbit-two" />
        <div className="art-route"><span className="art-point start" /><span className="route-dashes" /><span className="art-point end" /></div>
        <div className="art-distance">ESTIMATIVA DA ROTA <strong>↗</strong></div>
        <div className="art-pin">⌖</div>
      </div>
    </section>
  );
}
