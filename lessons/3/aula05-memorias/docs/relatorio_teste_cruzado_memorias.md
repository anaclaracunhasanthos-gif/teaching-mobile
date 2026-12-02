# Relatório — Aula 05: Memórias Quilombolas
## Boss Fight — Teste Cego por Pares
**Data da verificação registrada:** 02/12/2026

### Objetivo
Avaliar a clareza e a facilidade de seleção dos cartões de memórias e da apresentação das informações correspondentes.

### Resultados da verificação funcional
Conforme o registro do repositório, inicialmente eram exibidos três cartões, sem seleção. Ao selecionar um cartão, apareceu o texto “MEMÓRIA SELECIONADA” e o painel exibiu o título e o resumo. Ao tocar novamente no mesmo cartão, a seleção e o painel foram removidos. Os testes de domínio, a verificação de tipos e a verificação de contraste passaram; o comando `npm run conferir` registrou 5/5.

### Análise de usabilidade assistida por IA

- **Possível barreira:** dificuldade de identificar visualmente qual cartão está selecionado.
- **Melhoria existente na interface:** o cartão selecionado apresenta o texto “MEMÓRIA SELECIONADA”, acompanhado de um painel com título e resumo.
- **Resultado da verificação automatizada registrada:** a seleção exibiu a indicação textual e o painel; um novo toque removeu a seleção e o painel.
- **Benefício esperado:** facilitar o reconhecimento da memória selecionada sem depender apenas de sinais visuais.

### Barreiras e correções documentadas na auditoria do código

A revisão retrospectiva do baseline `5246230`, registrada em [AUDITORIA_INTERFACE.md](./AUDITORIA_INTERFACE.md), identificou:

| Barreira | Correção documentada |
|---|---|
| Cartão sem papel, nome, dica e estado acessíveis | Inclusão de propriedades de acessibilidade |
| Ausência de feedback visual durante o toque | Estilo dependente do estado pressed |
| Estado de seleção não comunicado explicitamente à tecnologia assistiva | Inclusão de estado selecionado acessível e indicação textual |

Essas barreiras foram identificadas por análise retrospectiva do código, não por observação confirmada da dupla visitante. As correções são melhorias documentadas na implementação; não há comprovação de que tenham ocorrido após o teste cego. As evidências atuais estão em [EVIDENCIA_ANTES_DEPOIS.md](./EVIDENCIA_ANTES_DEPOIS.md).

### Teste cego por pares

A atividade exige que outra dupla utilize a interface durante 60 segundos, sem orientação. As barreiras acima são hipóteses de usabilidade, não observações confirmadas de uma dupla visitante. As melhorias já constam da interface, mas não há registro que comprove que foram realizadas em resposta ao teste cego. A validação por pares e o resultado após eventual correção permanecem sem confirmação.

### Conclusão
A verificação registrada indica que a seleção e a remoção da seleção funcionam conforme esperado. A conclusão sobre a experiência da dupla depende do registro da observação e da correção correspondente.

Fonte: https://github.com/anaclaracunhasanthos-gif/teaching-mobile/blob/main/lessons/3/aula05-memorias/docs/TESTE_CRUZADO.md
