# Progresso (só acrescentar)

## 2026-10-10 — F0
- `docs/referencias.md`, `docs/F0.md`, mockups em `docs/direcoes/`.
- Currículo reescrito (PT/EN, Full Stack e IA/Dados) em `D:\Minhas coisas\playlists\vagas\saida\` (fora do repositório, tem telefone).

## 2026-10-10 — F1
- Projeto Astro, `content/` com dados reais, layout com coluna fixa, tema claro/escuro automático com alternância, PT/EN.
- Home: miniatura do MOVER, projeto em destaque com vídeo, lista com prévia no hover, experiência, chamada para o Lab, contato.
- Estáticos: favicon (svg/ico/png), manifest, robots, `.nojekyll`.
- Pendente: PDFs do CV (F3), páginas /projetos, /curriculo, /lab (F2–F3), OG images e Lighthouse (F4).

## 2026-10-10 — F2
- Miniatura do topo removida (pedido: o MOVER já aparece logo abaixo). Habilidades todas em "avançado". Onepage (template SaaS) adicionado com capturas de exemplos fictícios gerados localmente.
- `/projetos` com filtros (área Full Stack / IA e Dados + tecnologias em 2+ projetos), cartões com mídia ou painel de números.
- Estudos de caso: MOVER (com plano B: sem `demoUrl` o botão some; trecho real do perfil de velocidade), Serpentina, Onepage. Índice lateral fixo, galeria, próximo estudo.
- `/lab` no formato de site de jogo: seleção com número grande, arte inclinada, tira de miniaturas, paginador vertical, teclado e swipe. Uma página por simulação com HUD.
- Simulações: cidade de uma semente (chunks infinitos, instancing, janelas por shader, carros, dia/noite, semente na URL), robô por matemática (IK analítica, molas, máquina de estados, empilha blocos), laboratório de lentes (Snell, profundidade de campo, visor com desfoque, roteiro com 4 tarefas).
- Testes (Vitest): 15 passando — profundidade de campo conferida por método independente, raios convergem no foco, mesma semente = mesmo hash em 3 quadras, IK em 30 posições sem cotovelo atrás do corpo, mola sem overshoot.
- three.js (~0,9 MB sem gzip) só carrega nas páginas da cidade e do robô; home e currículo continuam sem JS de 3D.
- Pendente: medir fps em notebook/celular reais (as capturas usam renderização por software), F3 (currículo e PDF), F4 (qualidade).

## 2026-10-10 — Lab premium
- Referências do usuário em `referencias/` (sael.net e 3ditions). Prompt especializado para continuar: `docs/prompts/lab_premium.md`.
- Base comum `src/lab/comum/Pos.tsx`: ACES, bloom, profundidade de campo, vinheta, SMAA, AO opcional; qualidade adaptativa (PerformanceMonitor) e `?q=` para travar.
- Dois modos por página: **Visual** (padrão, cinematográfico) e **Leve** (`?modo=leve`, sem pós-processamento). Seção "Como funciona" com 4 cartões e fórmulas em cada simulação (texto em `content/lab.ts`).
- Nova simulação 04 **Água infinita**: ondas de Gerstner (mesma função na GPU e no JS para o barco flutuar), cor pela profundidade, cáusticas, brilho do sol com bloom, barco a vela procedural, esteira.
- Robô refeito em estilo estúdio: HDRI CC0, bordas arredondadas, clearcoat, sombras suaves próprias, olhos e antena com bloom.
- Cidade: céu com estrelas e brilho no horizonte, janelas com bloom e menos acesas, luzes de topo piscando, postes.
- Lentes: brilho nos raios e vidro com gradiente no modo Visual.
- fps medido com Playwright na GPU real (Intel UHD 630, 1440×900): cidade 57/60, robô 61 (q1)/54, água 49 (q1)/48 (Visual/Leve).

## 2026-10-10 — F3
- `/sobre` (história curta só com fatos do `content/`, o que busco, habilidades, formação, idiomas, extracurriculares), `/contato` (e-mail, LinkedIn, GitHub, sem formulário), `/curriculo` com seletor Full Stack × IA e Dados. Tudo em PT e EN.
- CV em PDF gerado no build (`pnpm build` = `astro build` + `scripts/gerar-cv.mjs`): Playwright imprime `/curriculo/print/<área>` (fora do sitemap, `noindex`) em A4, texto selecionável, sem fundo, 1 página conferida pelo script. Quatro PDFs públicos em `public/cv/` e `dist/cv/`.
- Versão com telefone só local: se existir `private/contato.json`, o script gera `private/*-completo.pdf` (pasta ignorada pelo git). Conferido com `pdftotext`: os PDFs públicos não têm o telefone.
- Projetos ganharam o campo `cv` (tópicos do currículo) e habilidades/cursos ganharam nome em inglês: fonte única para site, PDF e versão EN.

## 2026-10-10 — F4
- Barra de topo fixa em todas as páginas, inclusive a home (pedido do usuário): Projetos, Sobre, Currículo, Lab, Contato, idioma e tema. No celular os links descem para uma segunda linha, sem barra de rolagem visível. O Lab ganhou os mesmos links no cabeçalho escuro (`LabTopo.astro`).
- Cartões de compartilhamento (Open Graph/Twitter, 1200×630) gerados no build para as 27 páginas (`scripts/gerar-og.mjs`, saída em `dist/og/`); amostras em `docs/capturas/f4/og/`.
- Página 404 (PT + EN numa só, `noindex`). Tema escuro sem JS segue o sistema.
- Auditoria automática (`scripts/auditar.mjs`): axe WCAG 2.2 AA + boas práticas em 27 páginas × claro/escuro × 1440/390, leitura sem JS em 360 px, rolagem horizontal, SEO (title, description, um h1, alt, og:image), links internos e externos. Resultado: 0 falhas, 0 avisos (`docs/auditoria/relatorio.md`). Corrigidos: contraste de marcas d'água e números do Lab, h1 duplicado no currículo, ordem de títulos em /projetos, bloco de código sem foco, descrições curtas ou cortadas, região sem landmark.
- Lighthouse (`scripts/lighthouse.mjs`, `docs/lighthouse/README.md`): páginas de conteúdo 96–100 em desempenho e 100 em acessibilidade, boas práticas e SEO, no celular e no desktop. Cena 3D da cidade: desempenho 39 → 66 no celular e 89 → 98 no desktop depois de carregar o three.js só após a página pintar (`src/lab/comum/Adiado.tsx`, pôster enquanto carrega).
- Capturas responsivas (`scripts/capturas.mjs`): 360, 390, 768, 1024, 1440 e 1920, claro e escuro, 10 páginas, em `docs/capturas/f4/<largura>/` (fora do git, regeneráveis).
- Revisão de idioma: varredura das páginas EN sem termos em português.

## 2026-10-10 — Lab: MOVER em dados
- Nova simulação `/lab/mover` (PT e EN), primeira da seleção. Cena: maquete real do campus (`campus.glb` do TCC, 0,4 MB) como diorama escuro com três camadas de dados: prédios por altura medida × assumida (12 × 16) com lombadas medidas e faixas sintéticas, rota de 846 m colorida pela rampa, e as 1 743 árvores pelo funil (longe, até 30 m, CARLA, maquete web). Passar o cursor num prédio mostra área, altura e origem.
- Abaixo da cena, a análise em 9 seções (pergunta → decisão e porquê → resultado → fonte): inventário do DXF, procedência medido × sintético, perfil de altitude e rampa, histogramas de calçada e superelevação, funil de objetos, alturas dos prédios, evolução das rodadas, volta no CARLA r9 × r10 e o detector de lombadas (revocação 2/4, precisão ~6 %). Conclusão: o que cada dado contribuiu.
- Dados gerados por `scripts/preparar-mover.mjs` a partir das pastas do TCC (só leitura) em `content/mover-dados.json` (87 KB). Textos em `content/mover-texto.ts`.
- fps (Intel UHD 630, Playwright com GPU): 1440 Visual 48 (desceu para q1) / Leve 60; 390 Visual 44 / Leve 60.
- `pnpm typecheck` 0 erros, `pnpm test` 15/15, `pnpm build` 33 páginas, `pnpm auditar` 29 páginas 0 falhas 0 avisos. Capturas em `docs/capturas/lab/mover-*.png`.
- Investigação das referências em `docs/referencias-lab.md`.

## 2026-10-10 — Lab premium: Água, Robô, Cidade, Lentes
- **Água:** espuma em faixas finas onde a superfície de Gerstner se espreme (soma dos termos de pinça, ~1 − jacobiano), quebrada por ruído esticado na direção da onda; o barco agora contorna a ilha (centro 26, −30; raio 25 m); capim (7 000 lâminas no Visual, 1 800 no Leve) e arbustos instanciados sobre a função exata do fundo (porte JS do `fbm` do shader), balançando no shader com rajadas; 16 gaivotas com boids (separação, alinhamento, coesão + ponto que circula a ilha) e asas batendo no shader; barco com escota que acompanha a vela, estai, ovéns, remos e toletes; pedras arredondadas (vértices fundidos, normais suaves).
- **Robô:** desgaste procedural nas arestas (shader no espaço do objeto), LEDs de status (verde batimento, âmbar carregando, vermelho susto), dois cabos Catmull-Rom corpo → cabeça refeitos a cada quadro, poeira das esteiras animada só no shader, olhos que piscam em intervalos sorteados. A primeira versão da poeira (malhas/pontos com buffer atualizado a cada quadro) custava ~12 fps no ANGLE/D3D11; a versão final só muda uniforms.
- **Cidade:** hora dourada (pico em `noite` ≈ 0,42: sol baixo de lado, face iluminada quente, sombra fria, vidro refletindo o céu laranja, faixa laranja e halo no céu), neblina baixa por altura, escurecimento na base das fachadas, caixas d'água, antenas e faixas de neon nos telhados pelo hash de cada prédio, rastros de luz dos carros (aditivos, comprimento ∝ velocidade, só ao entardecer/noite).
- **Lentes:** no modo Visual, o visor é uma cena 3D (mesa, xícara a 0,8 m, planta a 2 m, janela a 8 m); cada pixel é desfocado pelo próprio círculo de confusão calculado da profundidade, com a mesma fórmula de `optica.ts`, num disco de Vogel de 64 amostras com rotação por pixel. O Leve mantém o visor em SVG. O corte da objetiva com vidro por transmissão não foi feito (continua em SVG).
- fps (Intel UHD 630, 1440 × 900, build de produção), Visual/Leve: MOVER 45/60, cidade 52/60, robô 31/60, água 42/58. Robô Visual a 31 é igual ao do commit anterior medido nas mesmas condições (não é regressão); em `?q=1` dá 50.
- `pnpm typecheck` 0 erros, `pnpm test` 15/15, `pnpm build` 33 páginas, `pnpm auditar` 29 páginas, 0 falhas, 0 avisos. Pôsteres de água, robô e cidade atualizados.

## 2026-10-10 — Lab: quatro projetos de dados com dados públicos
- **/lab/seguros** (SUSEP, 2016–2025): 5 famílias de ramos empresariais (transportes, responsabilidades, patrimonial, engenharia, garantia); prêmio, sinistralidade (nível × volatilidade), concentração (HHI) e modelo de credibilidade de Bühlmann-Straub testado em 2021–2025: erro de 27,0 pontos contra 27,5 (mercado) e 27,7 (histórico próprio), ganho pequeno e dito como tal; a regra de quanto confiar (k) é o resultado útil.
- **/lab/banco** (Banco Central SGS, 2011–2026): inadimplência PF × PJ × MPMe × grandes, por modalidade (capital de giro, aquisição de bens e conta garantida no pior nível de 5 anos), defasagem Selic → inadimplência PJ de 11 meses (correlação 0,77), previsão de 6 meses (Ridge, origem móvel, 122 previsões): erro 0,267 contra 0,301 p.p. de repetir o último valor, direção certa em 79 %; Selic +3 p.p. ≈ +0,41 p.p.
- **/lab/farma** (Anvisa: CMED, registros, SNGPC jan e jul/2026): desconto mediano do genérico sobre o original de 35 % (marca da regra da CMED), hipótese "mais concorrentes, menor preço de tabela" rejeitada (R² 0,009), 121 empresas com genéricos (10 maiores com 56 % dos registros), antibióticos no inverno com correção de cobertura e separação dos GLP-1, triagem de oportunidades com ressalva de patente.
- **/lab/energia** (ONS + INMET, 2025): curva em taco de hóquei com virada em 23,5 °C (+764 MW por grau acima), seis modelos de previsão do dia seguinte, melhor com MAPE de 4,0 % (6,7 % repetindo a semana passada); importância por permutação.
- Componentes novos: `HistoriaDados.astro`, `dados/Grafico.astro` (linhas, barras divergentes, dispersão, histograma, tabela, números), cena `src/lab/dados/Barras3D.tsx` (uma barra por célula dos dados, mola, leitura ao passar o cursor) e pôsteres.
- Scripts: `scripts/baixar-dados.sh` (confere tamanho; o servidor do BC devolveu 503 com muitas tentativas, por isso o projeto de banco usa a API do SGS em vez do SCR.data), `analises/*.py`.
- Verificação: `pnpm typecheck` 0 erros, `pnpm test` 15/15, build 41 páginas, `pnpm auditar` 37 páginas, 0 falhas, 0 avisos. fps nas cenas de barras: começam em q2 e descem sozinhas para q0/q1 (40–60 fps no notebook nesta sessão).

## 2026-10-10 — Farma: sub-labs de estratégia e fichas técnicas
- `/lab/farma` ganhou 6 sub-labs em abas, cada um a partir de um fato público recente do setor (fontes linkadas): canetas GLP-1 (liraglutida com 2,1 % das unidades de GLP-1 e preço-teto igual ao original; semaglutida nacional precisa de desconto real abaixo do teto), compra da Medley (96 moléculas com cópia, 82 sobrepostas, 14 novas, 18 acima do critério de concentração HHI > 2.500 e Δ > 200), uniformidade de conteúdo (Monte Carlo do teste de dois estágios: CV ≤ 6 % para 95 % de aprovação; com CV 7,5 % o lote passa 55 % das vezes com 4,6 % dos comprimidos fora de 85–115 %), biológicos (242 de 326 com uma só empresa; infliximabe já com 6), antibióticos infantis (amoxicilina e azitromicina com ~21–25 % das unidades para crianças) e qualidade do dado (controlados por mil habitantes variam 15 vezes entre estados: cobertura do SNGPC, não consumo).
- Gráficos 3D leves (`src/lab/dados/Mini3D.tsx`): sem sombras nem pós-processamento, `frameloop="demand"`, carregados só quando a aba aparece.
- Ficha técnica em todas as análises dos 5 projetos de dados (MOVER incluído): objetivo, por quê, variável alvo, preditoras, método, métrica, validação e se o objetivo foi atingido. Aparece recolhida em cada seção e reunida em "Como funciona".
- Scripts: `analises/farma_sublabs.py` (SNGPC jan/jul em blocos + IBGE 2025), `analises/farma_estrategia.py`.
- Verificação: typecheck 0 erros, 15/15 testes, build 41 páginas, auditoria 37 páginas 0 falhas 0 avisos.

## 2026-10-10 — F5: publicação no GitHub Pages
- Por ordem explícita do usuário (antecipando o "só depois de novembro"), o portfólio foi publicado em https://lucaskenz.github.io/ pelo repositório público `LucasKenz/LucasKenz.github.io`, com GitHub Actions (`.github/workflows/deploy.yml`: pnpm, Playwright/Chromium para PDFs e cartões, `pnpm build`, trava contra pasta `mover-campus-3d-site`, deploy-pages).
- O repositório público começa com um commit único (branch local `publico`): o histórico de `main` tem as imagens de terceiros de `referencias/` e não foi enviado. Próximos envios: `bash scripts/publicar.sh "mensagem"`.
- O site do MOVER (`LucasKenz/mover-campus-3d-site`, Pages próprio) não foi tocado. Antes e depois do deploy: HTTP 200, 8.409 bytes, mesmo SHA-256 do HTML (`ab7a14b9…`), assets `_next` com 200 em ~0,2 s e a maquete carregando no navegador sem erros.
- Conferido no ar: `/`, `/lab/`, `/lab/farma/`, `/lab/mover/`, `/en/`, PDF do currículo e `campus.glb` com 200; rota inexistente com a 404 do portfólio. PDFs públicos sem telefone (`pdftotext`).

## 2026-10-10 — Limpeza de indícios de IA (local, não publicado)
- Pedido do usuário depois de um detector de "site feito por IA": tirar os indícios sem mudar nenhuma funcionalidade. Relatório completo em `docs/evitand_ia_evidencias.md`.
- Travessões zerados em `src/`, `content/` e `analises/` (títulos com `|`, períodos com meia-risca, legendas com dois-pontos, vazio `n/d`). Etiquetas de cantos retos, ponto pulsante trocado por marcador fixo, grade do fundo em SVG, Lab sem degradê, IBM Plex no lugar da Geist (com preload), títulos de seção da home sem caixa alta e Lab da home em lista numerada.
- Verificação: typecheck 0 erros, 15/15 testes, auditoria 37 páginas 0 falhas, PDFs com 1 página, Lighthouse no celular de 95 a 99 (cidade 64), igual ao de antes, dentro da variação.
- Nada foi enviado ao GitHub.

## 2026-10-12 — Lab: render pausado fora da tela
- Pedido do usuário: cenas 3D do Lab pesavam no celular mesmo com a pessoa lendo o texto abaixo. Sem mexer em nenhum elemento da página.
- Novo `src/lab/comum/SoNaTela.tsx` dentro de cada `<Canvas>` (Agua, Cidade, Barras3D, Mover, Robo, Visor3D): `IntersectionObserver` + `visibilitychange` trocam o `frameloop` para `'never'` quando a cena sai da tela ou a aba fica oculta, e voltam ao original quando ela reaparece. A cena continua montada (estado preservado), só os frames param. `Mini3D` já usa `frameloop="demand"` e ficou de fora.
- Verificação: typecheck 0 erros, 15/15 testes, conferido no `pnpm dev` pelo usuário.

## 2026-11-08 · Lab: card do protótipo Curato (enviado de outro computador)
- Pedido do usuário: link para o protótipo Curato (projeto de Design Estratégico) como card no Lab. O protótipo mora no repositório próprio `LucasKenz/curato`, publicado em https://lucaskenz.github.io/curato/.
- Novo item `curato` em `content/lab.ts` com `href: '/curato/'` (igual ao GMT, sem rota `/lab/[slug]`) e capa `public/media/lab-curato.webp` (1280 × 800, captura do início do protótipo).
- Enviado direto para `origin/main` a partir de um clone novo, em outro computador, sem passar por `scripts/publicar.sh`. Antes do próximo envio, trazer este commit para a `main` local e alinhar a `publico` (ver mensagem do commit), senão o card some e o push da `publico` é recusado.

## 2026-11-12 · Lab GMT: aba Sandbox (edição, quantitativos, custo e exportação)
- Sincronização antes do envio: a `main` local recebeu os commits MOVER, GMT e Curato de `origin/main` (cherry-pick, árvore idêntica à publicada) e a `publico` foi alinhada com `origin/main`, como pedia a nota de 08/11.
- `public/lab/gmt/` atualizado a partir de `LucasKenz/gmt-telescopio-3d` (commit `38aa4a7`): nova aba Sandbox (atalho 6, `#sandbox`) para traçar cabos, adicionar/mover/remover peças, mudar quantidades, planta e preços do cliente, com base × editado em m, m², massa e custo; exporta `.gmt.json`, link, CSV, relatório, `.glb` e `.png`. Guia em `docs/07-sandbox.md` daquele repositório.
- Verificação: `astro check` 0 erros, 15/15 testes, `pnpm build` ok (PDFs do CV regerados e descartados), `dist/lab/gmt` testado com `ferramentas/sandbox.mjs` (TUDO OK, sem erros no console).

## 2026-11-12 · Lab GMT: Sandbox v2 (cabos pelo chão, catálogo visual, modelos .glb)
- `public/lab/gmt/` atualizado a partir de `LucasKenz/gmt-telescopio-3d` (commit `6efe428`): terreno no Sandbox com cabos que acompanham o relevo, rota pelo chão das estruturas externas até o enclosure (estrutura, canaleta ou vala), grade de miniaturas para adicionar peças, ícones e chips coloridos, selos "no modelo"/"só orçamento" com filtro, lista dos trechos sem desenho, barras por sistema e importação de modelos 3D `.glb` orçados pelo volume ou por preço.
- Verificação: `astro check` 0 erros, 15/15 testes, `pnpm build` ok (PDFs do CV regerados e descartados), `dist/lab/gmt` testado com `ferramentas/sandbox.mjs` (TUDO OK, sem erros no console). CSV da base do BOM idêntico ao da versão anterior.

## 2026-11-12 · Lab: Orçamento 3D
- Novo card no Lab (`content/lab.ts`, `href: '/lab/orcamento-3d/'`, capa `public/media/lab-orcamento-3d.webp` 1280 × 800) e a página copiada de `D:\GitHub Projects\orcamento-3d\public\lab\orcamento-3d` (repositório privado `LucasKenz/orcamento-3d`).
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, build; no `dist`: `/lab/`, `/lab/orcamento-3d/`, `/lab/gmt/` e `/en/lab/` 200, testes do Orçamento 3D (`ferramentas/orcamento.mjs`) todos OK. Ainda não enviado (`publicar.sh` aguardando ordem).

## 2026-11-12 · Lab: Orçamento 3D publicado e nota de formatos
- A entrada anterior (card e página do Orçamento 3D) foi publicada em 12/11 (deploy 43240168909; no ar: `/`, `/lab/`, `/lab/orcamento-3d/`, `/lab/gmt/`, `/curato/`, `/mover-campus-3d-site/` com 200; testes do Orçamento 3D no ar todos OK).
- Página atualizada: formatos aceitos em texto ao lado do botão "Importar meu projeto" (commit `2565778` do `orcamento-3d`). `astro check` 0 erros, 15/15 testes, build ok.

## 2026-11-12 · Lab: Orçamento 3D, fase 2 (novos formatos)
- Página copiada de novo do `orcamento-3d` (commit `6f2b766`): lê `.ifc` (web-ifc, com quantidades oficiais), `.step`/`.iges` (occt-import-js), `.3dm` (rhino3dm) e `.dxf` (rotas de cabo); bibliotecas baixadas só sob demanda. Técnica do card atualizada com os formatos.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, build; no `dist`: `/`, `/lab/`, `/lab/orcamento-3d/`, `/lab/gmt/` 200 e testes do Orçamento 3D todos OK.

## 2026-11-25 · Lab: Planta 2D ↔ 3D
- Pedido do usuário: publicar a Planta 2D ↔ 3D no lab. Novo card em `content/lab.ts` (`href: '/lab/planta-2d-3d/'`, depois do Orçamento 3D), capa `public/media/lab-planta-2d-3d.webp` (1280 × 800, casa de dois andares no 3D) e o build copiado para `public/lab/planta-2d-3d/` (`npm run lab` do repositório privado `LucasKenz/planta-2d-3d`, commit `009110a`, versão 0.10.0; 6,7 MB, com HDRIs e exemplos).
- `tsconfig.json`: `public/lab/planta-2d-3d` fora do `astro check`. É JS minificado de build; analisá-lo derrubava o `astro check` (exit 134, erro do V8).
- Verificação: `astro check` 0 erros (157 arquivos), `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados e descartados); no `pnpm preview`: `/lab/` 200 com o card, `/lab/planta-2d-3d/` 200, casa de dois andares aberta pelo menu sem interferências, modo Render carregado sob demanda, service worker no escopo `/lab/planta-2d-3d/`, console sem erros.

## 2026-11-25 · Lab: Planta 2D ↔ 3D 0.11.0
- `public/lab/planta-2d-3d/` atualizado (repositório privado `LucasKenz/planta-2d-3d`, tag `v0.11.0`): casa de dois andares com hidráulica completa (água fria e quente, esgoto, ventilação, pluvial, área de serviço), trilho de níveis agrupado por andar, base de parede e piso pelo andar, tamanho do render correto ao abrir. Capa `lab-planta-2d-3d.webp` refeita (casa completa, trilho por andar).
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados e descartados); no `pnpm preview`: `/lab/` com o card, `/lab/planta-2d-3d/` abre a casa de dois andares pelo menu com "Interferências (0)", Render sob demanda, service worker no escopo, console sem erros.

## 2026-12-01: Lab AeroTwin (drone em 3D)
- Site estático em `public/lab/drone/` (build Vite; fonte em `D:\GitHub Projects\Desing_motion_teste1`) e card `drone` no fim de `content/lab.ts`.
- Publicado em /lab/drone/ a pedido do usuário.
- Atualização: seção "Captura real" com dados Drone Building Scans (Matthew Guertin, CC BY 4.0, crédito na página), rótulos no mapa final, ajustes de animação, vídeo reexportado e correção de um erro no primeiro quadro.
- Atualização: voo refeito (movimento suavizado), segundo prédio em Gaussian Splatting treinado a partir das fotos (Brush, exibido com Spark) e correção do texto que afirmava mostrar a ordem real das fotos no prédio 1.

## 2026-12-03: Lab "O que as notificações dizem" (farmacovigilância, FAERS)
- Site estático em `public/lab/bayer-farmacovigilancia/` (build Vite; fonte em `D:\GitHub Projects\sites interativos para processos seletivos\Bayer\site`, só agregados congelados, células < 3 suprimidas), card `bayer-farmacovigilancia` no fim de `content/lab.ts` e capa `public/media/lab-bayer-farmacovigilancia.webp` (1280 × 800).
- Não publicado: aguarda ordem do usuário.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados e descartados). `pnpm auditar`: 0 falhas e 0 avisos em `/lab/bayer-farmacovigilancia/` (axe claro/escuro, 1440 e 390 px, sem JS com 15.574 caracteres). O total ainda tem 36 falhas, todas de antes e fora deste item: link `/curato/` ausente em `dist/` (22), `/lab/gmt/` (5), `/lab/planta-2d-3d/` (7) e `/lab/orcamento-3d/` (2).

## 2026-12-03: Lab "Remédio de graça muda o quê?" (Farmácia Popular, diferenças-em-diferenças)
- Site estático em `public/lab/ems-farmacia-popular/` (build Vite; fonte em `D:\GitHub Projects\sites interativos para processos seletivos\EMS\site`, só agregados municipais congelados; o build confere o SHA-256 dos JSON e da malha), card `ems-farmacia-popular` no fim de `content/lab.ts` e capa `public/media/lab-ems-farmacia-popular.webp` (1280 × 800, abertura com o mapa).
- Não publicado: aguarda ordem do usuário.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados e descartados). `pnpm auditar --so=ems-farmacia-popular`: 0 falhas e 0 avisos (axe claro/escuro, 1440 e 390 px, sem JS com 22.658 caracteres). Lighthouse desktop 92/100/100/100 (LCP 1,3 s, CLS 0); mobile 56/100/100/100 (servidor local sem gzip). As falhas restantes do `pnpm auditar` são anteriores e fora deste item (`/curato/`, gmt, planta-2d-3d, orcamento-3d).

## 2026-12-03: Lab "Remédio de graça muda o quê?", extras da Etapa 7
- Novo build do site em `public/lab/ems-farmacia-popular/`: cap. 7 ganha as 8 estratégias pré-registradas de identificação (nenhuma passa; E2, decil de alcance, é a mais próxima), a permutação e o estudo de eventos; cap. 8 (H4, equidade por renda) e cap. 9 (H5, municípios que saem do zero). A conclusão não muda: efeito causal não identificado, linguagem de associação. Três JSON novos congelados (`identificacao`, `equidade`, `margem`), com SHA-256 no manifesto.
- Não publicado: aguarda ordem do usuário.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados ficaram fora do commit). `pnpm auditar --so=ems-farmacia-popular`: 1 página, 0 falhas, 0 avisos.

## 2026-12-03: Lab "A vacina chega antes do vírus?" (vacina contra a gripe, teste-negativo, SIVEP-Gripe)
- Site estático em `public/lab/sanofi-influenza/` (build Vite; fonte em `D:\GitHub Projects\sites interativos para processos seletivos\Sanofi\site`, só agregados congelados, contagens de 1 a 4 suprimidas; o build confere o SHA-256 dos JSON), card `sanofi-influenza` no fim de `content/lab.ts` e capa `public/media/lab-sanofi-influenza.webp` (1280 × 800, relógio da temporada).
- Não publicado: aguarda ordem do usuário.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados ficaram fora do commit). `pnpm auditar --so=sanofi-influenza`: 1 página, 0 falhas, 0 avisos (axe claro/escuro, 1440 e 390 px, sem JS). `pnpm auditar --so=lab`: 27 páginas, 36 falhas, todas anteriores e fora deste item (`/curato/`, gmt, planta-2d-3d, orcamento-3d). Lighthouse (local, sem gzip) desktop 100/100/100/100, mobile 91/100/100/100.

## 2026-12-03: Lab "Remédio de graça muda o quê?", extra explorador municipal
- Novo build do site em `public/lab/ems-farmacia-popular/`: seção "Explorador municipal" (busca acessível por teclado → cartão com série de dez/2016 a dez/2025 contra o Brasil, posição na UF, exposição ao copagamento e o perfil do quintil, com a etiqueta "associação"). Um JSON novo congelado (`explorador.json`), com SHA-256 no manifesto. A conclusão não muda: efeito causal não identificado.
- Não publicado: aguarda ordem do usuário.
- Verificação: `astro check` 0 erros, `pnpm test` 15/15, `pnpm build` ok (PDFs do CV regerados ficaram fora do commit). `pnpm auditar --so=ems-farmacia-popular`: 1 página, 0 falhas, 0 avisos.

## 2026-12-03: Lab "O que as notificações dizem", extras (Etapa 7)
- Novo build em `public/lab/bayer-farmacovigilancia/`: H3 (dose) e H5 (replicação no VigiMed) com veredito, ROR ajustado por regressão logística, seletor frequentista × bayesiano (BCPNN/EBGM) na validação e nos estratos, abertura em WebGL (fallback canvas 2D) e versão em inglês em `/lab/bayer-farmacovigilancia/en/`. Um JSON congelado novo (`extras.json`), com SHA-256 no manifesto; os 7 anteriores não mudaram.
- `content/lab.ts`: frase e técnica do item atualizadas (EN não diz mais "page in Portuguese").
- Não publicado: aguarda ordem do usuário.
- Verificação: `pnpm build` ok (PDFs do CV e relatório da auditoria regerados ficaram fora do commit). `pnpm auditar`: 45 páginas, 0 falhas e 0 avisos nas duas páginas Bayer; as 36 falhas são as antigas (curato, gmt, planta-2d-3d, orcamento-3d).

## 2026-12-04: Lab "Remédio de graça muda o quê?", extra versão EN
- Novo build do site em `public/lab/ems-farmacia-popular/`, agora com `en/index.html`: versão em inglês do site inteiro (capítulos 1 a 10 e o explorador municipal), com seletor pt-BR/EN, sobre os mesmos JSON congelados. A conclusão não muda: causal effect not identified.
- `content/lab.ts`: a frase em EN não diz mais "page in Portuguese".
- Verificação: suíte do EMS 347/347 (inclui os números e o axe da página em inglês, 1440 e 390 px). As verificações do portfólio não foram rodadas de novo, a pedido do usuário.

## 2026-12-16: /lab vira roleta de selecao
- Carrossel (miniaturas e numeros vazavam com 18 projetos) trocado por roleta estilo selecao de musica, com preview no fundo, filtros por `grupo` (campo novo em `content/lab.ts`) e botao Sortear. Nas paginas `/lab/<slug>`, a coluna de numeros virou anterior / todos / proximo.
