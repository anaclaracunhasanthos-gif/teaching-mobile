# Aula 06 — Respostas comentadas para revisão

Trilha de referência: Memórias Quilombolas. Na trilha EDA, substituir memorias por acoes quando se tratar de ações de apoio.

## M1 — Rotas
- Lista: app/memorias/index.tsx (no aplicativo integrado, app/index.tsx).
- Detalhe: app/memorias/[id].tsx.
- Formulário: app/memorias/nova.tsx.
- Layout: retornar Stack.

Reflexão: a rota dinâmica identifica cada registro; a rota fixa abre o formulário. Stack organiza o histórico.

## M2 — Navegação
- Abrir: router.push(destino).
- Localizar: itens.find(item => String(item.id) === id).
- ID ausente: mostrar Registro não encontrado e opção de retorno.
- Voltar: canGoBack() ? back() : replace(lista).

Reflexão: push preserva a lista; o retorno alternativo evita deixar o usuário preso quando não há histórico.

## M3 — Formulário
- Campo controlado: value={titulo} onChangeText={setTitulo}.
- Aplicar trim() ao título e ao resumo.
- Erro no título se t.length < 3.
- Erro no resumo se r.length < 10.

Reflexão: validar depois de remover espaços impede registros vazios e fornece orientação específica.

## M4 — Cadastro
- Validar antes de criar; interromper se inválido.
- Armazenar na coleção compartilhada.
- Após sucesso, router.replace(detalheCriado).
- Bloquear uma segunda submissão com enviando.current.

Reflexão: compartilhar a coleção permite consultar o novo item; substituir a rota evita reabrir o formulário salvo e o bloqueio previne duplicação.

## Evidências
A implementação de Memórias inclui app/memorias/[id].tsx, app/memorias/nova.tsx e src/registro.tsx. A validação automatizada de Mobile de 02/12/2026 foi bem-sucedida (Actions 46988292985). Isso não confirma individualmente todos os cenários práticos do formulário. As escolhas acima são respostas conceituais; a prática, o aparelho utilizado e a entrega da ficha precisam de confirmação real. Não foram enviados dados ao professor.
