# -*- coding: utf-8 -*-
"""Textos nuevos de Dynamic Matrix Heatmap 1.3 en los 12 idiomas, y src/strings.ts regenerado.

El generador original (i18n_runtime.py) vivía en un scratchpad y se perdió. Este hace lo mismo para lo nuevo:
 - añade o actualiza en stringResources/<idioma>/resources.resjson las claves de NUEVOS (por idioma);
 - regenera src/strings.ts con las claves que ya llevaba más las de RUNTIME_NUEVAS (textos que escribe el visual
   y que Desktop no traduce con getDisplayName porque no están en capabilities.json).
Ejecutar desde la raíz del repo:  python tools/i18n_dm.py
"""
import io, json, os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LANGS = ["en-US", "de-DE", "es-ES", "fr-FR", "it-IT", "ja-JP", "ko-KR", "nl-NL", "pl-PL", "pt-BR", "pt-PT", "zh-CN"]
NUEVOS = json.load(io.open(os.path.join(ROOT, "tools", "i18n_dm_1_3.json"), encoding="utf-8"))
RUNTIME_NUEVAS = ["Visual_Notice_NonAdditive", "Visual_LegendRules"]


def main():
    res = {}
    for lg in LANGS:
        p = os.path.join(ROOT, "stringResources", lg, "resources.resjson")
        d = json.load(io.open(p, encoding="utf-8"))
        for k, por_idioma in NUEVOS.items():
            d[k] = por_idioma.get(lg) or por_idioma["en-US"]
        io.open(p, "w", encoding="utf-8", newline="\n").write(json.dumps(d, indent=2, ensure_ascii=False) + "\n")
        res[lg] = d
    ts = io.open(os.path.join(ROOT, "src", "strings.ts"), encoding="utf-8").read()
    cab = ts[:ts.index("export const STRINGS")]
    viejo = json.loads(re.search(r"export const STRINGS: Record<string, Record<string, string>> = (\{.*\});", ts, re.S).group(1))
    claves = sorted(set(k for t in viejo.values() for k in t) | set(RUNTIME_NUEVAS))
    tabla = {lg: {k: res[lg][k] for k in claves if k in res[lg] and res[lg][k] != res["en-US"].get(k)} for lg in LANGS if lg != "en-US"}
    io.open(os.path.join(ROOT, "src", "strings.ts"), "w", encoding="utf-8", newline="\n").write(
        cab + "export const STRINGS: Record<string, Record<string, string>> = " + json.dumps(tabla, ensure_ascii=False, indent=4) + ";\n")
    print(len(NUEVOS), "claves nuevas ·", len(claves), "en el bundle")


if __name__ == "__main__":
    main()
