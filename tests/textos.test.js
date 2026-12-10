import { describe, it, expect } from 'vitest';
import { TEXTOS, texto } from '../js/textos.js';

describe('textos PT/EN', () => {
  it('PT e EN têm exatamente as mesmas chaves', () => {
    expect(Object.keys(TEXTOS.en).sort()).toEqual(Object.keys(TEXTOS.pt).sort());
  });

  it('nenhum texto está vazio', () => {
    for (const lingua of ['pt', 'en']) {
      for (const valor of Object.values(TEXTOS[lingua])) {
        expect(typeof valor).toBe('string');
        expect(valor.trim()).not.toBe('');
      }
    }
  });

  it('devolve o texto da língua pedida', () => {
    expect(texto('en', 'parar')).toBe('Stop');
    expect(texto('pt', 'parar')).toBe('Parar');
  });

  it('usa português se a língua não existir', () => {
    expect(texto('xx', 'parar')).toBe('Parar');
  });

  it('devolve a própria chave se o texto não existir', () => {
    expect(texto('pt', 'nao_existe')).toBe('nao_existe');
  });
});
