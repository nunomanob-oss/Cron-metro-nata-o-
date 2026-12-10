import { describe, it, expect } from 'vitest';
import { novoCronometro, iniciar, parar, repor, decorrido } from '../js/cronometro.js';

describe('cronómetro de uma faixa', () => {
  it('começa pronto, com tempo zero', () => {
    const c = novoCronometro();
    expect(c.estado).toBe('pronto');
    expect(decorrido(c, 5000)).toBe(0);
  });

  it('conta o tempo desde o instante de partida', () => {
    const c = iniciar(novoCronometro(), 1000);
    expect(c.estado).toBe('a_correr');
    expect(decorrido(c, 1000)).toBe(0);
    expect(decorrido(c, 31500)).toBe(30500);
  });

  it('fica com o tempo final ao parar e deixa de contar', () => {
    const c = parar(iniciar(novoCronometro(), 1000), 61234);
    expect(c.estado).toBe('terminado');
    expect(decorrido(c, 61234)).toBe(60234);
    expect(decorrido(c, 999999)).toBe(60234);
  });

  it('iniciar quando já está a correr não reinicia', () => {
    const c = iniciar(iniciar(novoCronometro(), 1000), 5000);
    expect(decorrido(c, 6000)).toBe(5000);
  });

  it('parar duas vezes mantém o primeiro tempo', () => {
    const c = parar(parar(iniciar(novoCronometro(), 0), 10000), 20000);
    expect(decorrido(c, 30000)).toBe(10000);
  });

  it('parar sem ter iniciado não faz nada', () => {
    const c = parar(novoCronometro(), 5000);
    expect(c.estado).toBe('pronto');
  });

  it('iniciar depois de terminado não faz nada (é preciso repor)', () => {
    const c = iniciar(parar(iniciar(novoCronometro(), 0), 10000), 20000);
    expect(c.estado).toBe('terminado');
    expect(decorrido(c, 30000)).toBe(10000);
  });

  it('repor volta ao estado pronto', () => {
    const c = repor(parar(iniciar(novoCronometro(), 0), 10000));
    expect(c.estado).toBe('pronto');
    expect(decorrido(c, 50000)).toBe(0);
  });

  it('não altera o cronómetro original', () => {
    const original = novoCronometro();
    iniciar(original, 1000);
    expect(original.estado).toBe('pronto');
  });

  it('nunca dá tempo negativo se o relógio andar para trás', () => {
    const a = iniciar(novoCronometro(), 10000);
    expect(decorrido(a, 9000)).toBe(0);
    expect(decorrido(parar(a, 9000), 20000)).toBe(0);
  });

  it('recusa instantes inválidos', () => {
    for (const mau of [NaN, Infinity, '1000', null, undefined]) {
      expect(() => iniciar(novoCronometro(), mau)).toThrow(TypeError);
      expect(() => parar(iniciar(novoCronometro(), 0), mau)).toThrow(TypeError);
      expect(() => decorrido(novoCronometro(), mau)).toThrow(TypeError);
    }
  });
});
