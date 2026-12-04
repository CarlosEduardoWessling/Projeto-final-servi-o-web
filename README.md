# RotaCerta - Calculadora de Custo de Viagem

**Aluno:** Carlos Eduardo Wessling  
**Disciplina:** Programação Para Web 1

## Sobre o projeto

O RotaCerta é uma calculadora para ter uma ideia de quanto vai custar uma viagem de carro. Basta colocar a distância, o consumo do veículo, o preço do combustível e, se tiver, os valores de pedágio e outras despesas. O site mostra o custo total e quanto ficaria para cada pessoa.

Eu já tinha feito essa calculadora no Projeto Incremental 2, usando HTML, CSS e JavaScript. Neste trabalho final, passei o projeto para React, mantendo a ideia original e acrescentando algumas funções.

## O que que dá para fazer

- Calcular o gasto de combustível e o custo total da viagem.
- Incluir a volta e dividir o valor entre os passageiros.
- Consultar os cálculos anteriores, que ficam salvos no próprio navegador.
- Ver uma conversão aproximada do resultado para dólar e euro.
- Copiar ou compartilhar o resultado, quando o navegador permitir.

## O que mudou com React

Antes, eu usava JavaScript para pegar os valores dos campos e atualizar os resultados diretamente no HTML. Agora, a página foi dividida em componentes React, como o formulário, o resultado e o cabeçalho.

Usei `useState` para controlar os dados e `useEffect` para salvar informações no `localStorage` e consultar as cotações. Também separei a calculadora, o histórico e a página sobre o projeto usando React Router. A consulta de moedas é feita com uma API pública.

## Como executar

É preciso ter o Node.js instalado. Depois de abrir a pasta do projeto no VS Code, execute:

`npm install`

`npm run dev`

O terminal vai mostrar o endereço para abrir o site no navegador, geralmente `http://localhost:5173/`.

## Links

- **Repositório do projeto:** https://github.com/CarlosEduardoWessling/Projeto-final-servi-o-web
- **Site no GitHub Pages:** https://carloseduardowessling.github.io/Projeto-final-servi-o-web/
- **Meu site pessoal (Projeto 1):** https://carloseduardowessling.github.io/Projeto-Incremental-PW/

O RotaCerta funciona sem cadastro. Os resultados são estimativas, e os dados do histórico ficam salvos apenas no navegador usado.
