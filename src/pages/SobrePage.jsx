import { Link } from 'react-router-dom';
export default function SobrePage() {
  return <main className="container page-main about-page">
    <div className="page-heading"><p className="section-number">SOBRE O PROJETO</p><h1>Um projeto que evoluiu com as aulas.</h1><p>O RotaCerta começou como um serviço web em HTML, CSS e JavaScript puro. Nesta versão, a mesma calculadora foi refeita com React.</p></div>
    <section className="content-card"><h2>O que o RotaCerta faz?</h2><p>Calcula uma estimativa de gastos de uma viagem de carro com combustível, pedágios e outros custos. Permite incluir a volta, dividir o valor entre pessoas, salvar um histórico local e consultar uma conversão aproximada para dólar e euro.</p></section>
    <section className="content-card"><h2>O que mudou com React?</h2>
      <div className="comparison-grid"><div><h3>Antes: JavaScript puro</h3><p>O formulário usava eventos e atualização direta do DOM. A interface e as regras eram mais próximas dos elementos da página.</p></div><div><h3>Agora: React</h3><p>A tela foi dividida em componentes. <code>useState</code> controla formulário, resultado e histórico. <code>useEffect</code> cuida do armazenamento e das consultas externas. As páginas são organizadas por rotas.</p></div></div>
    </section>
    <section className="content-card"><h2>Sobre as cotações</h2><p>As taxas são obtidas da API pública Frankfurter por meio de duas consultas assíncronas independentes. Os valores de câmbio são indicativos e podem estar defasados. Se a API estiver indisponível, a calculadora em reais continua funcionando normalmente.</p></section>
    <section className="content-card"><h2>Como funcionam os dados?</h2><p>O histórico e os valores do formulário ficam salvos apenas neste navegador usando localStorage. Não há conta de usuário, banco de dados ou servidor próprio.</p><p>A área de publicidade é apenas uma reserva visual, sem anúncios reais.</p></section>
    <div className="about-links"><Link className="calculate-btn compact" to="/">Voltar para a calculadora →</Link><a href="https://github.com/CarlosEduardoWessling/Site-Servi-o-Web-PW" target="_blank" rel="noopener noreferrer">Ver versão anterior ↗</a></div>
  </main>;
}
