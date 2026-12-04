import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularViagem, moeda } from '../src/utils/calcularViagem.js';

const viagem = { distancia: '300', consumo: '12', preco: '6.20', passageiros: '2', pedagios: '0', extras: '0', idaVolta: false };

test('Calcula ida de 300 km: total R$ 155 e R$ 77,50 por pessoa', () => {
  const r = calcularViagem(viagem);
  assert.equal(r.custoTotal, 155);
  assert.equal(r.custoPorPessoa, 77.5);
  assert.equal(r.litros, 25);
});

test('Calcula ida e volta e soma pedágios e despesas', () => {
  const r = calcularViagem({ ...viagem, idaVolta: true, pedagios: '25', extras: '15' });
  assert.equal(r.distanciaTotal, 600);
  assert.equal(r.custoTotal, 350);
  assert.equal(r.custoPorPessoa, 175);
});

test('Aceita vírgula como separador decimal', () => {
  assert.equal(calcularViagem({ ...viagem, preco: '6,20' }).custoTotal, 155);
});

test('Impede consumo zero, preços negativos e número inválido de pessoas', () => {
  assert.throws(() => calcularViagem({ ...viagem, consumo: 0 }), /maiores que zero/);
  assert.throws(() => calcularViagem({ ...viagem, preco: -1 }), /negativos/);
  assert.throws(() => calcularViagem({ ...viagem, passageiros: 0 }), /entre 1 e 50/);
  assert.throws(() => calcularViagem({ ...viagem, passageiros: 1.5 }), /entre 1 e 50/);
});

test('Formata o total em reais', () => {
  assert.equal(moeda(155), 'R$ 155,00');
});
