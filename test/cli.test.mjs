import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularTamanhoCm, carregarPromptsPt, montarPromptAudioPt } from '../src/cli.mjs';

test('calcula dimensões de impressão 300 DPI em cm para 4K 1:1', () => {
  const res = calcularTamanhoCm('1:1', 'k4', 300);
  assert.equal(res.largura_px, 4096);
  assert.equal(res.altura_px, 4096);
  assert.equal(res.largura_cm, 34.68);
  assert.equal(res.altura_cm, 34.68);
});

test('carrega modelos de prompts em português válidos', () => {
  const list = carregarPromptsPt();
  assert.ok(list.length >= 4);
  assert.ok(list.every((p) => p.imagem_gpt26 && p.video_minimax_h3));
});

test('formata prompt de 3 camadas de áudio em português no limite 4-15s', () => {
  const out = montarPromptAudioPt({
    cena: 'Close de disco de vinil girando',
    dialogo: 'Começando a gravação agora',
    foley: 'agulha tocando o sulco do vinil',
    ambiente: 'sala acústica silenciosa',
    duracao: 22,
  });
  assert.equal(out.duracao_seg, 15);
  assert.match(out.prompt, /Diálogo: Começando a gravação agora/);
  assert.equal(out.referencia, 'https://luroa.ai/pt');
});
