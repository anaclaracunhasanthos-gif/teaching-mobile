# Evidências — Aula 07

Preencha a ficha interativa para registrar nomes e autoavaliação. Este roteiro pode ficar no repositório **sem dados pessoais**; guarde documentos identificados apenas no canal privado de entrega.

| Informação | Registro da equipe |
|---|---|
| Trilha | Memórias / EDA — funções avaliadas |
| Commit avaliado | `a604892` — [execução GitHub Actions](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47119766012) |
| Arquivos alterados | `src/missoes.mjs` — implementação avaliada |
| Nota do avaliador original (`npm test`, mesmo script de `npm run nota`) | 10,0/10,0 — 100/100 XP, confirmados no log de 03/12/2026 |
| Critérios que passaram | 20/20 confirmados no GitHub Actions em 03/12/2026: M1 2/2, M2 3/3, M3 2/2, M4 3/3 |
| Critérios ainda pendentes ou falhando | Nenhuma falha na rubrica de funções; teste de integridade do starter na QA docente falhou porque o exercício foi implementado; interface e dispositivo aguardam evidência |
| Dispositivo, navegador, orientação e largura | Pendente |

## Testes observados no app

| Teste | Esperado | Observado / evidência |
|---|---|---|
| Busca e categoria | Recorte correto; coleção preservada | Não testado |
| Período EDA | Apenas período selecionado, combinado com filtros | Não testado / não se aplica |
| Limpar | Todos os registros reaparecem | Não testado |
| Carregando / vazio / erro | Mensagens distintas e recuperação | Não testado |
| Dois cartões e retorno | Detalhe correspondente; filtro preservado ao voltar | Não testado |
| Gráfico e cartões | Mesmo recorte; unidades claras | Não testado |
| Teclado, toque, orientação | Controles alcançáveis e texto legível | Não testado |
| Leitor de tela disponível | Rótulos e valores compreensíveis | Não testado |

## Explicação da equipe

Qual mudança resolveu o problema? Por que o filtro não deve apagar a coleção?

A implementação de filtros, gerenciamento de estados e atualização dos gráficos resolveu o problema. O filtro deve produzir um recorte dos dados sem apagar a coleção original, permitindo recuperar todos os registros ao limpar os filtros.

## Uso de IA

Ferramenta, tarefa, parte aproveitada, alterações humanas e verificação executada. Se não usou, registre “Não utilizada”.

ChatGPT: apoio na implementação, correção e documentação; a verificação isolada da rubrica está registrada em VALIDACAO.md. Alterações humanas específicas não foram documentadas.

## Próxima ação

Registre o próximo ajuste ou teste, incluindo o que ainda não foi executado em dispositivo real.

Validar a interface em diferentes dispositivos, teclado, toque e leitor de tela, registrando os resultados efetivamente observados.

## Complementação da evidência técnica — 03/12/2026

- [Log da avaliação original e compilação TypeScript](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47119766012): resultado confirmado 10/10, 20/20 critérios, 100 XP. A nota é formativa do código, não nota oficial.
- [Workflow de evidências complementares](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/workflows/complementar-aula07.yml): executa o avaliador original, gera JSON/HTML/PDF com hash do código e commit, exporta o app Web e testa navegação, filtros, estados, resumo e duas larguras em Chromium. Consulte o resultado e o artefato antes de considerar os testes concluídos. Não se trata de um teste em aparelho físico.
- O teste G0 de integridade do starter da QA original permanece intocado. A implementação em src/missoes.mjs é solicitada pelo próprio enunciado; a divergência desse arquivo não invalida a rubrica de funções.
- Não foi feita submissão à planilha do professor. A ficha identificada, autoavaliação, testes pessoais e entrega oficial devem ser confirmados separadamente.
