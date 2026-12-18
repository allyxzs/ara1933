<p align="center"><img src="assets/demo.gif" alt="ARA 1933 demo" width="720"></p>

<p align="center"><img src="assets/logo.svg" alt="ARA 1933 logo" width="120"></p>

# ARA 1933 — Laboratorio de Encurtidos

**Proporciones de salmuera para encurtidos rápidos y combinaciones de sabor — un laboratorio ácido solo en tu máquina.**

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![CI](https://github.com/allyxzs/ara1933/actions/workflows/ci.yml/badge.svg)

## Qué hace

ARA 1933 formula encurtidos rápidos de refrigerador: vinagre y agua según tu proporción, sal por peso de salmuera, un toque de azúcar, acidez final estimada, combinaciones de sabor (eneldo, picante, dulce, cúrcuma, hierbas) escaladas al frasco y guía honesta de vida en refrigerador.

- Interfaz oscura premium única: frasco de encurtidos con lanzas y burbujas
- Interfaz trilingüe EN (predeterminado) / PT / ES con preferencia guardada
- CLI + API JSON local, demo sin conexión determinista, gráfico SVG del propio código
- Proporción de salmuera con acidez final estimada
- Catálogo de combinaciones de sabor por frasco

## Interfaz

![ARA 1933](assets/print.png)

## Gráfico generado por el propio código

![chart](assets/grafico.svg)

## Ejecutar localmente

Sin dependencias externas. Solo biblioteca estándar. (TypeScript)

```bash
./bin/ara1933 demo
./bin/ara1933 pickle exemplo/picles.json
./bin/ara1933 grafico assets/grafico.svg
./bin/ara1933 serve   # http://127.0.0.1:19330
make check
```

## Demo determinista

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

## Ejemplo de entrada

[`exemplo/picles.json`](exemplo/picles.json) — datos ficticios y fijos (fecha de referencia 2026-12-18), totalmente sin conexión.

## API local

| Method | Route | Description |
|---|---|---|
| GET | `/api/health` | `{"ok":true,"agente":"ara1933","porta":19330}` — comprobación de salud |
| GET | `/api/demo` | resumen de la demo determinista |
| POST | `/api/pickle` | análisis principal (cuerpo JSON) |

## Pruebas

```bash
make check
```

## Privacidad

Local y privado: el servidor escucha solo en `127.0.0.1:19330`, sin red externa, sin CDN, sin telemetría. Tus datos nunca salen de tu máquina.

## Límites honestos

Nota de seguridad alimentaria: son encurtidos rápidos de refrigerador, NO conserva de estante. Mantén refrigerado, usa frascos limpios y no guardes a temperatura ambiente. Esto no sustituye recetas probadas de conserva ni la guía oficial de seguridad alimentaria.

## Licencia

MIT — Copyright (c) 2026 allyxzs. Ver [LICENSE](LICENSE).
