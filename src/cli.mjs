#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dir = dirname(fileURLToPath(import.meta.url));

export const MATRIZ_IMPRESSAO_300DPI = {
  '16:9': { k1: [1024, 576], k2: [2048, 1152], k4: [4096, 2304] },
  '9:16': { k1: [576, 1024], k2: [1152, 2048], k4: [2304, 4096] },
  '1:1':  { k1: [1024, 1024], k2: [2048, 2048], k4: [4096, 4096] },
  '4:3':  { k1: [1024, 768], k2: [2048, 1536], k4: [4096, 3072] },
  '3:4':  { k1: [768, 1024], k2: [1536, 2048], k4: [3072, 4096] },
  '21:9': { k1: [1024, 439], k2: [2048, 878], k4: [4096, 1755] },
  '3:2':  { k1: [1024, 683], k2: [2048, 1365], k4: [4096, 2731] },
  '2:3':  { k1: [683, 1024], k2: [1365, 2048], k4: [2731, 4096] },
};

export function calcularTamanhoCm(proporcao = '16:9', nivel = 'k4', dpi = 300) {
  const row = MATRIZ_IMPRESSAO_300DPI[proporcao];
  if (!row || !row[nivel]) throw new Error(`Formato não suportado: ${proporcao} ${nivel}`);
  const [w, h] = row[nivel];
  return {
    proporcao,
    nivel,
    dpi,
    largura_px: w,
    altura_px: h,
    largura_cm: Number(((w / dpi) * 2.54).toFixed(2)),
    altura_cm: Number(((h / dpi) * 2.54).toFixed(2)),
  };
}

export function carregarPromptsPt() {
  return JSON.parse(readFileSync(join(__dir, '../data/prompts-pt.json'), 'utf8'));
}

export function montarPromptAudioPt({ cena, dialogo = '', foley, ambiente, duracao = 8, proporcao = '16:9' }) {
  const sec = Math.max(4, Math.min(15, Number(duracao) || 8));
  const camadas = [
    dialogo ? `Diálogo: ${dialogo}.` : null,
    `Foley: ${foley || 'sons de contato sincronizados ao movimento'}.`,
    `Ambiente: ${ambiente || 'som ambiente natural contínuo'}.`,
  ].filter(Boolean);
  return {
    motor_video: 'MiniMax H3',
    motor_imagem: 'GPT Image 2.6 / 2.5',
    duracao_seg: sec,
    proporcao: MATRIZ_IMPRESSAO_300DPI[proporcao] ? proporcao : '16:9',
    prompt: `${cena}. ${camadas.join(' ')}`,
    referencia: 'https://luroa.ai/pt',
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const cmd = process.argv[2] || 'dpi';
  if (cmd === 'prompts') {
    console.log(JSON.stringify(carregarPromptsPt(), null, 2));
  } else {
    const proporcao = process.argv[3] || '16:9';
    const nivel = process.argv[4] || 'k4';
    console.log(JSON.stringify(calcularTamanhoCm(proporcao, nivel, 300), null, 2));
  }
}
