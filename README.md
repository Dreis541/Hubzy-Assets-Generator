# Hubzy Assets Generator

Aplicação web para gerar automaticamente um logo em múltiplos tamanhos (favicon, redes sociais, impressão, etc.) a partir de uma única imagem.

## Como funciona

1. Envie um logo pela interface web (arrastar e soltar ou seleção de arquivo).
2. O servidor gera todos os tamanhos definidos em [`lib/sizes.js`](lib/sizes.js) usando [sharp](https://sharp.pixelplumbing.com/).
3. Baixe todos os arquivos gerados em um único `.zip`.

## Instalação

```bash
npm install
```

## Uso

```bash
npm start
```

Acesse `http://localhost:3000`.

## Script alternativo (linha de comando)

`resize-logo.js` gera os mesmos tamanhos a partir de um `logo.png` na raiz do projeto, sem precisar da interface web:

```bash
node resize-logo.js
```

## Estrutura

```
lib/         tamanhos de saída (sizes.js)
public/      front-end estático (HTML/CSS/JS)
server.js    servidor Express (upload, geração, download em zip)
resize-logo.js  geração via linha de comando
```
