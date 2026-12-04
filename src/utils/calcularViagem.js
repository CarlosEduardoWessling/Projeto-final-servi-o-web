// Reaproveitamos a mesma regra de negócio da versão em JavaScript puro.
// A função não depende do React e pode ser testada separadamente.
export function lerNumero(valor, padrao = NaN) {
  if (valor == null || String(valor).trim() === '') return padrao;
  return Number(String(valor).trim().replace(',', '.'));
}

export function calcularViagem(entrada) {
  const { idaVolta } = entrada;
  const distancia = lerNumero(entrada.distancia);
  const consumo = lerNumero(entrada.consumo);
  const preco = lerNumero(entrada.preco);
  const pedagios = lerNumero(entrada.pedagios, 0);
  const extras = lerNumero(entrada.extras, 0);
  const passageiros = lerNumero(entrada.passageiros);

  const valores = [distancia, consumo, preco, pedagios, extras, passageiros];
  if (valores.some((valor) => !Number.isFinite(valor))) {
    throw new Error('Informe números válidos nos campos da calculadora.');
  }
  if (distancia <= 0 || consumo <= 0) {
    throw new Error('Distância e consumo precisam ser maiores que zero.');
  }
  if (preco < 0 || pedagios < 0 || extras < 0) {
    throw new Error('Preços e despesas não podem ser negativos.');
  }
  if (!Number.isInteger(passageiros) || passageiros < 1 || passageiros > 50) {
    throw new Error('Informe uma quantidade de pessoas entre 1 e 50.');
  }

  const distanciaTotal = distancia * (idaVolta ? 2 : 1);
  const litros = distanciaTotal / consumo;
  const custoCombustivel = litros * preco;
  const custoTotal = custoCombustivel + pedagios + extras;

  return {
    distanciaTotal,
    litros,
    custoCombustivel,
    custoPedagios: pedagios,
    custoExtras: extras,
    custoTotal,
    custoPorPessoa: custoTotal / passageiros,
  };
}

export function moeda(valor) {
  return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valor);
}

export function numeroBR(valor, casas = 1) {
  return new Intl.NumberFormat('pt-BR', { maximumFractionDigits: casas }).format(valor);
}
