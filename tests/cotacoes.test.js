import test from 'node:test';
import assert from 'node:assert/strict';
import { buscarCotacoes } from '../src/services/cotacoes.js';

const exemplo = (url) => {
  const usd = url.endsWith('/usd');
  return { ok: true, json: async () => ({ base: 'BRL', quote: usd ? 'USD' : 'EUR', date: '2026-12-02', rate: usd ? .19 : .16 }) };
};

test('consulta USD e EUR e valida os dois retornos', async () => {
  const urls = [];
  const resultado = await buscarCotacoes(undefined, async (url) => { urls.push(url); return exemplo(url); });
  assert.equal(resultado.USD.taxa, .19);
  assert.equal(resultado.EUR.data, '2026-12-02');
  assert.equal(urls.length, 2);
});

test('rejeita dados de API com moeda ou taxa inválida', async () => {
  await assert.rejects(buscarCotacoes(undefined, async () => ({ ok: true, json: async () => ({ rate: 0, base: 'USD', quote: 'EUR', date: 'x' }) })), /inválidos/);
});

test('rejeita erro HTTP', async () => {
  await assert.rejects(buscarCotacoes(undefined, async () => ({ ok: false, status: 503 })), /HTTP 503/);
});
