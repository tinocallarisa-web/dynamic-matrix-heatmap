"use strict";

import { formattingSettings } from "powerbi-visuals-utils-formattingmodel";

import FormattingSettingsCard = formattingSettings.SimpleCard;
import FormattingSettingsSlice = formattingSettings.Slice;
import FormattingSettingsModel = formattingSettings.Model;

/**
 * How cell values are computed and displayed
 */
class ValuesCardSettings extends FormattingSettingsCard {
    showTotals = new formattingSettings.ToggleSwitch({
        name: "showTotals",
        displayName: "Show totals (Pro)",
        displayNameKey: "Visual_ShowTotals",
        value: false
    });

    name: string = "values";
    displayName: string = "Values";
    displayNameKey: string = "Visual_Values";
    // Sin esto el usuario sigue leyendo la tarjeta como global, que es justo el malentendido
    // que el reparto por medida viene a quitar.
    description: string = "Absolute or percentage is chosen in the visual itself, with the Show as dropdown next to Value, and each measure remembers its own.";
    descriptionKey: string = "Visual_Values_Desc";
    slices: Array<FormattingSettingsSlice> = [this.showTotals];
}

/**
 * Heatmap color scale (global min / mid / max)
 */
class HeatmapCardSettings extends FormattingSettingsCard {
    scheme = new formattingSettings.ItemDropdown({
        name: "scheme",
        displayName: "Color scheme",
        displayNameKey: "Visual_Scheme",
        items: [
            { value: "custom", displayName: "Custom (colors below)" },
            { value: "orange", displayName: "Orange" },
            { value: "blues", displayName: "Blues" },
            { value: "greens", displayName: "Greens" },
            { value: "purples", displayName: "Purples" },
            { value: "greys", displayName: "Greys" },
            { value: "trafficUp", displayName: "Red - yellow - green" },
            { value: "trafficDown", displayName: "Green - yellow - red" },
            { value: "diverging", displayName: "Blue - white - red" },
            { value: "viridis", displayName: "Viridis (cb)" },
            { value: "cividis", displayName: "Cividis (cb)" },
            { value: "github", displayName: "Activity (GitHub style)" }
        ],
        value: { value: "custom", displayName: "Custom (colors below)" }
    });

    minColor = new formattingSettings.ColorPicker({
        name: "minColor",
        displayName: "Minimum value color",
        displayNameKey: "Visual_MinColor",
        value: { value: "#FFFFFF" }
    });

    midColor = new formattingSettings.ColorPicker({
        name: "midColor",
        displayName: "Middle value color",
        displayNameKey: "Visual_MidColor",
        value: { value: "#FDBE85" }
    });

    maxColor = new formattingSettings.ColorPicker({
        name: "maxColor",
        displayName: "Maximum value color",
        displayNameKey: "Visual_MaxColor",
        value: { value: "#D94701" }
    });

    name: string = "heatmap";
    displayName: string = "Heatmap colors";
    displayNameKey: string = "Visual_Heatmap";
    slices: Array<FormattingSettingsSlice> = [this.scheme, this.minColor, this.midColor, this.maxColor];
}

/**
 * Reglas de color: un umbral pinta la celda de un color fijo, por encima del degradado.
 * Se evalúan sobre el valor tal como se muestra (un porcentaje se escribe como 0,25).
 */
function ruleSlices(n: number) {
    return {
        on: new formattingSettings.ToggleSwitch({ name: `rule${n}On`, displayName: `Rule ${n}`, displayNameKey: `Visual_Rule${n}`, value: false }),
        op: new formattingSettings.ItemDropdown({
            name: `rule${n}Op`, displayName: "Condition", displayNameKey: "Visual_RuleOp",
            items: [{ value: "gte", displayName: "Greater than or equal to" }, { value: "lte", displayName: "Less than or equal to" }],
            value: { value: n === 1 ? "gte" : "lte", displayName: n === 1 ? "Greater than or equal to" : "Less than or equal to" }
        }),
        value: new formattingSettings.NumUpDown({ name: `rule${n}Value`, displayName: "Value", displayNameKey: "Visual_RuleValue", value: 0 }),
        color: new formattingSettings.ColorPicker({ name: `rule${n}Color`, displayName: "Color", displayNameKey: "Visual_RuleColor",
            value: { value: n === 1 ? "#1A9850" : n === 2 ? "#D73027" : "#FEE08B" } })
    };
}

class RulesCardSettings extends FormattingSettingsCard {
    r1 = ruleSlices(1);
    r2 = ruleSlices(2);
    r3 = ruleSlices(3);
    name: string = "rules";
    displayName: string = "Color rules";
    displayNameKey: string = "Visual_Rules";
    description: string = "A rule paints the cells that meet it with its own color, over the gradient. The first rule that matches wins. Percentages are written as fractions: 0.25 for 25%.";
    descriptionKey: string = "Visual_Rules_Desc";
    slices: Array<FormattingSettingsSlice> = [
        this.r1.on, this.r1.op, this.r1.value, this.r1.color,
        this.r2.on, this.r2.op, this.r2.value, this.r2.color,
        this.r3.on, this.r3.op, this.r3.value, this.r3.color
    ];
}

/**
 * Qué filas y columnas se ven y en qué orden
 */
function orderDropdown(name: string, displayName: string, key: string) {
    return new formattingSettings.ItemDropdown({
        name, displayName, displayNameKey: key,
        items: [
            { value: "auto", displayName: "Automatic" },
            { value: "nameAsc", displayName: "Name A to Z" },
            { value: "nameDesc", displayName: "Name Z to A" },
            { value: "valueDesc", displayName: "Total, highest first" },
            { value: "valueAsc", displayName: "Total, lowest first" }
        ],
        value: { value: "auto", displayName: "Automatic" }
    });
}

class AxesCardSettings extends FormattingSettingsCard {
    rowsOrder = orderDropdown("rowsOrder", "Row order", "Visual_RowsOrder");
    colsOrder = orderDropdown("colsOrder", "Column order", "Visual_ColsOrder");
    maxRows = new formattingSettings.NumUpDown({ name: "maxRows", displayName: "Maximum rows", displayNameKey: "Visual_MaxRows", value: 25 });
    maxCols = new formattingSettings.NumUpDown({ name: "maxCols", displayName: "Maximum columns", displayNameKey: "Visual_MaxCols", value: 25 });
    others = new formattingSettings.ToggleSwitch({ name: "others", displayName: "Group the rest as Others", displayNameKey: "Visual_Others", value: true });
    clusterRows = new formattingSettings.ToggleSwitch({ name: "clusterRows", displayName: "Order rows by similarity (Pro)", displayNameKey: "Visual_ClusterRows", value: false });
    clusterCols = new formattingSettings.ToggleSwitch({ name: "clusterCols", displayName: "Order columns by similarity (Pro)", displayNameKey: "Visual_ClusterCols", value: false });
    name: string = "axes";
    displayName: string = "Rows and columns";
    displayNameKey: string = "Visual_Axes";
    description: string = "Automatic keeps the data order, and puts days of the week and months in calendar order. Beyond the maximum, the categories with the smallest totals are grouped as Others so the totals still add up.";
    descriptionKey: string = "Visual_Axes_Desc";
    slices: Array<FormattingSettingsSlice> = [this.rowsOrder, this.colsOrder, this.maxRows, this.maxCols, this.others, this.clusterRows, this.clusterCols];
}

/**
 * Plantilla de estilo: un punto de partida que solo rellena lo que el autor no ha tocado
 */
class StyleCardSettings extends FormattingSettingsCard {
    template = new formattingSettings.ItemDropdown({
        name: "template", displayName: "Template", displayNameKey: "Visual_Template",
        // 1.3: el tema del informe (clave "classic", el aspecto de siempre) y los seis estilos de la colección TCViz,
        // todos gratis como las plantillas de la 1.2. Las plantillas antiguas (clean, tiles, contrast, compact) se
        // siguen leyendo en los informes guardados (TEMPLATES en visual.ts), pero ya no se ofrecen.
        items: [
            { value: "classic", displayName: "Report theme" },
            { value: "boardroom", displayName: "Boardroom" },
            { value: "ledger", displayName: "Ledger" },
            { value: "editorial", displayName: "Editorial" },
            { value: "signal", displayName: "Signal" },
            { value: "aurora", displayName: "Aurora" },
            { value: "terrace", displayName: "Terrace" }
        ],
        value: { value: "classic", displayName: "Report theme" }
    });
    name: string = "style";
    displayName: string = "Style template";
    displayNameKey: string = "Visual_Style";
    slices: Array<FormattingSettingsSlice> = [this.template];
}

/**
 * How to display cells with no data
 */
class EmptyCellsCardSettings extends FormattingSettingsCard {
    mode = new formattingSettings.ItemDropdown({
        name: "mode",
        displayName: "Display as",
        displayNameKey: "Visual_DisplayAs",
        items: [
            { value: "blank", displayName: "Blank" },
            { value: "dash", displayName: "Dash (-)" },
            { value: "zero", displayName: "Zero (0)" },
            { value: "gray", displayName: "Gray fill" }
        ],
        value: { value: "dash", displayName: "Dash (-)" }
    });

    name: string = "emptyCells";
    displayName: string = "Empty cells";
    displayNameKey: string = "Visual_EmptyCells";
    slices: Array<FormattingSettingsSlice> = [this.mode];
}

/**
 * Fonts and colors for axis labels, cell values and the controls bar
 */
class TextCardSettings extends FormattingSettingsCard {
    labelFontFamily = new formattingSettings.FontPicker({
        name: "labelFontFamily",
        displayName: "Axis label font",
        displayNameKey: "Visual_AxisFont",
        value: "Segoe UI"
    });

    labelFontSize = new formattingSettings.NumUpDown({
        name: "labelFontSize",
        displayName: "Axis label size",
        displayNameKey: "Visual_AxisSize",
        value: 11
    });

    labelColor = new formattingSettings.ColorPicker({
        name: "labelColor",
        displayName: "Axis label color",
        displayNameKey: "Visual_AxisColor",
        value: { value: "#252423" }
    });

    labelBackground = new formattingSettings.ColorPicker({
        name: "labelBackground",
        displayName: "Axis label background",
        displayNameKey: "Visual_AxisBg",
        value: { value: "#FAFAFA" }
    });

    valueFontFamily = new formattingSettings.FontPicker({
        name: "valueFontFamily",
        displayName: "Value font",
        displayNameKey: "Visual_ValueFont",
        value: "Segoe UI"
    });

    valueFontSize = new formattingSettings.NumUpDown({
        name: "valueFontSize",
        displayName: "Value size",
        displayNameKey: "Visual_ValueSize",
        value: 12
    });

    valueColor = new formattingSettings.ColorPicker({
        name: "valueColor",
        displayName: "Value color",
        displayNameKey: "Visual_ValueColor",
        value: { value: "#252423" }
    });

    controlsBackground = new formattingSettings.ColorPicker({
        name: "controlsBackground",
        displayName: "Controls bar background",
        displayNameKey: "Visual_ControlsBg",
        value: { value: "#FFFFFF" }
    });

    controlsFontFamily = new formattingSettings.FontPicker({
        name: "controlsFontFamily",
        displayName: "Controls label font",
        displayNameKey: "Visual_ControlsFont",
        value: "Segoe UI"
    });

    controlsFontSize = new formattingSettings.NumUpDown({
        name: "controlsFontSize",
        displayName: "Controls label size",
        displayNameKey: "Visual_ControlsSize",
        value: 12
    });

    controlsFontColor = new formattingSettings.ColorPicker({
        name: "controlsFontColor",
        displayName: "Controls label color",
        displayNameKey: "Visual_ControlsColor",
        value: { value: "#252423" }
    });

    name: string = "text";
    displayName: string = "Text";
    displayNameKey: string = "Visual_Text";
    slices: Array<FormattingSettingsSlice> = [
        this.labelFontFamily, this.labelFontSize, this.labelColor, this.labelBackground,
        this.valueFontFamily, this.valueFontSize, this.valueColor,
        this.controlsBackground, this.controlsFontFamily, this.controlsFontSize, this.controlsFontColor
    ];
}

/**
 * Row/column sizing and header orientation
 */
class LayoutCardSettings extends FormattingSettingsCard {
    rowHeight = new formattingSettings.NumUpDown({
        name: "rowHeight",
        displayName: "Row height (px)",
        displayNameKey: "Visual_RowHeight",
        value: 28
    });

    columnWidth = new formattingSettings.NumUpDown({
        name: "columnWidth",
        displayName: "Column width (px)",
        displayNameKey: "Visual_ColumnWidth",
        value: 90
    });

    columnHeaderOrientation = new formattingSettings.ItemDropdown({
        name: "columnHeaderOrientation",
        displayName: "Column header orientation",
        displayNameKey: "Visual_HeaderOrientation",
        items: [
            { value: "horizontal", displayName: "Horizontal" },
            { value: "vertical", displayName: "Vertical (90°)" },
            { value: "diagonal", displayName: "Diagonal (45°)" }
        ],
        value: { value: "horizontal", displayName: "Horizontal" }
    });

    name: string = "layout";
    displayName: string = "Layout";
    displayNameKey: string = "Visual_Layout";
    controlsPosition = new formattingSettings.ItemDropdown({
        name: "controlsPosition", displayName: "Controls", displayNameKey: "Visual_ControlsPosition",
        items: [
            { value: "left", displayName: "Left panel" },
            { value: "top", displayName: "Top bar" },
            { value: "hidden", displayName: "Hidden in reading view" }
        ],
        value: { value: "left", displayName: "Left panel" }
    });
    cellGap = new formattingSettings.NumUpDown({ name: "cellGap", displayName: "Space between cells (px)", displayNameKey: "Visual_CellGap", value: 0 });
    cellRadius = new formattingSettings.NumUpDown({ name: "cellRadius", displayName: "Cell corner radius (px)", displayNameKey: "Visual_CellRadius", value: 0 });

    slices: Array<FormattingSettingsSlice> = [this.controlsPosition, this.rowHeight, this.columnWidth, this.columnHeaderOrientation, this.cellGap, this.cellRadius];
}

/**
 * Ratios (1.3, gratis): un cociente de dos medidas aditivas, calculado en cada celda y en los totales como
 * suma del numerador ÷ suma del denominador. Es lo único exacto a cualquier nivel: re-agregar un margen % ya
 * calculado (sumarlo o promediarlo) da un número falso. Gratis porque corrige un dato, no añade una lectura.
 * Los desplegables guardan la POSICIÓN de la medida en el pozo (1 a 5); el nombre se pone al dibujar el panel.
 */
const RATIO_ITEMS = [0, 1, 2, 3, 4, 5].map(i => ({ value: String(i), displayName: i === 0 ? "(none)" : "Measure " + i }));
class RatiosCardSettings extends FormattingSettingsCard {
    ratio1Num = new formattingSettings.ItemDropdown({ name: "ratio1Num", displayName: "Ratio 1: numerator", displayNameKey: "Visual_Ratio1Num", items: RATIO_ITEMS, value: RATIO_ITEMS[0] });
    ratio1Den = new formattingSettings.ItemDropdown({ name: "ratio1Den", displayName: "Ratio 1: denominator", displayNameKey: "Visual_Ratio1Den", items: RATIO_ITEMS, value: RATIO_ITEMS[0] });
    ratio1Name = new formattingSettings.TextInput({ name: "ratio1Name", displayName: "Ratio 1: name", displayNameKey: "Visual_Ratio1Name", value: "", placeholder: "" });
    ratio1Format = new formattingSettings.TextInput({ name: "ratio1Format", displayName: "Ratio 1: format", displayNameKey: "Visual_Ratio1Format", value: "0.0%", placeholder: "0.0%" });
    ratio2Num = new formattingSettings.ItemDropdown({ name: "ratio2Num", displayName: "Ratio 2: numerator", displayNameKey: "Visual_Ratio2Num", items: RATIO_ITEMS, value: RATIO_ITEMS[0] });
    ratio2Den = new formattingSettings.ItemDropdown({ name: "ratio2Den", displayName: "Ratio 2: denominator", displayNameKey: "Visual_Ratio2Den", items: RATIO_ITEMS, value: RATIO_ITEMS[0] });
    ratio2Name = new formattingSettings.TextInput({ name: "ratio2Name", displayName: "Ratio 2: name", displayNameKey: "Visual_Ratio2Name", value: "", placeholder: "" });
    ratio2Format = new formattingSettings.TextInput({ name: "ratio2Format", displayName: "Ratio 2: format", displayNameKey: "Visual_Ratio2Format", value: "0.0%", placeholder: "0.0%" });

    name: string = "ratios";
    displayName: string = "Ratios";
    displayNameKey: string = "Visual_Ratios";
    description: string = "A margin %, a price per unit or a conversion rate cannot be added up. Build it here from two additive measures: each cell divides their sums, so cells and totals are exact.";
    descriptionKey: string = "Visual_Ratios_Desc";
    slices: Array<FormattingSettingsSlice> = [this.ratio1Num, this.ratio1Den, this.ratio1Name, this.ratio1Format,
        this.ratio2Num, this.ratio2Den, this.ratio2Name, this.ratio2Format];
}

/**
 * Leyenda de la escala de color (1.3, gratis): el degradado del heatmap con el valor mínimo y el máximo.
 * Apagada por defecto para que los informes guardados no cambien de tamaño.
 */
const LEGEND_POS = [{ value: "bottom", displayName: "Bottom" }, { value: "top", displayName: "Top" }];
class LegendCardSettings extends FormattingSettingsCard {
    show = new formattingSettings.ToggleSwitch({ name: "show", displayName: "Show legend", displayNameKey: "Visual_LegendShow", value: false });
    position = new formattingSettings.ItemDropdown({ name: "position", displayName: "Position", displayNameKey: "Visual_LegendPosition", items: LEGEND_POS, value: LEGEND_POS[0] });
    fontSize = new formattingSettings.NumUpDown({ name: "fontSize", displayName: "Text size", displayNameKey: "Visual_LegendFontSize", value: 11 });
    color = new formattingSettings.ColorPicker({ name: "color", displayName: "Text color", displayNameKey: "Visual_LegendColor", value: { value: "#605E5C" } });

    name: string = "legend";
    displayName: string = "Legend";
    displayNameKey: string = "Visual_Legend";
    slices: Array<FormattingSettingsSlice> = [this.show, this.position, this.fontSize, this.color];
}

/**
 * Accesibilidad (1.3): la misma tarjeta que el resto de la cartera. Gratis.
 */
const HC_ITEMS = [{ value: "auto", displayName: "Automatic (Windows setting)" }, { value: "on", displayName: "On" }];
class AccessibilityCardSettings extends FormattingSettingsCard {
    highContrast = new formattingSettings.ItemDropdown({ name: "highContrast", displayName: "High contrast", displayNameKey: "Prop_accessibility_highContrast", items: HC_ITEMS, value: HC_ITEMS[0] });
    focusColor = new formattingSettings.ColorPicker({ name: "focusColor", displayName: "Focus color", displayNameKey: "Prop_accessibility_focusColor", value: { value: "#1F4E80" } });
    focusWidth = new formattingSettings.NumUpDown({ name: "focusWidth", displayName: "Focus width", displayNameKey: "Prop_accessibility_focusWidth", value: 2 });
    minTextSize = new formattingSettings.NumUpDown({ name: "minTextSize", displayName: "Minimum text size", displayNameKey: "Prop_accessibility_minTextSize", value: 6 });

    name: string = "accessibility";
    displayName: string = "Accessibility";
    displayNameKey: string = "Obj_accessibility";
    slices: Array<FormattingSettingsSlice> = [this.highContrast, this.focusColor, this.focusWidth, this.minTextSize];
}

/**
 * Visual settings model
 */
export class VisualFormattingSettingsModel extends FormattingSettingsModel {
    styleCard = new StyleCardSettings();
    valuesCard = new ValuesCardSettings();
    ratiosCard = new RatiosCardSettings();
    heatmapCard = new HeatmapCardSettings();
    rulesCard = new RulesCardSettings();
    axesCard = new AxesCardSettings();
    emptyCellsCard = new EmptyCellsCardSettings();
    textCard = new TextCardSettings();
    layoutCard = new LayoutCardSettings();
    legendCard = new LegendCardSettings();
    accessibilityCard = new AccessibilityCardSettings();

    cards = [
        this.styleCard,
        this.valuesCard,
        this.ratiosCard,
        this.heatmapCard,
        this.rulesCard,
        this.axesCard,
        this.emptyCellsCard,
        this.textCard,
        this.layoutCard,
        this.legendCard,
        this.accessibilityCard
    ];
}
