import CampoNumero from './CampoNumero.jsx';

export default function FormularioViagem({ dados, status, onAlterar, onCalcular, onRestaurar }) {
  const campos = [
    { id: 'distancia', nome: 'distancia', titulo: 'Distância (só ida)', unidade: 'km', min: '0.1', obrigatorio: true },
    { id: 'consumo', nome: 'consumo', titulo: 'Consumo do veículo', unidade: 'km/L', min: '0.1', obrigatorio: true },
    { id: 'preco', nome: 'preco', titulo: 'Preço do combustível', unidade: 'R$', prefixo: true, obrigatorio: true },
    { id: 'passageiros', nome: 'passageiros', titulo: 'Pessoas dividindo o custo', unidade: 'pessoa(s)', min: '1', max: '50', step: '1', inputMode: 'numeric', obrigatorio: true },
    { id: 'pedagios', nome: 'pedagios', titulo: 'Total de pedágios', unidade: 'R$', prefixo: true },
    { id: 'extras', nome: 'extras', titulo: 'Outras despesas', unidade: 'R$', prefixo: true },
  ];

  return (
    <section className="tool-card" aria-labelledby="titulo-calculadora">
      <div className="section-header">
        <span className="section-number">01 / FERRAMENTA</span>
        <h2 id="titulo-calculadora">Calcule sua viagem</h2>
        <p>Preencha os dados do trajeto e clique em calcular. O resultado aparece na hora, sem recarregar a página.</p>
      </div>
      <form id="form-viagem" onSubmit={onCalcular} onReset={onRestaurar}>
        <div className="form-grid">
          {campos.map((campo) => (
            <CampoNumero key={campo.id} {...campo} valor={dados[campo.nome]} onChange={onAlterar} />
          ))}
        </div>
        <label className="checkbox-row" htmlFor="ida-volta">
          <input type="checkbox" id="ida-volta" name="idaVolta" checked={dados.idaVolta} onChange={onAlterar} />
          <span><strong>Incluir volta pelo mesmo caminho</strong><small>A distância será duplicada. Pedágios e outras despesas devem ser informados já com o total dos dois trechos.</small></span>
        </label>
        <div className="form-actions">
          <button className="calculate-btn" type="submit">Calcular custo da viagem <span aria-hidden="true">→</span></button>
          <button className="reset-btn" type="reset">Restaurar exemplo</button>
        </div>
        <p className="status-calculo" role="status" aria-live="polite">{status}</p>
        <p className="form-footnote">* Campos obrigatórios. Os valores iniciais são apenas um exemplo e podem ser alterados.</p>
      </form>
    </section>
  );
}
