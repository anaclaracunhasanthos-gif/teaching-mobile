# Evidências — Aula 07

Preencha a ficha interativa para registrar nomes e autoavaliação. Este roteiro pode ficar no repositório **sem dados pessoais**; guarde documentos identificados apenas no canal privado de entrega.

| Informação | Registro da equipe |
|---|---|
| Trilha | Memórias / EDA — funções avaliadas |
| Commit avaliado | Pendente |
| Arquivos alterados | `src/missoes.mjs` — implementação avaliada |
| Nota de `npm run nota` | Comando não confirmado; avaliação isolada: 10,0/10,0 |
| Critérios que passaram | 20/20 na avaliação isolada registrada em VALIDACAO.md em 02/12/2026 |
| Critérios ainda pendentes ou falhando | Nenhuma falha na rubrica isolada; testes de interface e dispositivo ainda não confirmados |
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
