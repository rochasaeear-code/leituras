# Leituras do ano

Blog com a lista dos livros lidos em cada ano. A página inicial mostra os anos; cada ano abre a lista de livros com capa, título, autor e resenha.

## Como publicar um novo ano (todo 31 de dezembro)

1. **Envie as capas** para a pasta `capas/` (JPG, PNG ou WEBP, de preferência em formato retrato). Ex.: `capas/2027-grande-sertao.jpg`.
2. **Crie o arquivo do ano** em `anos/`, por exemplo `anos/2027.json`, seguindo este modelo:

   ```json
   {
     "titulo": "Leituras de 2027",
     "introducao": "Uma frase opcional sobre o ano.",
     "livros": [
       {
         "titulo": "Grande sertão: veredas",
         "autor": "João Guimarães Rosa",
         "capa": "capas/2027-grande-sertao.jpg",
         "resenha": [
           "Primeiro parágrafo da resenha.",
           "Segundo parágrafo (opcional)."
         ]
       }
     ]
   }
   ```

3. **Adicione o ano à lista** em `anos/index.json`: `"anos": [2026, 2027]`.

Pronto: em um ou dois minutos o GitHub Pages atualiza o site. Tudo pode ser feito pelo próprio site do GitHub (botão *Add file → Upload files* para as capas e *Add file → Create new file* para o JSON).

### Ano ainda sem livros
Deixe `"livros": []` e escreva o recado em `"aviso"` (ex.: `"A lista será publicada em 31 de dezembro de 2027."`). Ele aparece na página inicial e na página do ano. Quando os livros entrarem, o aviso some sozinho.

### Cuidados com o JSON
- Textos sempre entre aspas duplas `"..."`. Se precisar de aspas dentro do texto, use `\"`.
- Itens de uma lista são separados por vírgula, mas **sem vírgula depois do último**.
- Os livros aparecem na ordem do arquivo.

## Ver localmente

```
python3 -m http.server
```
e abra http://localhost:8000.
