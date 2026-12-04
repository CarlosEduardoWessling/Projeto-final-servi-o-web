# Sugestão de apresentação do RotaCerta (5 a 7 minutos)

**1. Apresentação (40 s)**

"Este é o RotaCerta, uma calculadora de custo de viagem. Eu tinha desenvolvido ela no Projeto Incremental 2, usando JavaScript puro. Neste projeto final, refiz a aplicação em React para melhorar a organização e trabalhar os conceitos vistos nas aulas."

**2. Mostrar o repositório (50 s)**

Abrir o GitHub. Mostrar `src/components`, `src/pages`, `src/services`, `src/hooks` e `src/utils`. Explicar que o cálculo ficou separado da interface e que o README apresenta as etapas.

**3. Componentes e estados (1 min)**

Mostrar `App.jsx`, `FormularioViagem.jsx` e `ResultadoViagem.jsx`. Explicar que os dados digitados são guardados no `useState`, e o React atualiza a tela sem precisar usar `getElementById` ou manipulação manual do DOM.

**4. Histórico e efeitos (1 min)**

Fazer um cálculo, abrir a página Histórico e carregar uma viagem antiga. Mostrar o `useEffect` usado para salvar o histórico no `localStorage`. Excluir um item e demonstrar que a mudança é refletida na tela.

**5. Serviço externo e recursos do navegador (1 min)**

Mostrar a conversão aproximada para dólar/euro, explicar `fetch`, `Promise.all`, `async/await` e o tratamento de falhas. Clicar em Copiar resumo ou Compartilhar. Explicar que a API pode falhar e não atrapalha o cálculo em reais.

**6. Navegação e publicação (1 min)**

Abrir as três páginas e mostrar que o React Router organiza a navegação. Demonstrar a aplicação publicada no GitHub Pages, incluindo uma visualização mobile. Comentar que o build é gerado pelo Vite e publicado via GitHub Actions.

**7. Encerramento (30 s)**

"A principal diferença foi deixar o código mais organizado, separando a lógica de cálculo da interface. Agora o RotaCerta tem componentes reutilizáveis, estados, efeitos, consumo de API, histórico e páginas, mantendo a ideia original da calculadora de viagem."
