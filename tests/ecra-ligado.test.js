import { describe, it, expect, vi } from 'vitest';
import { manterEcraLigado } from '../js/ecra-ligado.js';

function documentoFalso() {
  const ouvintes = {};
  return {
    visibilityState: 'visible',
    addEventListener: (tipo, fn) => { ouvintes[tipo] = fn; },
    disparar(tipo) { ouvintes[tipo]?.(); },
  };
}

function bloqueioFalso() {
  const ouvintes = {};
  return {
    addEventListener: (tipo, fn) => { ouvintes[tipo] = fn; },
    libertar() { ouvintes.release?.(); },
  };
}

describe('manterEcraLigado', () => {
  it('avisa "ligado" quando o pedido é aceite', async () => {
    const nav = { wakeLock: { request: vi.fn().mockResolvedValue(bloqueioFalso()) } };
    const estados = [];
    await manterEcraLigado(nav, documentoFalso(), (e) => estados.push(e));
    expect(nav.wakeLock.request).toHaveBeenCalledWith('screen');
    expect(estados).toEqual(['ligado']);
  });

  it('avisa "indisponivel" se o browser não tem Wake Lock', async () => {
    const estados = [];
    await manterEcraLigado({}, documentoFalso(), (e) => estados.push(e));
    expect(estados).toEqual(['indisponivel']);
  });

  it('avisa "indisponivel" se o pedido é recusado', async () => {
    const nav = { wakeLock: { request: vi.fn().mockRejectedValue(new Error('recusado')) } };
    const estados = [];
    await manterEcraLigado(nav, documentoFalso(), (e) => estados.push(e));
    expect(estados).toEqual(['indisponivel']);
  });

  it('volta a pedir quando a app regressa ao primeiro plano', async () => {
    const bloqueio = bloqueioFalso();
    const nav = { wakeLock: { request: vi.fn().mockResolvedValue(bloqueio) } };
    const doc = documentoFalso();
    const estados = [];
    await manterEcraLigado(nav, doc, (e) => estados.push(e));
    bloqueio.libertar();
    expect(estados.at(-1)).toBe('indisponivel');
    doc.disparar('visibilitychange');
    await vi.waitFor(() => expect(nav.wakeLock.request).toHaveBeenCalledTimes(2));
    await vi.waitFor(() => expect(estados.at(-1)).toBe('ligado'));
  });

  it('devolve uma função para voltar a pedir (ex.: depois de um toque)', async () => {
    const nav = { wakeLock: { request: vi.fn().mockRejectedValueOnce(new Error('sem gesto')).mockResolvedValue(bloqueioFalso()) } };
    const estados = [];
    const pedirDeNovo = await manterEcraLigado(nav, documentoFalso(), (e) => estados.push(e));
    await pedirDeNovo();
    expect(estados).toEqual(['indisponivel', 'ligado']);
  });

  it('não pede enquanto a app está escondida', async () => {
    const nav = { wakeLock: { request: vi.fn().mockResolvedValue(bloqueioFalso()) } };
    const doc = documentoFalso();
    doc.visibilityState = 'hidden';
    await manterEcraLigado(nav, doc, () => {});
    expect(nav.wakeLock.request).not.toHaveBeenCalled();
  });
});
