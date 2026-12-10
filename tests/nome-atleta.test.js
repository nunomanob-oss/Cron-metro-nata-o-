import { describe, it, expect } from 'vitest';
import { limparNome, MAX_NOME } from '../js/nome-atleta.js';

describe('limparNome (iniciais ou alcunha do atleta)', () => {
  it('aceita iniciais e alcunhas curtas, como foram escritas', () => {
    expect(limparNome('JM')).toBe('JM');
    expect(limparNome('Tó')).toBe('Tó');
    expect(limparNome('Ana B')).toBe('Ana B');
    expect(limparNome('Zé-Rui')).toBe('Zé-Rui');
  });

  it('corta no máximo de 10 caracteres', () => {
    expect(MAX_NOME).toBe(10);
    expect(limparNome('Maximiliano Silva')).toBe('Maximilian');
  });

  it('tira símbolos perigosos ou estranhos (< > & " ; / etc.)', () => {
    expect(limparNome('<b>Rui</b>')).toBe('bRuib');
    expect(limparNome('a&b"c;d/e')).toBe('abcde');
  });

  it('junta espaços repetidos e tira espaços nas pontas', () => {
    expect(limparNome('  Ana   B  ')).toBe('Ana B');
  });

  it('enquanto se escreve, deixa um espaço no fim para se poder continuar', () => {
    expect(limparNome('Ana ', { aEscrever: true })).toBe('Ana ');
  });

  it('devolve texto vazio para entradas vazias ou que não são texto', () => {
    for (const mau of ['', null, undefined, 42]) expect(limparNome(mau)).toBe('');
  });
});
