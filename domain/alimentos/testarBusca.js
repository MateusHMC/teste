// Compatível com node-fetch v3 em CommonJS
const fetch = (...args) => import('node-fetch').then(({ default: fetch }) => fetch(...args));

async function buscarAlimento(nome) {
  const url = `http://localhost:3000/buscar?nome=${encodeURIComponent(nome)}`;
  
  try {
    const res = await fetch(url);
    const data = await res.json();

    console.log("Resultado da busca:");
    console.log(data);
  } catch (err) {
    console.error("Erro ao buscar alimento:", err.message);
  }
}

// Altere o nome aqui se quiser testar outro alimento
buscarAlimento("banana");
