// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { montarFaixas } from '../js/faixas.js';
import { texto } from '../js/textos.js';

let instante;
let contentor;
let painel;

const tocar = (el) => el.dispatchEvent(new Event('pointerdown', { bubbles: true }));
const faixa = (n) => contentor.querySelectorAll('.faixa')[n - 1];
const tempo = (n) => faixa(n).querySelector('.tempo').textContent;

beforeEach(() => {
  instante = 1000;
  document.body.innerHTML = '<main id="f"></main>';
  contentor = document.getElementById('f');
  painel = montarFaixas(contentor, {
    numFaixas: 4,
    agora: () => instante,
    textoDe: (c) => texto('pt', c),
  });
});

describe('ecrã das faixas', () => {
  it('mostra 4 faixas a zero, prontas', () => {
    expect(contentor.querySelectorAll('.faixa')).toHaveLength(4);
    for (let n = 1; n <= 4; n++) {
      expect(tempo(n)).toBe('0:00.0');
      expect(faixa(n).dataset.estado).toBe('pronto');
    }
  });

  it('tocar numa faixa inicia só essa faixa', () => {
    tocar(faixa(2));
    instante += 12345;
    painel.atualizarTempos();
    expect(tempo(2)).toBe('0:12.3');
    expect(tempo(1)).toBe('0:00.0');
  });

  it('Parar fixa o tempo dessa faixa', () => {
    tocar(faixa(1));
    instante += 5000;
    tocar(faixa(1).querySelector('.botao-parar'));
    instante += 9000;
    painel.atualizarTempos();
    expect(tempo(1)).toBe('0:05.0');
    expect(faixa(1).dataset.estado).toBe('terminado');
  });

  it('tocar no botão Parar ou nas iniciais não inicia a faixa', () => {
    tocar(faixa(3).querySelector('.botao-parar'));
    tocar(faixa(3).querySelector('.nome'));
    expect(faixa(3).dataset.estado).toBe('pronto');
  });

  it('Repor só fica ativo depois de parar', () => {
    const repor = faixa(1).querySelector('.botao-repor');
    expect(repor.disabled).toBe(true);
    tocar(faixa(1));
    expect(repor.disabled).toBe(true);
    tocar(faixa(1).querySelector('.botao-parar'));
    expect(repor.disabled).toBe(false);
    repor.click();
    expect(faixa(1).dataset.estado).toBe('pronto');
    expect(tempo(1)).toBe('0:00.0');
  });

  it('Iniciar todos arranca as 4 faixas no mesmo instante', () => {
    painel.iniciarTodos();
    instante += 2000;
    painel.atualizarTempos();
    for (let n = 1; n <= 4; n++) expect(tempo(n)).toBe('0:02.0');
  });

  it('limpa o nome escrito (iniciais ou alcunha, até 10 caracteres)', () => {
    const campo = faixa(1).querySelector('.nome');
    campo.value = '<b>Ana</b> Beatriz Silva';
    campo.dispatchEvent(new Event('input'));
    expect(campo.value).toBe('bAnab Beat');
  });

  it('o nome pode ser mudado a qualquer momento, mesmo a correr, sem mexer no tempo', () => {
    const campo = faixa(2).querySelector('.nome');
    tocar(faixa(2));
    instante += 3000;
    tocar(campo);
    campo.value = 'Rui';
    campo.dispatchEvent(new Event('input'));
    instante += 1000;
    campo.value = 'Tó';
    campo.dispatchEvent(new Event('input'));
    painel.atualizarTempos();
    expect(campo.value).toBe('Tó');
    expect(campo.disabled).toBe(false);
    expect(faixa(2).dataset.estado).toBe('a_correr');
    expect(tempo(2)).toBe('0:04.0');
    tocar(faixa(2).querySelector('.botao-parar'));
    expect(campo.disabled).toBe(false);
  });

  it('mostra "Atleta N" no campo vazio', () => {
    expect(faixa(3).querySelector('.nome').placeholder).toBe('Atleta 3');
  });
});
