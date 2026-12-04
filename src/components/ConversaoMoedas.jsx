import { numeroBR } from '../utils/calcularViagem.js';

const dolar = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const euro = new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' });

export default function ConversaoMoedas({ reais, cotacoes }) {
  return <section className="exchange-panel" aria-labelledby="titulo-cambio">
    <div className="exchange-heading">
      <div><h3 id="titulo-cambio">Conversão aproximada</h3><p>Quanto esse orçamento representa em dólar e euro?</p></div>
      <button className="link-action" type="button" onClick={cotacoes.atualizar} disabled={cotacoes.status === 'carregando'}>Atualizar cotações</button>
    </div>
    {cotacoes.status === 'carregando' && <p role="status">Consultando taxas de câmbio…</p>}
    {cotacoes.status === 'erro' && <p className="exchange-error" role="status">{cotacoes.erro}</p>}
    {cotacoes.status === 'pronto' && <>
      <div className="exchange-values">
        <div><small>Em dólares (USD)</small><strong>{dolar.format(reais * cotacoes.dados.USD.taxa)}</strong></div>
        <div><small>Em euros (EUR)</small><strong>{euro.format(reais * cotacoes.dados.EUR.taxa)}</strong></div>
      </div>
      <p className="exchange-source">Base: 1 BRL = {numeroBR(cotacoes.dados.USD.taxa, 5)} USD ({cotacoes.dados.USD.data}); {numeroBR(cotacoes.dados.EUR.taxa, 5)} EUR ({cotacoes.dados.EUR.data}). Fonte: API Frankfurter. Taxas de referência, não uma cotação de compra em tempo real.</p>
    </>}
  </section>;
}
