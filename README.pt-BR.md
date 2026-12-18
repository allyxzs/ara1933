<p align="center"><img src="assets/demo.gif" alt="ARA 1933 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1933 logo" width="120"></p>

# ARA 1933 — Laboratório de Picles

**Proporções de salmoura para picles rápidos e combinações de sabor — um laboratório azedinho só na sua máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1933/actions/workflows/ci.yml/badge.svg)

## O que faz

O ARA 1933 formula picles rápidos de geladeira: vinagre e água pela sua proporção, sal pelo peso da salmoura, um toque de açúcar, acidez final estimada, combinações de sabor (endro, picante, doce, cúrcuma, ervas) escaladas ao pote e orientação honesta de vida de geladeira.

- Interface escura premium única: pote de picles com lanças e bolhas
- Interface trilíngue EN (padrão) / PT / ES com preferência salva
- CLI + API JSON local, demo offline determinística, gráfico SVG do próprio código
- Proporção da salmoura com acidez final estimada
- Catálogo de combinações de sabor por pote

## Interface

![ARA 1933](assets/print.png)

## Gráfico gerado pelo próprio código

![chart](assets/grafico.svg)

## Rodar localmente

Sem dependências externas. Só biblioteca padrão. (TypeScript)

```bash
./bin/ara1933 demo
./bin/ara1933 pickle exemplo/picles.json
./bin/ara1933 grafico assets/grafico.svg
./bin/ara1933 serve   # http://127.0.0.1:19330
make check
```

## Demo determinística

```text
ARA 1933 — Pickling Lab (demo, 2026-12-18)
cucumber · dill · brine 800 ml · final acidity ~1.6% · fridge 60 days
Vegetable · cucumber          800 g       spears stay crisp; trim blossom end
Vinegar (5% acidity)          400 ml      1 part(s)
Water                         400 ml      1 part(s)
Salt                          20 g        2.5% of brine weight
Sugar                         8 g         dill profile
Flavor · dill fronds          4.8 g       per this jar size
Flavor · mustard seed         3.2 g       per this jar size
Flavor · garlic cloves        3.2 pcs     per this jar size
Flavor · black peppercorns    1.6 g       per this jar size
Ready to eat                  48 h        flavor keeps deepening for a week
Fridge life                   60 days     submerged, clean fork only
! Refrigerator pickles only — NOT shelf-stable canning. Keep refrigerated; this does not replace tested canning recipes or official food-safety guidance.
```

## Exemplo de entrada

[`exemplo/picles.json`](exemplo/picles.json) — dados fictícios e fixos (data de referência 2026-12-18), totalmente offline.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1933","porta":19330}` — verificação de saúde |
| GET | `/api/demo` | resumo da demo determinística |
| POST | `/api/pickle` | análise principal (corpo JSON) |

## Testes

```bash
make check
```

## Privacidade

Local e privado: o servidor escuta só em `127.0.0.1:19330`, sem rede externa, sem CDN, sem telemetria. Seus dados nunca saem da sua máquina.

## Limites honestos

Nota de segurança alimentar: são picles rápidos de geladeira, NÃO conserva de prateleira. Mantenha refrigerado, use potes limpos e não guarde em temperatura ambiente. Isso não substitui receitas testadas de conserva nem orientação oficial de segurança alimentar.

## Licença

MIT — Copyright (c) 2026 allyxzs. Veja [LICENSE](LICENSE).
