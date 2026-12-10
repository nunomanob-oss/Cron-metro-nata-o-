# Cronómetro de natação

Cronómetro para treino de natação e apneia no iPad: uma faixa grande e colorida por atleta, cada uma com o seu cronómetro. Mais tarde vai mostrar a frequência cardíaca (FC) de cada atleta, lida de braçadeiras Bluetooth, e exportar os treinos para a app Swim Coach Pro.

*Swim timer for the iPad: one large coloured lane per athlete, each with its own stopwatch. Heart rate from Bluetooth straps and export to Swim Coach Pro come in later phases.*

## Estado

Em desenvolvimento: fase **F0**, protótipo com 4 faixas no Safari do iPad.

Abrir a app: https://nunomanob-oss.github.io/Cron-metro-nata-o-/

| Fase | O quê |
|---|---|
| F0 | Protótipo com 4 faixas no Safari do iPad |
| F1 | Voltas, parciais, desfazer, piscina de 25/50 m, guardar treinos, teclado Bluetooth |
| F2 | Frequência cardíaca por braçadeira Bluetooth (no browser Bluefy) |
| F3 | Exportar treinos em JSON e CSV para a Swim Coach Pro |
| F4 | Treino real na piscina |
| F5 | Consola própria numa mala estanque: ecrãs na tampa, teclas na base, arrumação das braçadeiras; marca própria e venda |

## Como vai funcionar

- App web (HTML, CSS e JavaScript), sem servidor, instalável no ecrã principal do iPad e a funcionar sem internet.
- Alvos de toque grandes, para mãos molhadas.
- O Bluetooth não atravessa a água: a FC mostrada é a última recebida, com a idade (ex.: "152 há 4 s"). Nunca se inventam valores.

## Privacidade

Os treinos ficam guardados só no próprio iPad. Usam-se apenas iniciais ou alcunhas dos atletas, nunca nomes completos, e nada é enviado para a internet.

## Desenvolvimento

Precisa do Node.js 22.12 ou mais recente (versão LTS de nodejs.org).

```sh
npm install    # instala o Vitest
npm test       # corre os testes
```

## Licença

MIT. Ver [LICENSE](LICENSE).
