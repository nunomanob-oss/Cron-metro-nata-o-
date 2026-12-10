import { novoCronometro, iniciar, parar, repor, decorrido } from './cronometro.js';
import { formatarTempo } from './formatar.js';
import { limparNome, MAX_NOME } from './nome-atleta.js';

const CHAVES_ESTADO = { pronto: 'toque_para_iniciar', a_correr: 'a_correr', terminado: 'terminado' };

function criarElemento(tag, classe) {
  const el = document.createElement(tag);
  if (classe) el.className = classe;
  return el;
}

/** Cria uma faixa no ecrã. Todo o texto entra por textContent ou value. */
function criarFaixa(numero) {
  const raiz = criarElemento('section', 'faixa');
  const campoNome = criarElemento('input', 'nome');
  campoNome.type = 'text';
  campoNome.maxLength = MAX_NOME;
  campoNome.autocomplete = 'off';
  campoNome.autocapitalize = 'words';
  campoNome.spellcheck = false;
  campoNome.setAttribute('autocorrect', 'off');
  campoNome.setAttribute('enterkeyhint', 'done');

  const mostrador = criarElemento('div', 'mostrador');
  const tempo = criarElemento('div', 'tempo');
  tempo.setAttribute('role', 'timer');
  const estado = criarElemento('div', 'estado');
  mostrador.append(tempo, estado);

  const botaoParar = criarElemento('button', 'botao botao-parar');
  botaoParar.type = 'button';
  const botaoRepor = criarElemento('button', 'botao botao-repor');
  botaoRepor.type = 'button';

  raiz.append(campoNome, mostrador, botaoParar, botaoRepor);
  return { numero, raiz, campoNome, tempo, estado, botaoParar, botaoRepor, cronometro: novoCronometro() };
}

/**
 * Monta as faixas e devolve funções para a app.
 * @param {HTMLElement} contentor
 * @param {{numFaixas: number, agora: () => number, textoDe: (chave: string) => string}} opcoes
 */
export function montarFaixas(contentor, { numFaixas, agora, textoDe }) {
  const faixas = Array.from({ length: numFaixas }, (_, i) => criarFaixa(i + 1));

  function desenhar(f, instante) {
    f.tempo.textContent = formatarTempo(decorrido(f.cronometro, instante));
    f.estado.textContent = textoDe(CHAVES_ESTADO[f.cronometro.estado]);
    f.botaoParar.disabled = f.cronometro.estado !== 'a_correr';
    f.botaoRepor.disabled = f.cronometro.estado !== 'terminado';
    f.raiz.dataset.estado = f.cronometro.estado;
  }

  function atualizarTextos() {
    for (const f of faixas) {
      f.botaoParar.textContent = textoDe('parar');
      f.botaoRepor.textContent = textoDe('repor');
      f.campoNome.setAttribute('aria-label', `${textoDe('nome_atleta')} ${f.numero}`);
      f.campoNome.placeholder = `${textoDe('atleta')} ${f.numero}`;
      f.raiz.setAttribute('aria-label', `${textoDe('faixa')} ${f.numero}`);
      desenhar(f, agora());
    }
  }

  for (const f of faixas) {
    // Iniciar no pointerdown: reage quando o dedo toca, sem esperar que saia.
    f.raiz.addEventListener('pointerdown', (ev) => {
      if (ev.target.closest('button, input')) return;
      f.cronometro = iniciar(f.cronometro, agora());
      desenhar(f, agora());
    });
    f.botaoParar.addEventListener('pointerdown', () => {
      f.cronometro = parar(f.cronometro, agora());
      desenhar(f, agora());
    });
    f.botaoRepor.addEventListener('click', () => {
      f.cronometro = repor(f.cronometro);
      desenhar(f, agora());
    });
    f.campoNome.addEventListener('input', () => {
      const limpo = limparNome(f.campoNome.value, { aEscrever: true });
      if (limpo !== f.campoNome.value) f.campoNome.value = limpo;
    });
    f.campoNome.addEventListener('change', () => {
      f.campoNome.value = limparNome(f.campoNome.value);
    });
    contentor.append(f.raiz);
  }

  function iniciarTodos() {
    const instante = agora();
    for (const f of faixas) {
      f.cronometro = iniciar(f.cronometro, instante);
      desenhar(f, instante);
    }
  }

  function atualizarTempos() {
    const instante = agora();
    for (const f of faixas) {
      if (f.cronometro.estado === 'a_correr') {
        f.tempo.textContent = formatarTempo(decorrido(f.cronometro, instante));
      }
    }
  }

  atualizarTextos();
  return { iniciarTodos, atualizarTempos, atualizarTextos };
}
