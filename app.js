// Blog de leituras anuais.
// Os dados ficam na pasta "anos": um arquivo por ano (ex.: anos/2026.json)
// e a lista de anos em anos/index.json.

const conteudo = document.getElementById("conteudo");
const topo = document.getElementById("topo");
const marca = `<a class="marca" href="#">Leituras do ano</a>`;

async function carregar(caminho) {
  // Na prévia, os dados vêm embutidos na página; no site, vêm dos arquivos.
  if (window.DADOS_EMBUTIDOS && caminho in window.DADOS_EMBUTIDOS) {
    return window.DADOS_EMBUTIDOS[caminho];
  }
  const resposta = await fetch(caminho, { cache: "no-cache" });
  if (!resposta.ok) throw new Error("Não encontrei " + caminho);
  return resposta.json();
}

function esc(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

function plural(n) { return n === 1 ? "1 livro" : n + " livros"; }

async function paginaInicial() {
  document.title = "Leituras do ano";
  const indice = await carregar("anos/index.json");
  const anos = [...indice.anos].sort((a, b) => b - a);
  const dados = await Promise.all(anos.map(a => carregar(`anos/${a}.json`).catch(() => null)));
  topo.innerHTML = `${marca}
    <h1>${esc(indice.titulo || "Leituras do ano")}</h1>
    <p class="intro">${esc(indice.descricao || "")}</p>`;
  conteudo.innerHTML = `
    <ul class="anos">
      ${anos.map((ano, i) => {
        const livros = dados[i] ? dados[i].livros : [];
        return `
        <li><a href="#${esc(ano)}">
          <span class="ano">${esc(ano)}</span>
          <span class="lado">
            <span class="pilha">${livros.slice(0, 6).map(l => `<img src="${esc(l.capa)}" alt="">`).join("")}</span>
            <span class="qtd">${livros.length ? plural(livros.length) : esc((dados[i] && dados[i].aviso) || "")}</span>
          </span>
        </a></li>`;
      }).join("")}
    </ul>`;
}

async function paginaDoAno(ano) {
  const dados = await carregar(`anos/${ano}.json`);
  document.title = `Leituras de ${ano}`;
  topo.innerHTML = `${marca}<br>
    <a class="voltar" href="#">← Todos os anos</a>
    <h1>${esc(dados.titulo || "Leituras de " + ano)}</h1>
    ${dados.introducao ? `<p class="intro">${esc(dados.introducao)}</p>` : ""}`;
  conteudo.innerHTML = `
    ${dados.livros.length ? "" : `<p class="aviso">${esc(dados.aviso || "A lista deste ano ainda não foi publicada.")}</p>`}
    <ol class="livros">
      ${dados.livros.map((livro, i) => {
        const paragrafos = [].concat(livro.resenha || []);
        return `
        <li class="livro">
          <img class="capa" src="${esc(livro.capa)}" alt="Capa de ${esc(livro.titulo)}" loading="lazy">
          <div>
            <h2>${esc(livro.titulo)}</h2>
            <p class="autor">${esc(livro.autor)}</p>
            <div class="resenha">${paragrafos.map(p => `<p>${esc(p)}</p>`).join("")}</div>
          </div>
        </li>`;
      }).join("")}
    </ol>`;
}

async function rotear() {
  const ano = location.hash.replace(/^#\/?/, "");
  try {
    if (/^\d{4}$/.test(ano)) await paginaDoAno(ano);
    else await paginaInicial();
  } catch (erro) {
    topo.innerHTML = `${marca}<br><a class="voltar" href="#">← Todos os anos</a>`;
    conteudo.innerHTML = `<p class="aviso">Não consegui carregar esta página. (${esc(erro.message)})</p>`;
  }
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", rotear);
rotear();
