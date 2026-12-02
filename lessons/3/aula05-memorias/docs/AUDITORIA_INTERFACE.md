# M1 — Scanner de Barreiras

## Revisão retrospectiva do baseline

Em 2026-12-02, o baseline do commit `5246230` foi revisado no código. Este registro retrospectivo não substitui a observação presencial de 60 segundos antes da edição.

| # | Barreira identificada no baseline | Evidência no código | Quem pode ser prejudicado? | Prioridade |
|---|---|---|---|---|
| 1 | O cartão acionável não declarava papel, nome acessível, dica nem estado selecionado. | O `Pressable` não definia propriedades `accessibilityRole`, `accessibilityLabel`, `accessibilityHint` ou `accessibilityState`. | Pessoas que usam leitor de tela. | alta |
| 2 | Não havia feedback visual específico enquanto o cartão era pressionado. | O estilo não dependia do estado `pressed`. | Pessoas que precisam de confirmação visual da interação. | média |
| 3 | A seleção era indicada principalmente pelo estilo do cartão e texto de ação, sem estado acessível explícito. | O baseline trocava “Toque para conhecer/fechar”, mas não informava `selected` à tecnologia assistiva. | Pessoas que usam leitor de tela. | alta |

## Barreiras priorizadas na implementação

1. Semântica acessível do cartão e anúncio do estado selecionado.
2. Feedback visual durante o toque.

## Limite deste registro

As observações acima foram extraídas do baseline do Git, não anotadas durante o exercício inicial. A observação presencial da dupla autora não foi documentada.
