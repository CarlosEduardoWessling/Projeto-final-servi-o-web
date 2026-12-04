export default function ComoFunciona() {
  const etapas = [
    ['Informe o trajeto', 'Digite a distância da ida e marque se também vai voltar.'],
    ['Adicione os gastos', 'Informe consumo, combustível, pedágios e possíveis despesas extras.'],
    ['Veja o total', 'O serviço estima o valor da viagem e divide igualmente entre os participantes.'],
  ];
  return (
    <section className="container how-section" id="como-funciona" aria-labelledby="titulo-como-funciona">
      <div className="how-heading"><span className="section-number">ENTENDA O CÁLCULO</span><h2 id="titulo-como-funciona">Conta simples.<br />Decisão mais fácil.</h2></div>
      <div className="steps">
        {etapas.map(([titulo, descricao], i) => (
          <article key={titulo}><span className="step-index">{String(i + 1).padStart(2, '0')}</span><h3>{titulo}</h3><p>{descricao}</p></article>
        ))}
      </div>
      <p className="how-formula"><strong>Fórmula:</strong> (distância total ÷ consumo em km/L) × preço do litro + pedágios + outras despesas.</p>
    </section>
  );
}
