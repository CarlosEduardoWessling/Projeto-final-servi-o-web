# Checklist antes de entregar

- [ ] Verificar se `npm install`, `npm test` e `npm run build` funcionam na pasta do projeto.
- [ ] Criar repositório público **novo** para a versão React, sem apagar o repositório antigo.
- [ ] Enviar **o conteúdo** da pasta do projeto (inclusive `.github/workflows/deploy.yml`), não o ZIP como um único arquivo.
- [ ] Confirmar que `.github/workflows/deploy.yml` existe no GitHub e que a branch principal é `main`.
- [ ] Em Settings → Pages → Source, escolher **GitHub Actions**.
- [ ] Abrir a aba Actions e conferir se o workflow terminou sem erros.
- [ ] Visitar a URL real do Pages e confirmar se funciona, inclusive em aba anônima.
- [ ] Testar no site publicado: ida, ida e volta, divisão por pessoas, formulário inválido e restaurar.
- [ ] Testar histórico: salvar, recarregar a página, reutilizar, excluir e limpar.
- [ ] Testar menu Calculadora / Histórico / Sobre e tela de celular.
- [ ] Testar cotação da API quando houver conexão. Se falhar, a mensagem de indisponibilidade deve aparecer sem interromper a calculadora.
- [ ] Testar copiar/compartilhar resumo. Alguns navegadores exigem HTTPS (fornecido pelo Pages).
- [ ] Atualizar o README com os links reais da versão React e da publicação.
- [ ] Gravar vídeo mostrando repositório, componentes, useState, useEffect, API, rotas e demonstração publicada.
- [ ] Entregar e-mail com **repositório, aplicação publicada e vídeo**. Testar todos os links em janela anônima.
