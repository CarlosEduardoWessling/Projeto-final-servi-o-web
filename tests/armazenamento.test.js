import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAVE_FORMULARIO, CHAVE_HISTORICO, carregarFormulario, carregarHistorico, salvarJson } from '../src/services/armazenamento.js';

function storage() {
  const dados = new Map();
  return {
    getItem: (chave) => dados.get(chave) ?? null,
    setItem: (chave, valor) => dados.set(chave, valor),
  };
}

test('formulário usa exemplo inicialmente e restaura valores guardados', () => {
  const s = storage();
  assert.equal(carregarFormulario(s).distancia, '300');
  salvarJson(CHAVE_FORMULARIO, { distancia: '500', consumo: '10', idaVolta: true }, s);
  assert.equal(carregarFormulario(s).distancia, '500');
  assert.equal(carregarFormulario(s).idaVolta, true);
});

test('histórico é vazio quando não existe ou tem JSON inválido', () => {
  const s = storage();
  assert.deepEqual(carregarHistorico(s), []);
  s.setItem(CHAVE_HISTORICO, '{erro');
  assert.deepEqual(carregarHistorico(s), []);
});

test('histórico mantém até 20 entradas válidas', () => {
  const s = storage();
  const lista = Array.from({length: 22}, (_, i) => ({ id: `id${i}`, dados: {}, resultado: { custoTotal: i } }));
  salvarJson(CHAVE_HISTORICO, lista, s);
  assert.equal(carregarHistorico(s).length, 20);
});
