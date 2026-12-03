# Site Eliseu Generoso — pacote para hospedagem

Estrutura:
- index.html — página única
- css/style.css — estilos
- js/main.js — menu, galeria, formulário/WhatsApp
- js/showroom.js — visualizador 3D (modelos construídos em código, não há arquivos GLB)
- images/ — fotografias oficiais (recortes)

Como publicar: envie a pasta inteira, mantendo a estrutura, para qualquer hospedagem estática (Netlify, Cloudflare Pages, GitHub Pages, Vercel ou hospedagem comum). Precisa de HTTPS.
Teste local: abra index.html no navegador (ou rode `python3 -m http.server`).

Dependências externas (carregadas da internet): Three.js r128 (cdnjs.cloudflare.com) e fontes Barlow (Google Fonts). Para funcionar offline, baixe o three.min.js para js/ e troque o src em index.html.

Google Sites: Inserir > Incorporar > Por URL, colando o endereço https da hospedagem (o Google Sites usa iframe). No botão Orçamento/WhatsApp, o link abre em nova aba. Aumente a altura do bloco incorporado (ex.: tela cheia) para uma boa experiência. Se a hospedagem bloquear iframes (cabeçalho X-Frame-Options), desative essa opção nas configurações dela.
