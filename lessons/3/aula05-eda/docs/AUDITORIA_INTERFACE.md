# M1 — Scanner de Barreiras

## Revisão retrospectiva do baseline

Em 2026-12-02, o baseline do commit `5246230` foi revisado no código. Este registro retrospectivo não substitui a observação presencial de 60 segundos antes da edição.

| # | Barreira identificada no baseline | Evidência no código | Quem pode ser prejudicado? | Prioridade |
|---|---|---|---|---|
| 1 | O botão de filtro não declarava papel, nome acessível nem dica da ação. | O `Pressable` não tinha propriedades `accessibilityRole`, `accessibilityLabel` ou `accessibilityHint`. | Pessoas que usam leitor de tela. | alta |
| 2 | O botão não tinha feedback visual específico enquanto pressionado. | O estilo era um array estático, sem estado `pressed`. | Pessoas que precisam de confirmação visual da interação. | média |
| 3 | O alvo de toque não tinha tamanho mínimo explícito. | O estilo definia `paddingVertical`, mas não garantia `minHeight: 48`. | Pessoas com limitações motoras ou que tocam em telas pequenas. | média |

## Barreiras priorizadas na implementação

1. Nome, papel e dica acessíveis no controle de filtro.
2. Feedback ao pressionar e área de toque mínima explícita.

## Limite deste registro

As observações acima foram extraídas do baseline do Git, não anotadas durante o exercício inicial. A observação presencial da dupla autora não foi documentada.
