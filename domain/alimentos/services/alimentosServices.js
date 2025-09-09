class AlimentosService {
  async buscarAlimento(nome) {
    // Monta a URL da API, usando encodeURIComponent para evitar erros com espaços e acentos
    const url = `https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(nome)}&search_simple=1&action=process&json=1`;

    const res = await fetch(url);
    const data = await res.json();

    if (!data.products?.length) return null;

    // Pega até 5 produtos e retorna apenas os campos de interesse
    return data.products.slice(0, 5).map(p => ({
      // Nome do produto ou "Sem nome" caso esteja vazio
      nome: p.product_name || "Sem nome",
      // Calorias por 100g (ou null se não houver informação)
      calorias: p.nutriments?.["energy-kcal_100g"] ?? null,
      proteina: p.nutriments?.["proteins_100g"] ?? null,
      carboidratos: p.nutriments?.["carbohydrates_100g"] ?? null
    }));
  }
}

module.exports = new AlimentosService()