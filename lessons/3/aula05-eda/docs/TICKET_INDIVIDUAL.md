# Ticket individual — Aula 05 (EDA / Permanência)

**Nome:** Ana Clara Cunha Santos.

## 1. Qual barreira foi identificada antes da edição?
A revisão retrospectiva do código anterior (commit `5246230`) identificou que o filtro não possuía nome, papel ou dica acessível, não tinha feedback visual específico ao pressionar e não garantia altura mínima de toque de 48 dp. Essas constatações são da auditoria do código, não de observação presencial documentada.

## 2. Qual decisão de layout foi adotada?
O cabeçalho passou a utilizar uma imagem local decorativa e organização por Flexbox, para distribuir os elementos e melhorar a leitura sem alterar a lógica da Aula 04.

## 3. Qual decisão de acessibilidade/interação foi adotada e quem se beneficia?
Foram adicionados papel, nome e dica acessíveis ao filtro, feedback durante o toque e altura mínima de 48 dp. Isso beneficia usuários de leitores de tela e pessoas que precisam de uma área de toque maior.

## 4. O que a pessoa que testou encontrou?
Segundo relato de Ana Clara Cunha Santos, a própria estudante testou a interface e apontou dificuldades de acessibilidade, interação e clareza da resposta visual ao toque. A auditoria técnica também identificou problemas no filtro.

**Validação após o teste:** Após as melhorias no filtro (nome, papel e dica acessíveis, feedback ao pressionar e alvo de toque de pelo menos 48 dp), Ana Clara informou em 02/12/2026 que ela própria realizou um reteste e considerou a utilização mais fácil, com respostas visuais mais claras. Trata-se de relato da própria estudante sobre seu teste, não de observação presencial da IA.

## 5. Como foi utilizada a IA?
A IA auxiliou na análise retrospectiva do código, na redação da documentação e na organização das evidências. As informações foram confrontadas com os registros do repositório; a observação presencial não foi validada.

**Registro:** nome, relato da estudante e resultado do reteste documentados; a ordem exata de cada ajuste em relação ao primeiro teste não foi informada.
