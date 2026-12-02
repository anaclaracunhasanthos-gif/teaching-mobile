# Relatório — Aula 05: EDA / Permanência
## Boss Fight — Teste Cego por Pares
**Data da verificação registrada:** 02/12/2026

### Objetivo
Avaliar a clareza e a facilidade de uso do filtro de indicadores, preservando a lógica da aplicação.

### Resultados da verificação funcional
Conforme o registro do repositório, inicialmente eram exibidos três indicadores. Ao ativar o filtro, foram exibidos dois indicadores em atenção e o controle apresentou o texto “Mostrar todos”. Ao desativá-lo, os três indicadores voltaram a aparecer. Os testes de domínio, a verificação de tipos e a verificação de contraste passaram; o comando `npm run conferir` registrou 5/5.

### Análise de usabilidade assistida por IA

- **Possível barreira:** dificuldade de identificar se o filtro está ativo e como retornar à lista completa.
- **Melhoria existente na interface:** o controle apresenta o rótulo “Mostrar todos” quando o filtro está ativo, indicando a ação disponível.
- **Resultado da verificação automatizada registrada:** o filtro alternou corretamente entre dois indicadores em atenção e os três indicadores da lista completa.
- **Benefício esperado:** facilitar a identificação do estado do filtro e da ação de retorno.

### Barreiras e correções documentadas na auditoria do código

A revisão retrospectiva do baseline `5246230`, registrada em [AUDITORIA_INTERFACE.md](./AUDITORIA_INTERFACE.md), identificou:

| Barreira | Correção documentada |
|---|---|
| Filtro sem papel, nome e dica acessíveis | Inclusão de propriedades de acessibilidade no controle |
| Ausência de feedback visual durante o toque | Estilo dependente do estado pressed |
| Alvo de toque sem altura mínima explícita | Área de toque com altura mínima de 48 dp |

Essas barreiras foram identificadas por análise retrospectiva do código, não por observação confirmada da dupla visitante. As correções são melhorias documentadas na implementação; não há comprovação de que tenham ocorrido após o teste cego. As evidências atuais estão em [EVIDENCIA_ANTES_DEPOIS.md](./EVIDENCIA_ANTES_DEPOIS.md).

### Teste cego por pares

A atividade exige que outra dupla utilize a interface durante 60 segundos, sem orientação. As barreiras acima são hipóteses de usabilidade, não observações confirmadas de uma dupla visitante. As melhorias já constam da interface, mas não há registro que comprove que foram realizadas em resposta ao teste cego. A validação por pares e o resultado após eventual correção permanecem sem confirmação.

### Conclusão
A verificação registrada indica que o filtro funciona conforme esperado. A conclusão sobre a experiência da dupla depende do registro da observação e da correção correspondente.

Fonte: https://github.com/anaclaracunhasanthos-gif/teaching-mobile/blob/main/lessons/3/aula05-eda/docs/TESTE_CRUZADO.md
