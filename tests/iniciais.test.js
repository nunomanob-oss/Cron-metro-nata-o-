import { describe, it, expect } from 'vitest';
import { limparIniciais } from '../js/iniciais.js';

describe('limparIniciais', () => {
  it('passa para maiúsculas', () => {
    expect(limparIniciais('jm')).toBe('JM');
  });

  it('aceita letras acentuadas e algarismos', () => {
    expect(limparIniciais('ãç1')).toBe('ÃÇ1');
  });

  it('fica só com 3 caracteres', () => {
    expect(limparIniciais('ABCDE')).toBe('ABC');
  });

  it('tira espaços, pontuação e símbolos (incluindo < e >)', () => {
    expect(limparIniciais(' a.b ')).toBe('AB');
    expect(limparIniciais('<b>')).toBe('B');
  });

  it('devolve texto vazio para entradas vazias ou que não são texto', () => {
    expect(limparIniciais('')).toBe('');
    expect(limparIniciais(null)).toBe('');
    expect(limparIniciais(undefined)).toBe('');
    expect(limparIniciais(42)).toBe('');
  });
});
