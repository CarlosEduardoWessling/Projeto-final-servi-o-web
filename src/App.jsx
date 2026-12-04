import { useEffect, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Cabecalho from './components/Cabecalho.jsx';
import Rodape from './components/Rodape.jsx';
import CalculadoraPage from './pages/CalculadoraPage.jsx';
import HistoricoPage from './pages/HistoricoPage.jsx';
import SobrePage from './pages/SobrePage.jsx';
import { calcularViagem } from './utils/calcularViagem.js';
import { CHAVE_FORMULARIO, CHAVE_HISTORICO, DADOS_EXEMPLO, carregarFormulario, carregarHistorico, salvarJson } from './services/armazenamento.js';
import { useCotacoes } from './hooks/useCotacoes.js';

export default function App() {
  const navegar = useNavigate();
  const [dados, setDados] = useState(carregarFormulario);
  const [resultado, setResultado] = useState(null);
  const [erro, setErro] = useState('');
  const [status, setStatus] = useState('Preencha os campos para estimar o custo da viagem.');
  const [historico, setHistorico] = useState(carregarHistorico);
  const [ultimoSalvo, setUltimoSalvo] = useState(null);
  const cotacoes = useCotacoes();

  // Incremento 4: efeitos para persistir alterações do estado no navegador.
  useEffect(() => { salvarJson(CHAVE_FORMULARIO, dados); }, [dados]);
  useEffect(() => { salvarJson(CHAVE_HISTORICO, historico); }, [historico]);

  function alterarCampo(evento) {
    const { name, value, checked, type } = evento.target;
    setDados((atual) => ({ ...atual, [name]: type === 'checkbox' ? checked : value }));
    setResultado(null);
    setUltimoSalvo(null);
    setErro('');
    setStatus('Valores alterados. Clique em Calcular para atualizar.');
  }

  function calcular(evento) {
    evento.preventDefault();
    try {
      const estimativa = calcularViagem(dados);
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
      const item = { id, criadoEm: new Date().toISOString(), dados: { ...dados }, resultado: estimativa };
      setResultado(estimativa);
      setUltimoSalvo(id);
      setHistorico((anterior) => [item, ...anterior].slice(0, 20));
      setErro('');
      setStatus('Cálculo concluído e salvo no histórico deste navegador.');
    } catch (falha) {
      setResultado(null);
      setUltimoSalvo(null);
      setErro(falha instanceof Error ? falha.message : 'Erro inesperado no cálculo.');
      setStatus('Revise as informações e tente novamente.');
    }
  }

  function restaurar(evento) {
    evento.preventDefault();
    setDados({ ...DADOS_EXEMPLO });
    setResultado(null);
    setUltimoSalvo(null);
    setErro('');
    setStatus('Valores de exemplo restaurados.');
  }

  function reutilizar(dadosAnteriores) {
    if (dadosAnteriores) setDados({ ...DADOS_EXEMPLO, ...dadosAnteriores });
    setResultado(null);
    setUltimoSalvo(null);
    setErro('');
    setStatus(dadosAnteriores ? 'Dados do histórico carregados. Clique em Calcular.' : 'Pronto para calcular.');
    navegar('/');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  return <>
    <Cabecalho />
    <Routes>
      <Route path="/" element={<CalculadoraPage dados={dados} resultado={resultado} erro={erro} status={status} alterarCampo={alterarCampo} calcular={calcular} restaurar={restaurar} novoCalculo={() => { setResultado(null); setUltimoSalvo(null); setStatus('Altere os valores e calcule novamente.'); }} cotacoes={cotacoes} ultimoSalvo={ultimoSalvo} />} />
      <Route path="/historico" element={<HistoricoPage historico={historico} onReutilizar={reutilizar} onExcluir={(id) => setHistorico((atual) => atual.filter((item) => item.id !== id))} onLimpar={() => setHistorico([])} />} />
      <Route path="/sobre" element={<SobrePage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Rodape />
  </>;
}
