import { describe, it, expect } from 'vitest';
import { formatarTempo } from '../js/formatar.js';

describe('formatarTempo', () => {
  it('mostra zero como 0:00.0', () => {
    expect(formatarTempo(0)).toBe('0:00.0');
  });

  it('mostra décimas e segundos com dois dígitos', () => {
    expect(formatarTempo(1234)).toBe('0:01.2');
    expect(formatarTempo(61234)).toBe('1:01.2');
  });

  it('arredonda sempre para baixo (nunca mostra um tempo melhor do que o real)', () => {
    expect(formatarTempo(99)).toBe('0:00.0');
    expect(formatarTempo(59999)).toBe('0:59.9');
    expect(formatarTempo(1999.9)).toBe('0:01.9');
  });

  it('passa ao minuto seguinte nos 60 s', () => {
    expect(formatarTempo(60000)).toBe('1:00.0');
  });

  it('mostra horas a partir de 60 minutos', () => {
    expect(formatarTempo(3599999)).toBe('59:59.9');
    expect(formatarTempo(3600000)).toBe('1:00:00.0');
    expect(formatarTempo(3723456)).toBe('1:02:03.4');
  });

  it('recusa valores negativos', () => {
    expect(() => formatarTempo(-1)).toThrow(RangeError);
  });

  it('recusa valores que não são números finitos', () => {
    for (const mau of [NaN, Infinity, -Infinity, '1000', null, undefined]) {
      expect(() => formatarTempo(mau)).toThrow();
    }
  });
});
