# ersanbr.github.io — Página Acadêmica e Profissional

Site estático bilíngue (**Português / Inglês**) de **Ersan Rafael Holstein**, preparado para publicação direta no **GitHub Pages** (`https://ersanbr.github.io/`), consolidando produções científicas, projetos de código aberto, monografias e trajetória acadêmico-profissional com base nos registros públicos do **Currículo Lattes**, **ORCID** e **GitHub**.

---

## Estrutura dos Arquivos

| Arquivo | Finalidade |
| :--- | :--- |
| `index.html` | Estrutura semântica HTML5, metadados SEO (Open Graph, Twitter Card, JSON-LD `Person`) e conteúdo completo. |
| `styles.css` | Sistema visual editorial acadêmico, suporte a tema claro/escuro (`[data-theme="dark"]`), responsividade e folha de impressão (`@media print`). |
| `script.js` | Alternância PT-BR / EN, troca de tema, filtros por ano/tema/busca, cópia de citação **ABNT** e **BibTeX** e navegação acessível. |
| `.nojekyll` | Arquivo vazio essencial para que o GitHub Pages sirva os arquivos estáticos diretamente, sem processamento do Jekyll. |
| `favicon.svg` | Ícone vetorial com monograma `EH`. |
| `robots.txt` | Diretivas padrão de indexação apontando para o sitemap. |
| `sitemap.xml` | Mapa do site para mecanismos de busca. |

---

## Como Publicar em `https://ersanbr.github.io/`

### Opção 1: Via Git (linha de comando)

1. Clone o repositório do seu GitHub Pages (caso ainda não esteja clonado localmente):
   ```bash
   git clone https://github.com/ersanbr/ersanbr.github.io.git
   cd ersanbr.github.io
   ```
2. Copie **todos os arquivos desta pasta** (incluindo o arquivo oculto `.nojekyll`) para dentro do repositório clonado, substituindo os arquivos anteriores.
3. Confirme que `.nojekyll` está presente e faça o commit e push:
   ```bash
   git add -A
   git commit -m "Publica pagina academica bilingue (Lattes, ORCID e GitHub)"
   git push origin main
   ```
4. Aguarde cerca de 1 a 2 minutos e acesse `https://ersanbr.github.io/` (em *Settings → Pages* no GitHub, verifique se a origem está configurada como *Deploy from a branch* na branch `main` / `/ (root)`).

### Opção 2: Upload pela interface web do GitHub

1. Acesse `https://github.com/ersanbr/ersanbr.github.io`.
2. Clique em **Add file → Upload files**.
3. Arraste todos os arquivos desta pasta — **atenção para incluir o arquivo `.nojekyll`** (no Windows Explorer, habilite *"Itens ocultos"* na aba *Exibir* para visualizá-lo).
4. Clique em **Commit changes**.

---

## Como Testar Localmente Antes de Publicar

Execute um servidor HTTP local dentro desta pasta:

```powershell
python -m http.server 8080
```

Depois abra `http://localhost:8080` no navegador.

---

## Como Adicionar Novas Publicações ou Projetos no Futuro

1. **Nova publicação:**
   - Em `index.html`, duplique um bloco `<article class="card pub-card" ...>` dentro de `#pub-list`, atualizando `data-pub-id` (ex.: `pub-8`), `data-year`, `data-topic` (`avaliacao`, `orcamento` ou `teletrabalho`), título, coautores, evento, ISSN/ISBN/DOI e link.
   - Em `script.js`, adicione a chave correspondente (`pub-8`) dentro do objeto `CITATIONS` com os formatos `abnt` e `bibtex`.
2. **Novo projeto open source:**
   - Em `index.html`, adicione um novo `<article class="card project-card">` dentro de `.projects-grid` e adicione as chaves de tradução correspondentes em `I18N.pt` e `I18N.en` no `script.js`.
3. **Atualização de SEO:** atualize a data `<lastmod>` em `sitemap.xml` e a nota de atualização no rodapé em `index.html` e `script.js`.
