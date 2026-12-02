# Relatório — Aula 05: EDA / Permanência
## Boss Fight — Teste Cego por Pares

### Objetivo
Avaliar a clareza e a acessibilidade do filtro de indicadores.

### Dificuldades observadas pela estudante
Segundo relato da estudante sobre a análise feita pela pessoa que testou, foram observadas dificuldades relacionadas à **acessibilidade, interação com os elementos e feedback visual**, especialmente a clareza da resposta visual ao toque.

### Análise técnica e melhorias
A auditoria da versão anterior (commit `5246230`) identificou ausência de informações acessíveis no botão de filtro, ausência de feedback visual específico ao toque e falta de altura mínima explícita para o alvo de toque. Na versão atual, o filtro possui propriedades de acessibilidade, feedback visual ao pressionar e altura mínima de 48 dp.

A auditoria confirma os problemas técnicos e as melhorias, enquanto a atribuição da observação à testagem é baseada no relato fornecido pela estudante. Não foi informada a sequência temporal entre o teste e cada correção.

### Verificação funcional — 02/12/2026
A verificação automatizada registrou 3 indicadores inicialmente, 2 após ativar o filtro e retorno aos 3 ao desativá-lo. Testes de domínio, tipagem e contraste passaram; `npm run conferir` marcou 5/5.

### Evidências e conclusão
As capturas da versão atual estão em [EVIDENCIA_ANTES_DEPOIS.md](./EVIDENCIA_ANTES_DEPOIS.md). A captura da versão anterior ainda precisa ser produzida. O relato da estudante e as melhorias técnicas estão documentados; o reteste positivo foi confirmado pela estudante e está registrado abaixo.

Ver também [TESTE_CRUZADO.md](./TESTE_CRUZADO.md) e [AUDITORIA_INTERFACE.md](./AUDITORIA_INTERFACE.md).

## Reteste pela estudante após as correções — confirmação da estudante

A estudante confirmou em 02/12/2026 que a própria estudante testou novamente o aplicativo após as melhorias e relatou **resultado positivo**: a utilização ficou mais fácil, com respostas visuais ao toque mais claras. Assim, **a etapa de confirmação do reteste pela estudante está concluída**, conforme o relato da estudante.

Este resultado é um relato da estudante transmitido pela estudante; não é uma observação presencial nem um teste independente realizado pela IA. A verificação técnica automatizada está registrada separadamente.
