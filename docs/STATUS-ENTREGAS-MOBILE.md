# Status das atividades de Mobile — 03/12/2026

## Código
A validação automática do aluno, execução 47088973322, foi concluída com sucesso:
- Aula 04: EDA e Memórias, TypeScript.
- Aulas 05 e 06: Memórias, navegação e formulário, verificações, contraste, testes e exportação Web.
- Aula 05: EDA, verificações, contraste, testes e exportação Web.
- Aula 07: rubrica e compilação.
- Estruturas de dados: oito fases.

Evidência: https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47088973322

## Respostas
- [Ficha 06 — respostas conceituais e reflexões](../lessons/aula-06-navegacao-formularios/RESPOSTAS-FICHA.md).
- [Ficha 07 — respostas conceituais e reflexões](../lessons/aula-07-estado-filtros/RESPOSTAS-FICHA.md).
- [Evidências da aula 07](../lessons/aula-07-estado-filtros/projeto/EVIDENCIAS.md).

## Testes complementares
Na execução 47089623465, o teste Chromium de PDF, hash e recibo simulado passou, assim como os contratos das aulas 06/07 e avaliador Expo. O teste de integridade do starter falhou porque o arquivo de exercícios foi implementado; o teste espera o arquivo original. A rubrica do professor não foi modificada para ocultar a falha. O diagnóstico HTTP posterior foi pulado.
Evidência: https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47089623465

## Limites
Não há confirmação de entrega oficial das fichas, de todos os testes manuais ou da configuração administrativa do Pages. A geração de recibo testada foi simulada, não uma submissão real. As notas automáticas não equivalem à nota docente.

## Revisão complementar — 03/12/2026
- [Validação mais recente das atividades do aluno](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47119766012): concluída com sucesso no commit a604892.
- [Publicação dos aplicativos Expo Web](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47119766197): concluída com sucesso no mesmo commit.
- [QA de entregas](https://github.com/anaclaracunhasanthos-gif/teaching-mobile/actions/runs/47089623465): o teste G0 compara o hash do arquivo de exercícios `projeto/src/missoes.mjs` com o starter sem respostas do professor. O hash esperado é `cb8b0cc58fb558a377a4eebb9c21baeb425c364d`; o arquivo implementado tem hash `4578152574e6ced9b4aa8cb13eff0dba1dd81a42`. O teste não mede o funcionamento das missões; o starter público manda editar precisamente essas quatro funções. Não se deve reverter a solução nem alterar o teste ou a rubrica para torná-lo verde. O restante da validação de código da Aula 07 passou. O diagnóstico HTTP não foi executado naquela rodada.
- Os tickets individuais e relatos de reteste EDA e Memórias constam nas respectivas pastas docs da Aula 05. O reteste informado foi individual; não há confirmação de teste independente por pares.
- As fichas de respostas estão no GitHub. A submissão oficial e recibos reais permanecem sem comprovação; não foram efetuados envios à planilha do professor nesta revisão.
