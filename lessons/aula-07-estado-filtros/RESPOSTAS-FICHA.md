# Aula 07 — Respostas comentadas para revisão

## M1 — Estado da tela
- Verificar carregamento e erro antes da lista.
- Distinguir base vazia de filtro sem resultado.
- Tentar novamente: carregando e nova resposta simulada.

Reflexão: mensagens distintas informam corretamente o usuário e permitem recuperar uma falha.

## M2 — Busca e filtros
- Campo controlado: value={busca} onChangeText={setBusca}.
- Normalizar os dois textos com trim().toLowerCase().
- Combinar texto e categoria com &&.
- Calcular visiveis sem substituir a coleção original.

Reflexão: os critérios devem ser simultâneos e limpar filtros deve restaurar todos os registros.

## M3 — Lista com identidade
- data={visiveis}.
- keyExtractor={item => String(item.id)}.
- Desenhar o item recebido por renderItem.

Reflexão: o ID permanece estável mesmo quando a lista muda de ordem.

## M4 — Resumo visual
- Cartões e barras derivados do mesmo recorte da lista.
- EDA: apenas percentuais nas barras; estudantes em texto.
- Escala comum: contagem de memórias ou 0–100%.
- Mostrar nome, valor e unidade em texto.

Reflexão: a visualização deve representar os registros filtrados sem misturar unidades nem depender apenas de cores.

## Evidências
As quatro funções estão implementadas em projeto/src/missoes.mjs. A avaliação isolada registrada em projeto/VALIDACAO.md em 02/12/2026 informa 20/20 critérios e 10/10. Essa nota é da rubrica das funções, não a nota oficial ou a nota declarada da prática. Testes manuais de interface e a entrega da ficha não foram confirmados. Não foram enviados dados ao professor.
