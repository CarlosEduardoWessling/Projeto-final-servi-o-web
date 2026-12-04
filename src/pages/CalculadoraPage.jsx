import Apresentacao from '../components/Apresentacao.jsx';
import FormularioViagem from '../components/FormularioViagem.jsx';
import ResultadoViagem from '../components/ResultadoViagem.jsx';
import BarraLateral from '../components/BarraLateral.jsx';
import ComoFunciona from '../components/ComoFunciona.jsx';

export default function CalculadoraPage({ dados, resultado, erro, status, alterarCampo, calcular, restaurar, novoCalculo, cotacoes, ultimoSalvo }) {
  return <main>
    <Apresentacao />
    <div className="container workspace" id="calculadora">
      <div className="workspace-main">
        <FormularioViagem dados={dados} status={status} onAlterar={alterarCampo} onCalcular={calcular} onRestaurar={restaurar} />
        {erro && <div className="error-message" role="alert">{erro}</div>}
        <ResultadoViagem key={ultimoSalvo ?? 'sem-calculo'} resultado={resultado} onNovo={novoCalculo} cotacoes={cotacoes} />
      </div>
      <BarraLateral />
    </div>
    <ComoFunciona />
  </main>;
}
