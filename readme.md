# Site Pessoal - André Batista

Site pessoal hospedado em [andrebatista.dev.br](https://andrebatista.dev.br), bilíngue (PT-BR e EN), gerado com [Eleventy](https://www.11ty.dev/).

## Estrutura

```
site-pessoal/
├── src/
│   ├── _data/
│   │   ├── site.json        # Nome, e-mail e links (CV em PDF, Lattes, LinkedIn, ORCID, GitHub)
│   │   ├── books.json       # Lista de livros
│   │   ├── apps.json        # Lista de aplicações
│   │   ├── i18n.json        # Todos os textos do site em PT e EN
│   │   ├── routes.json      # URLs de cada página em cada idioma
│   │   └── languages.json   # Idiomas gerados
│   ├── _includes/
│   │   └── base.njk         # Layout (cabeçalho, menu, seletor de idioma, rodapé)
│   └── pages/               # Cada arquivo gera a página nos dois idiomas
│       ├── home.njk         # /        e /en/
│       ├── books.njk        # /livros/ e /en/books/
│       ├── apps.njk         # /apps/   e /en/apps/
│       └── cv.njk           # /cv/     e /en/cv/
├── css/                     # Estilos (tema ativo: style-tech-academy.css)
├── js/
├── images/
├── files/                   # Arquivos para download (ex.: CV em PDF)
├── eleventy.config.js
└── .github/workflows/deploy.yml
```

## Tarefas comuns

- **Adicionar um livro:** novo item em `src/_data/books.json`. Para usar a capa, coloque a imagem em `images/` e preencha `"cover": "/images/nome.jpg"`.
- **Adicionar uma aplicação:** novo item em `src/_data/apps.json`, com `"url"` apontando para o subpath da aplicação (ex.: `"/sqlplanet/"`). Sem `url`, aparece "Link em breve".
- **CV em PDF:** coloque o arquivo em `files/` e preencha `"cvPdf": "/files/nome-do-arquivo.pdf"` em `src/_data/site.json`. Links vazios aparecem como "em breve".
- **Mudar textos:** `src/_data/i18n.json` (sempre nos dois idiomas).
- **Nova página:** crie `src/pages/nome.njk` copiando uma existente, adicione a rota em `routes.json`, os textos em `i18n.json` e, se for para o menu, a chave em `src/_includes/base.njk`.

## Rodar localmente

```bash
npm install
npm start        # servidor local em http://localhost:8080 com recarga automática
npm run build    # gera o site em _site/
```

## Deploy

Todo push na branch `main` dispara o GitHub Actions, que gera o site e envia a pasta `_site/` para `/var/www/andre-batista/public/` na VPS via rsync. As aplicações em Docker têm deploy próprio e não são afetadas.

## Licença

Código: MIT. Conteúdo (textos e livros): todos os direitos reservados.
