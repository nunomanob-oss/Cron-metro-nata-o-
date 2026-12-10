import { montarFaixas } from './faixas.js';
import { texto } from './textos.js';
import { agora } from './relogio.js';
import { manterEcraLigado } from './ecra-ligado.js';

const NUM_FAIXAS = 4;
let lingua = 'pt';
let estadoEcra = 'indisponivel';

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
  atualizarAviso();
}

function atualizarAviso() {
  const aviso = el('aviso-ecra');
  aviso.hidden = estadoEcra === 'ligado';
  aviso.textContent = textoDe('ecra_pode_apagar');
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

// O iPadOS pode só aceitar o pedido depois de um toque: volta a pedir no toque seguinte.
manterEcraLigado(navigator, document, (estado) => {
  estadoEcra = estado;
  atualizarAviso();
}).then((pedirDeNovo) => {
  document.addEventListener('pointerdown', () => {
    if (estadoEcra !== 'ligado') pedirDeNovo();
  });
});

// Funcionar sem internet: só existe com HTTPS (ou localhost).
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}
