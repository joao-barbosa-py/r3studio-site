# Site da R3 Studio

Site de uma página só (HTML, CSS e JavaScript puros), publicado na Vercel. Cada alteração enviada para este repositório no GitHub atualiza o site sozinha em cerca de 1 minuto.

## Como atualizar

| O que mudar | Arquivo |
|---|---|
| Serviços (nome, descrição, preço, foto) | `services.json` |
| Fotos, vídeos e reels da seção Trabalhos | `gallery.json` + os arquivos de foto e vídeo (na raiz) |
| WhatsApp (nomes, áreas, números) e mensagens | topo do `app.js` (bloco `CONFIG`) |
| Cores e fontes | topo do `styles.css` |
| Textos (título, sobre, como funciona) | `index.html` |

### Adicionar uma foto
1. Exporte em WebP ou JPG com no máximo 1400 px de largura.
2. Envie o arquivo para o repositório (na raiz, junto com o `index.html`).
3. Acrescente em `gallery.json`: `{"src":"nome.webp","alt":"descrição da foto","tag":"Casamento"}`.
   Opcional: `"wide": true` (ocupa 2 colunas), `"tall": true` (ocupa 2 linhas), `"pos": "50% 20%"` (enquadramento).

### Adicionar um vídeo
Clipe curto (10 a 20 s), sem som, MP4 H.264 com até 720p/1080p e no máximo ~3 MB, mais uma capa em WebP:
`{"video":"clipe.mp4","poster":"clipe.webp","alt":"descrição","tag":"Vídeo · Cliente"}`

### Adicionar um reel
`{"reel":"https://www.instagram.com/reel/XXXX/","src":"capa.webp","alt":"descrição","tag":"Reel · Cliente"}`
