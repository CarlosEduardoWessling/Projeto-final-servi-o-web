import { useEffect, useState } from 'react';
import { buscarCotacoes } from '../services/cotacoes.js';

export function useCotacoes() {
  const [tentativa, setTentativa] = useState(0);
  const [estado, setEstado] = useState({ status: 'carregando', dados: null, erro: '' });

  useEffect(() => {
    const controller = new AbortController();
    setEstado({ status: 'carregando', dados: null, erro: '' });
    buscarCotacoes(controller.signal)
      .then((dados) => {
        if (!controller.signal.aborted) setEstado({ status: 'pronto', dados, erro: '' });
      })
      .catch(() => {
        if (!controller.signal.aborted) setEstado({
          status: 'erro', dados: null,
          erro: 'Não foi possível consultar o câmbio agora. A calculadora continua funcionando em reais.',
        });
      });
    return () => controller.abort();
  }, [tentativa]);

  return { ...estado, atualizar: () => setTentativa((n) => n + 1) };
}
