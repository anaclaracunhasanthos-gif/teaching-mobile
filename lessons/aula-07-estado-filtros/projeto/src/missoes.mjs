// Aula 07 — implementações das quatro missões. Dados didáticos, sem registros reais.
export function classificarTela(status, base, visiveis) {
  if (status === 'carregando') return 'carregando';
  if (status === 'erro') return 'erro';
  if (base.length === 0) return 'vazia';
  return visiveis.length === 0 ? 'semResultado' : 'conteudo';
}
export function filtrar(registros, busca, categoria = 'Todas', periodo = 'Todos') {
  const termo = String(busca ?? '').trim().toLowerCase();
  return registros.filter((item) =>
    String(item.titulo).trim().toLowerCase().includes(termo) &&
    (categoria === 'Todas' || item.categoria === categoria) &&
    (periodo === 'Todos' || item.periodo === periodo)
  );
}
export function prepararLista(visiveis) {
  return visiveis.map((item) => ({ key: String(item.id), item }));
}
export function resumir(visiveis, trilha) {
  if (!visiveis.length) return { total: 0, segundo: 0, barras: [] };
  if (trilha === 'memorias') {
    const contagens = new Map();
    for (const item of visiveis) contagens.set(item.categoria, (contagens.get(item.categoria) ?? 0) + 1);
    const maior = Math.max(...contagens.values());
    return {
      total: visiveis.length,
      segundo: contagens.size,
      barras: [...contagens].map(([nome, valor]) => ({
        nome, valor, unidade: 'memórias', largura: (valor / maior) * 100,
        texto: `${nome}: ${valor} memórias`
      }))
    };
  }
  return {
    total: visiveis.length,
    segundo: visiveis.filter((item) => item.categoria === 'atencao').length,
    barras: visiveis.filter((item) => item.unidade === '%' && typeof item.valor === 'number' &&
      Number.isFinite(item.valor) && item.valor >= 0 && item.valor <= 100).map((item) => {
      const nome = `${item.titulo} · ${item.periodo || 'sem período'}`;
      return { nome, valor: item.valor, unidade: '%', largura: item.valor, texto: `${nome}: ${item.valor}%` };
    })
  };
}
