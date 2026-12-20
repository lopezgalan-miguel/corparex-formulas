# corparex-formulas

> **Aviso.** Estas fórmulas son estimaciones poblacionales, no un diagnóstico. No sustituyen a un profesional sanitario.

Fórmulas de gasto energético compartidas por Corparex y [ai-fitness-bot](https://github.com/lopezgalan-miguel/ai-fitness-bot), para que los dos den los mismos números. Funciones puras en TypeScript, sin dependencias.

| Función | Qué calcula |
| --- | --- |
| `calcBMI(peso, alturaCm)` | Índice de masa corporal |
| `calcBMRMifflinStJeor`, `calcBMRHarrisBenedict` | Tasa metabólica basal con cada ecuación (Harris-Benedict revisada) |
| `calcBMR({ sex, age, weight, heightCm })` | Tasa metabólica basal: Mifflin-St Jeor con IMC ≥ 25 (`MIFFLIN_BMI_CUTOFF`) y Harris-Benedict por debajo; devuelve el valor y la ecuación usada |
| `calcTDEE(tmb, nivel)` | Gasto energético diario: TMB por el factor de `ACTIVITY_FACTORS` |

Unidades: kg, cm, años y kcal al día. `Sex` vale `"M"` o `"F"`.

## Instalación

Se instala desde git, fijado a una etiqueta; al instalarse se compila solo:

```sh
npm install github:lopezgalan-miguel/corparex-formulas#v0.1.0
```

## Desarrollo

```sh
npm install
npm test          # casos calculados a mano
npm run typecheck
npm run build     # genera dist/
```

Un cambio en una fórmula cambia los números de los dos proyectos: va con su test, una etiqueta nueva y la actualización de la dependencia en ambos.

## Licencia

MIT.
