# -*- coding: utf-8 -*-
"""Simulador Playwright de Dynamic Matrix Heatmap 1.3: Ratios exactos (suma ÷ suma), formato dinámico, Accesibilidad y
marca de agua común. Datos: Begudes Nord (ficticia), margen y ventas por zona, producto y canal.

    node build-test.js --free && rm -rf .tmp/sim_free && cp -r .tmp/drop .tmp/sim_free
    node build-test.js        && rm -rf .tmp/sim_pro  && cp -r .tmp/drop .tmp/sim_pro
    python tools/simulador/harness.py
"""
import asyncio, io, json, os, random, sys
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "capturas")
FALLOS = []

STUB = r"""
window.__ev = [];
window.powerbi = { visuals: { plugins: {} }, extensibility: {} };
(function(){
 function mkId(k){ return { __k:k, getKey(){return k;}, getSelector(){return {k};}, equals(o){return !!o && o.__k===k;}, includes(o){ return !!o && o.__k===k; } }; }
 window.__persist = [];
 window.__host = {
  eventService: { renderingStarted(){ __ev.push('S'); }, renderingFinished(){ __ev.push('F'); }, renderingFailed(o,m){ __ev.push('X'); console.error('FAILED', m); } },
  createSelectionManager(){ return { select(){ return Promise.resolve([]); }, clear(){ return Promise.resolve(); }, getSelectionIds(){ return []; },
     hasSelection(){ return false; }, registerOnSelectCallback(){}, showContextMenu(){ return Promise.resolve(); } }; },
  createSelectionIdBuilder(){ const k=[]; return { withCategory(c,i){ k.push(c.source.queryName+'='+c.values[i]); return this; },
     withMeasure(m){ k.push(m); return this; }, withSeries(){ return this; }, createSelectionId(){ return mkId(k.join('|')); } }; },
  createLocalizationManager(){ return { getDisplayName(k){ return k; } }; },
  tooltipService: { enabled(){ return true; }, show(o){ window.__tip = o; }, move(){}, hide(){} },
  subSelectionService: { subSelect(){}, updateRegionOutlines(){} },
  hostCapabilities: { allowInteractions: true }, locale: 'en-US',
  colorPalette: { isHighContrast: !!window.__sysHC, foreground:{value: window.__sysHC ? '#FFFF00' : '#252423'}, background:{value: window.__sysHC ? '#000000' : '#FFFFFF'},
    foregroundNeutralSecondary:{value:'#605E5C'}, foregroundSelected:{value:'#1AEBFF'}, getColor(k){ return {value:'#118DFF'}; } },
  fetchMoreData(){ return false; }, persistProperties(p){ __persist.push(p); }, launchUrl(){}, displayWarningIcon(){}, hideWarningIcon(){},
 };
 if (window.__license) window.__host.licenseManager = {
   getAvailableServicePlans(){ return Promise.resolve({ plans: [], isLicenseUnsupportedEnv: false, isLicenseInfoAvailable: true }); },
   notifyFeatureBlocked(){ return Promise.resolve(true); }, notifyLicenseRequired(){ return Promise.resolve(true); }, clearLicenseNotification(){ return Promise.resolve(true); } };
})();
"""

ZONAS = ["Barcelona", "Girona", "Lleida", "Tarragona", "Andorra", "Mallorca", "València"]
PRODS = ["Beer", "Water", "Wine", "Cava", "Soft drinks", "Juice"]
CANALES = ["Horeca", "Retail", "Online"]


def filas():
    rnd = random.Random(3)
    out = []
    for z in ZONAS:
        for p in PRODS:
            for c in CANALES:
                ventas = round(rnd.uniform(50, 400), 1)
                margen = round(ventas * rnd.uniform(0.1, 0.45), 1)
                out.append((z, p, c, margen, ventas, margen / ventas))
    return out


def dv(objects=None, dyn=False):
    f = filas()
    def cat(n, q, vals): return {"source": {"displayName": n, "queryName": q, "roles": {"dimensions": True}}, "values": vals}
    cats = [cat("Zone", "S.Zone", [x[0] for x in f]), cat("Product", "S.Product", [x[1] for x in f]), cat("Channel", "S.Channel", [x[2] for x in f])]
    def val(n, q, i, fmt):
        v = {"source": {"displayName": n, "queryName": q, "roles": {"measures": True}, "isMeasure": True, "format": fmt}, "values": [x[i] for x in f]}
        return v
    vals = [val("Margin", "Sum(S.Margin)", 3, "#,0.0"), val("Sales", "Sum(S.Sales)", 4, "#,0.0"), val("Margin %", "S.Margin %", 5, "0.0%")]
    if dyn:
        vals[1]["objects"] = [{"general": {"formatString": '#,0.0 "k\u20ac"'}} for _ in f]
    return {"metadata": {"columns": [c["source"] for c in cats] + [v["source"] for v in vals], "objects": objects or {}},
            "categorical": {"categories": cats, "values": vals}}


def check(name, ok, detail=""):
    print(f"  {'OK   ' if ok else 'FALLO'} {name}{'  — ' + detail if detail else ''}")
    if not ok: FALLOS.append(name)


async def page(browser, build, data, W=900, H=520, view=0, sys_hc=False, license=False, name=None, bg="#FFFFFF"):
    drop = os.path.join(ROOT, ".tmp", build)
    guid = json.load(io.open(os.path.join(drop, "pbiviz.json"), encoding="utf-8"))["visual"]["guid"]
    pg = await browser.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type == "error" else None)
    pg.on("pageerror", lambda e: errs.append(str(e)))
    await pg.set_content(f"<html><body style='margin:0;background:{bg}'><div id='host' style='position:relative;width:{W}px;height:{H}px;overflow:hidden'></div></body></html>")
    await pg.add_style_tag(path=os.path.join(drop, "visual.css"))
    await pg.add_script_tag(content=f"window.__sysHC = {json.dumps(sys_hc)}; window.__license = {json.dumps(license)};")
    await pg.add_script_tag(content=STUB)
    await pg.add_script_tag(path=os.path.join(drop, "visual.js"))
    await pg.evaluate("(g) => { window.__v = powerbi.visuals.plugins[g].create({ element: document.getElementById('host'), host: __host }); }", guid)
    await pg.evaluate("([dv, W, H, vm]) => __v.update({ dataViews: dv ? [dv] : [], viewport: {width: W, height: H}, type: 2, operationKind: 0, viewMode: vm })",
                      [data, W, H, view])
    await pg.wait_for_timeout(500)
    if name:
        await pg.screenshot(path=os.path.join(OUT, name + ".png"))
    ev = await pg.evaluate("() => __ev.join('')")
    check(f"{name or 'página'}: sin errores y eventos de render 1:1", not errs and ev.count("S") == ev.count("F") and "X" not in ev, f"eventos {ev} {errs[:2]}")
    return pg



CELLS = "() => Array.from(document.querySelectorAll('td')).map(t => t.textContent.trim()).filter(x => x)"


async def ficha(b):
    """Imágenes de la ficha (1.3): build de prueba con Pro forzado (sin marca de agua)."""
    async def shot(name, data, W, H):
        pg = await page(b, "sim_pro", data, W, H, name=name)
        await pg.close()
    xy = {"xDimension": "Zone", "yDimension": "Product"}
    await shot("60_central", dv({"selectionState": {**xy, "valueKey": "m:1"}, "layout": {"controlsPosition": "top"}}), 852, 354)
    await shot("60_free", dv({"selectionState": {**xy, "valueKey": "m:1"}, "layout": {"controlsPosition": "top"}}), 900, 420)
    await shot("60_pro", dv({"selectionState": {**xy, "valueKey": "m:1", "groupDimension": "Channel"}, "values": {"showTotals": True}}), 1000, 760)
    await shot("60_hero", dv({"selectionState": {**xy, "valueKey": "r:1"}, "values": {"showTotals": True}, "legend": {"show": True},
                              "ratios": {"ratio1Num": "1", "ratio1Den": "2", "ratio1Name": "Margin rate"}}), 1080, 560)
    for k, (w, hh) in {"l": (900, 520), "m": (520, 330), "s": (340, 190)}.items():
        await shot("61_size_" + k, dv({"selectionState": {**xy, "valueKey": "m:1"}}), w, hh)
    for k in ("boardroom", "ledger", "editorial", "signal", "aurora", "terrace"):
        await shot("62_style_" + k, dv({"selectionState": {**xy, "valueKey": "m:1"}, "style": {"template": k}, "layout": {"controlsPosition": "top"}}), 900, 400)


async def main():
    os.makedirs(OUT, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        if "ficha" in sys.argv:
            await ficha(b); await b.close(); print(f"{len(FALLOS)} fallos"); return
        f = filas()
        print("Ratios exactos")
        sel = {"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "r:1"},
               "ratios": {"ratio1Num": "1", "ratio1Den": "2", "ratio1Name": "Margin rate"}, "values": {"showTotals": True}}
        pg = await page(b, "sim_pro", dv(sel), 900, 520, name="01_ratio_margen")
        cells = await pg.evaluate(CELLS)
        z, pr = "Barcelona", "Beer"
        ok_val = sum(x[3] for x in f if x[0] == z and x[1] == pr) / sum(x[4] for x in f if x[0] == z and x[1] == pr)
        total = sum(x[3] for x in f) / sum(x[4] for x in f)
        esperado = f"{ok_val * 100:.1f}%"; esperado_tot = f"{total * 100:.1f}%"
        check(f"celda Barcelona·Beer = suma margen ÷ suma ventas ({esperado})", esperado in cells, " ".join(cells[:14]))
        check(f"total general = cociente de las sumas ({esperado_tot})", esperado_tot in cells, " ".join(cells[-6:]))
        sumado = f"{sum(x[5] for x in f if x[0] == z and x[1] == pr) * 100:.1f}%"
        check("no aparece la suma de cocientes", sumado not in cells, sumado)
        opts = await pg.evaluate("() => Array.from(document.querySelectorAll('select option')).map(o => o.textContent)")
        check("el Ratio aparece en el selector de valor con su nombre", "Margin rate" in opts, str(opts))
        await pg.close()
        sel2 = {"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "m:2"}}
        pg = await page(b, "sim_pro", dv(sel2), 900, 520, view=1, name="02_margen_pct_sumado_aviso")
        txt = await pg.evaluate("() => document.body.innerText")
        check("una medida de cociente re-agregada avisa y propone Ratios", "Ratios" in txt, txt[:200].replace("\n", " "))
        await pg.close()

        print("Formato dinámico")
        pg = await page(b, "sim_pro", dv({"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "m:1"}}, dyn=True), 900, 520, name="03_formato_dinamico")
        cells = await pg.evaluate(CELLS)
        check("cadena dinámica común en las celdas", any("k\u20ac" in c for c in cells), " ".join(cells[:6]))
        await pg.close()

        print("Accesibilidad")
        pg = await page(b, "sim_pro", dv({"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "m:0"}, "accessibility": {"highContrast": "on", "minTextSize": 14, "focusColor": {"solid": {"color": "#D00000"}}, "focusWidth": 5}}), 900, 520, name="04_accesibilidad")
        st = await pg.evaluate("""() => { const r = document.querySelector('.dmh-root'); const tds = Array.from(document.querySelectorAll('td, th'));
            return { f: r.style.getPropertyValue('--dmh-focus') + ' ' + r.style.getPropertyValue('--dmh-focus-w'),
                     min: Math.min(...tds.map(t => parseFloat(t.style.fontSize || '99'))), bg: Array.from(new Set(tds.map(t => t.style.backgroundColor))).slice(0, 3) }; }""")
        check("alto contraste 'On': celdas sin la escala de color", all(x in ("", "rgb(255, 255, 255)") for x in st["bg"]), str(st["bg"]))
        check("foco: en alto contraste, el color de selección (negro) y el grosor de la tarjeta", st["f"].strip() == "#000000 5px", st["f"])
        check("tamaño mínimo 14 en celdas y cabeceras", 14 <= st["min"] < 99, str(st["min"]))
        fm = await pg.evaluate("() => __v.getFormattingModel().cards.map(c => c.uid)")
        check("tarjetas Ratios y Accessibility en el panel", any(u.startswith("ratios") for u in fm) and any(u.startswith("accessibility") for u in fm), str(fm))
        await pg.close()

        print("Estilos de la colección y leyenda")
        base = {"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "m:0"}}
        for k, bg, main in (("boardroom", "rgb(22, 38, 61)", "rgb(201, 164, 92)"), ("aurora", "gradient", "rgb(124, 231, 208)"), ("signal", "rgb(255, 255, 255)", "rgb(31, 122, 77)")):
            o = json.loads(json.dumps(base)); o["style"] = {"template": k}
            pg = await page(b, "sim_pro", dv(o), 900, 520, name=f"07_estilo_{k}")
            st = await pg.evaluate("""() => ({ bg: document.querySelector('.dmh-root').style.background,
                cols: Array.from(new Set(Array.from(document.querySelectorAll('td')).map(t => t.style.backgroundColor))) })""")
            check(f"estilo {k}: fondo del visual y celda máxima con el color del estilo", (bg in st["bg"]) and main in st["cols"], str(st)[:200])
            await pg.close()
        o = json.loads(json.dumps(base)); o["style"] = {"template": "tiles"}
        pg = await page(b, "sim_pro", dv(o), 900, 520, name="08_plantilla_antigua_tiles")
        sp = await pg.evaluate("() => document.querySelector('table.dmh-table').style.borderSpacing")
        check("plantilla 1.2 'tiles' sigue aplicando su separación (4 px)", sp == "4px", sp)
        await pg.close()
        o = json.loads(json.dumps(base)); o["legend"] = {"show": True}
        pg = await page(b, "sim_pro", dv(o), 900, 520, name="09_leyenda")
        lg = await pg.evaluate("() => { const l = document.querySelector('.dmh-legend'); return l ? l.textContent : null; }")
        check("leyenda: degradado con mínimo y máximo", bool(lg) and len(lg) > 3, str(lg))
        await pg.close()
        pg = await page(b, "sim_pro", dv(base), 900, 520)
        lg = await pg.evaluate("() => !!document.querySelector('.dmh-legend')")
        check("leyenda apagada por defecto (los informes guardados no cambian)", not lg)
        await pg.close()

        print("Marca de agua común")
        pg = await page(b, "sim_free", dv({"selectionState": {"xDimension": "Zone", "yDimension": "Product", "valueKey": "m:0", "groupDimension": "Channel"}}), 900, 520, view=1, license=True, name="05_marca")
        await pg.wait_for_timeout(400)
        wm = await pg.evaluate("() => { const w = document.querySelector('.tcviz-wm'); return w ? { d: getComputedStyle(w).display, t: w.textContent } : null; }")
        check("vista previa sin licencia: marca común", wm is not None and wm["d"] in ("flex", "none"), str(wm))
        old = await pg.evaluate("() => !!document.querySelector('.dmh-watermark')")
        check("la marca propia antigua ya no existe", not old)
        await pg.close()
        pg = await page(b, "sim_pro", None, 640, 400, name="06_inicio")
        await pg.close()
        await b.close()
    print(f"\n{len(FALLOS)} fallos" + (": " + ", ".join(FALLOS) if FALLOS else ""))
    sys.exit(1 if FALLOS else 0)


if __name__ == "__main__":
    asyncio.run(main())
