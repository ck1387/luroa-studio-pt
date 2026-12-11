# Kit CLI em Português — Prompts Dual-Engine (4K 300 DPI + Vídeo com Áudio Nativo) e Receitas FFmpeg

Unlimited AI video & image generator on paid plans: print-sharp pictures and videos that come back with their own sound, and no counter ticking while you work.

Guia técnico e ferramenta CLI sem dependências em Node.js para equipes criativas que trabalham em português com um [gerador de imagens e vídeos com IA ilimitado](https://luroa.ai/pt): trave primeiro a direção de arte em 1K/2K/4K no **GPT Image 2.6**, refine detalhes específicos no **GPT Image 2.5** e anime o quadro no **MiniMax H3** (`480p`/`768p`, `4–15 s`) com diálogo, foley e som ambiente sincronizados nas 8 proporções de estúdio.

## 1. Matriz de Resolução 4K e Impressão em 300 DPI

| Proporção | 1K (px) | 2K (px) | 4K (px) | Impressão 4K @ 300 DPI (cm) | Uso principal |
|---|---|---|---|---|---|
| `16:9` | `1024 x 576` | `2048 x 1152` | `4096 x 2304` | `34.68 x 19.51 cm` | YouTube / Web / Apresentações |
| `9:16` | `576 x 1024` | `1152 x 2048` | `2304 x 4096` | `19.51 x 34.68 cm` | Reels / TikTok / Shorts |
| `1:1` | `1024 x 1024` | `2048 x 2048` | `4096 x 4096` | `34.68 x 34.68 cm` | Redes sociais / Capas |
| `3:2` | `1024 x 683` | `2048 x 1365` | `4096 x 2731` | `34.68 x 23.12 cm` | Editorial 35mm / Catálogo |
| `21:9` | `1024 x 439` | `2048 x 878` | `4096 x 1755` | `34.68 x 14.86 cm` | Banner anamórfico / Cinema |

## 2. Uso Rápido da CLI

```bash
# Calcular tamanho real em cm a 300 DPI
node src/cli.mjs dpi 1:1 k4

# Listar modelos de prompts em português (GPT Image 2.6 + MiniMax H3)
node src/cli.mjs prompts

# Rodar testes unitários
npm test
```

## 3. Receitas FFmpeg Locais (Sem Upload de Arquivos)

```bash
# Extrair o último frame para continuar o vídeo sem quebra visual
ffmpeg -sseof -0.1 -i "cena-01.mp4" -frames:v 1 -q:v 2 "ultimo-frame.jpg"

# Cortar vídeo sem recodificar
ffmpeg -ss 0 -t 6 -i "cena-01.mp4" -c copy "corte.mp4"

# Converter vídeo em áudio MP3 (192 kbps)
ffmpeg -i "cena-01.mp4" -vn -c:a libmp3lame -b:a 192k "audio.mp3"
```

## 4. Páginas e Ferramentas Gratuitas em Português (Zero Upload no Navegador)

- Gerador de vídeo IA ilimitado (PT): https://luroa.ai/pt/unlimited-ai-video-generator
- Estender vídeo com IA (PT): https://luroa.ai/pt/ai-video-extender
- Planos e preços sem limite de créditos (PT): https://luroa.ai/pt/pricing
- Converter vídeo em MP3 no navegador: https://luroa.ai/pt/free/video-to-mp3
- Converter vídeo em GIF no navegador: https://luroa.ai/pt/free/mp4-to-gif
- Cortar vídeo no navegador: https://luroa.ai/pt/free/trim-video
- Extrair frames de vídeo no navegador: https://luroa.ai/pt/free/extract-frames-from-video

## Ecossistema Técnico Aberto

- Documentação MCP e Agent Skill: https://docs.page/ck1387/luroa-mcp
- Workbench interativo de storyboard e FFmpeg: https://luroa-studio.hatchable.site/
- Dataset aberto de especificações (Harvard Dataverse): https://dataverse.harvard.edu/dataverse/luroa

## Licença

MIT
