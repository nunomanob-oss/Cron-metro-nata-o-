import { montarFaixas } from './faixas.js';
import { texto } from './textos.js';
import { agora } from './relogio.js';

const NUM_FAIXAS = 4;
let lingua = 'pt';

const textoDe = (chave) => texto(lingua, chave);
const el = (id) => document.getElementById(id);

const painel = montarFaixas(el('faixas'), { numFaixas: NUM_FAIXAS, agora, textoDe });

function atualizarCabecalho() {
  document.documentElement.lang = lingua === 'pt' ? 'pt-PT' : 'en';
  document.title = textoDe('titulo');
  el('titulo').textContent = textoDe('titulo');
  el('iniciar-todos').textContent = textoDe('iniciar_todos');
  el('lingua').textContent = textoDe('lingua');
  el('lingua').setAttribute('aria-label', textoDe('lingua_nome'));
}

el('iniciar-todos').addEventListener('pointerdown', () => painel.iniciarTodos());
el('lingua').addEventListener('click', () => {
  lingua = lingua === 'pt' ? 'en' : 'pt';
  atualizarCabecalho();
  painel.atualizarTextos();
});

function ciclo() {
  painel.atualizarTempos();
  requestAnimationFrame(ciclo);
}

atualizarCabecalho();
requestAnimationFrame(ciclo);
