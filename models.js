// =========================================================================
// MODEL DATABASE - add or edit models here. Loaded before app.js.
// Mercedes-Benz models: INITIAL_MODELS    smart models: INITIAL_SMART_MODELS
// =========================================================================

const INITIAL_MODELS = [

  { code: "117", years: "2013–2019", name: "CLA-Class (C117 / X117)", category: "passenger", series: "CLA", bodies: ["Saloon", "Estate"], aliases: ["C117", "X117", "CLA", "Shooting Brake"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "118", years: "2019–Present", name: "CLA-Class (C118 / X118)", category: "passenger", series: "CLA", bodies: ["Saloon", "Estate"], aliases: ["C118", "X118", "CLA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },

  { code: "124", years: "1984–1997", name: "E-Class / Mid-Size (W124)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate", "Coupe", "Convertible"], aliases: ["W124", "S124", "C124", "A124", "300E", "500E"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "129", years: "1989–2001", name: "SL-Class Roadster (R129)", category: "amg", series: "SL", bodies: ["Convertible"], aliases: ["R129", "SL320", "SL500"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "140", years: "1991–1998", name: "S-Class Saloon (W140)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], aliases: ["W140", "V140", "C140", "S500", "S600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "156", years: "2013–2019", name: "GLA-Class (X156)", category: "suv", series: "GLA / GLB", bodies: ["SUV"], aliases: ["X156", "GLA", "GLA45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "163", years: "1997–2005", name: "M-Class / ML (W163)", category: "suv", series: "M-Class / GLE / GLS", bodies: ["SUV"], aliases: ["W163", "ML", "M-Class"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "164", years: "2005–2012", name: "M-Class / GL (W164 / X164)", category: "suv", series: "M-Class / GLE / GLS", bodies: ["SUV"], aliases: ["W164", "X164", "ML", "GL"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "166", years: "2011–2019", name: "M-Class / GLE / GLS (W166)", category: "suv", series: "M-Class / GLE / GLS", bodies: ["SUV"], aliases: ["W166", "X166", "GLE", "GLS"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "167", years: "2018–Present", name: "GLE / GLS (V167 / X167)", category: "suv", series: "M-Class / GLE / GLS", bodies: ["SUV"], aliases: ["V167", "X167", "C167", "GLE Coupe"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "168", years: "1997–2004", name: "A-Class (W168)", category: "passenger", series: "A-Class", bodies: ["Hatchback"], aliases: ["W168", "V168", "A140", "A160"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "110 Nm" }] },

  { code: "169", years: "2004–2012", name: "A-Class (W169)", category: "passenger", series: "A-Class", bodies: ["Hatchback"], aliases: ["W169", "C169", "A150", "A180"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "130 Nm" }] },

  { code: "171", years: "2004–2011", name: "SLK-Class Roadster (R171)", category: "amg", series: "SLK / SLC", bodies: ["Convertible"], aliases: ["R171", "SLK", "SLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "172", years: "2011–2020", name: "SLK / SLC Roadster (R172)", category: "amg", series: "SLK / SLC", bodies: ["Convertible"], aliases: ["R172", "SLC", "SLC43"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "174", years: "2025–Present", name: "CLA-Class Electric (C174 / X174)", category: "eq", series: "CLA", bodies: ["Saloon", "Estate"], fuel: "ev", aliases: ["C174", "X174", "CLA", "EQ"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Aluminum Hub Cover to Alloy Wheel", alloy: "27 Nm", steel: "" }] },

  { code: "176", years: "2012–2018", name: "A-Class (W176)", category: "passenger", series: "A-Class", bodies: ["Hatchback"], aliases: ["W176", "A200", "A45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "177", years: "2018–Present", name: "A-Class / AMG A35 / A45 (W177 / V177)", category: "passenger", series: "A-Class", bodies: ["Hatchback", "Saloon"], aliases: ["W177", "A35", "A45"], variants: [{ condition: "Alloy / Steel Wheel", alloy: "75 then 150 Nm", steel: "150 Nm" }, { condition: "Hub Cover / Trim Cap", alloy: "27 Nm", steel: "" }] },

  { code: "178", years: "2025–Present", name: "CLA-Class Hybrid (C178 / X178)", category: "passenger", series: "CLA", bodies: ["Saloon", "Estate"], fuel: "hybrid", aliases: ["C178", "X178", "CLA", "Hybrid"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },

  { code: "190", years: "2014–2023", name: "Mercedes-AMG GT (C190)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Coupe", "Convertible"], aliases: ["C190", "R190", "AMG GT", "GTR"], variants: [{ condition: "Wheel bolt (Size 19)", alloy: "180 Nm", steel: "" }, { condition: "Hub cover to light-alloy wheel", alloy: "27 Nm", steel: "" }] },

  { code: "192", years: "2023–Present", name: "Mercedes-AMG GT Coupe (C192)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Coupe"], aliases: ["C192", "GT55", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },

  { code: "197", years: "2010–2014", name: "SLS AMG Gullwing (C197)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Coupe", "Convertible"], showVariants: true, aliases: ["C197", "R197", "SLS", "Gullwing"], variants: [{ condition: "Wheel bolt \u2013 Size 17", alloy: "130 Nm", steel: "" }, { condition: "Wheel bolt \u2013 Size 19", alloy: "180 Nm", steel: "" }] },

  { code: "199", years: "2003–2010", name: "SLR McLaren (C199)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Coupe", "Convertible"], aliases: ["C199", "SLR", "722"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "202", years: "1993–2000", name: "C-Class (W202)", category: "passenger", series: "C-Class", bodies: ["Saloon", "Estate"], aliases: ["W202", "S202", "C36", "C43"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "203", years: "2000–2007", name: "C-Class (W203)", category: "passenger", series: "C-Class", bodies: ["Saloon", "Estate", "Coupe"], aliases: ["W203", "S203", "CL203", "C32", "C55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "204", years: "2007–2014", name: "C-Class (W204)", category: "passenger", series: "C-Class", bodies: ["Saloon", "Estate"], showVariants: true, aliases: ["W204", "C63", "Black Series"], variants: [{ condition: "Except code P98", alloy: "130 Nm", steel: "" }, { condition: "With code P98", alloy: "180 Nm", steel: "" }] },

  { code: "204.9", years: "2008–2015", name: "GLK-Class (X204)", category: "suv", series: "GLC / GLK", bodies: ["SUV"], aliases: ["X204", "GLK", "GLK350"], variants: [{ condition: "GLK-Class", alloy: "140 Nm", steel: "" }] },

  { code: "205", years: "2014–2021", name: "C-Class (W205)", category: "passenger", series: "C-Class", bodies: ["Saloon", "Estate", "Coupe", "Convertible"], aliases: ["W205", "C43", "C63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },

  { code: "206", years: "2021–Present", name: "C-Class (W206)", category: "passenger", series: "C-Class", bodies: ["Saloon", "Estate"], aliases: ["W206", "S206", "C43"], showVariants: true, variants: [{ condition: "Engines 254 / 654 without ME10 (hybrid)", alloy: "65 then 130 Nm", steel: "" }, { condition: "Engines 254 / 654 / 139 with ME10 (hybrid)", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "207", years: "2009–2017", name: "E-Class Coupe / Cabrio (C207)", category: "passenger", series: "E-Class", bodies: ["Coupe", "Convertible"], aliases: ["C207", "A207"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "208", years: "1997–2003", name: "CLK-Class (C208)", category: "passenger", series: "CL / CLK / CLE", bodies: ["Coupe", "Convertible"], aliases: ["W208", "C208", "CLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },

  { code: "209", years: "2002–2010", name: "CLK-Class (C209)", category: "passenger", series: "CL / CLK / CLE", bodies: ["Coupe", "Convertible"], showVariants: true, aliases: ["C209", "A209", "CLK DTM"], variants: [{ condition: "Except code P98", alloy: "110 Nm", steel: "" }, { condition: "With code P98", alloy: "130 Nm", steel: "" }] },

  { code: "210", years: "1995–2002", name: "E-Class (W210)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate"], showVariants: true, aliases: ["W210", "S210", "E55"], variants: [{ condition: "Code 979 (A)", alloy: "150 Nm", steel: "" }, { condition: "Standard / Code 979 (B/C)", alloy: "110 Nm", steel: "" }] },

  { code: "211", years: "2002–2009", name: "E-Class (W211)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate"], aliases: ["W211", "E55", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "212", years: "2009–2016", name: "E-Class (W212)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate"], aliases: ["W212", "S212", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "213", years: "2016–2023", name: "E-Class (W213)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate"], aliases: ["W213", "S213", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 130 Nm" }] },

  { code: "214", years: "2023–Present", name: "E-Class (W214)", category: "passenger", series: "E-Class", bodies: ["Saloon", "Estate"], aliases: ["W214", "All-Terrain"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "215", years: "1999–2006", name: "CL-Class Coupe (C215)", category: "passenger", series: "CL / CLK / CLE", bodies: ["Coupe"], aliases: ["C215", "CL55", "CL600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "216", years: "2006–2013", name: "CL-Class Coupe (C216)", category: "passenger", series: "CL / CLK / CLE", bodies: ["Coupe"], aliases: ["C216", "CL63", "CL65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "217", years: "2014–2020", name: "S-Class Coupe / Cabrio (C217)", category: "passenger", series: "S-Class / Maybach", bodies: ["Coupe", "Convertible"], aliases: ["C217", "A217", "S63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "218", years: "2011–2018", name: "CLS-Class (C218)", category: "passenger", series: "CLS", bodies: ["Saloon", "Estate"], aliases: ["C218", "X218", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "219", years: "2004–2010", name: "CLS-Class (C219)", category: "passenger", series: "CLS", bodies: ["Saloon"], aliases: ["C219", "CLS55", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "220", years: "1998–2005", name: "S-Class (W220)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], aliases: ["W220", "V220", "S55"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "221", years: "2005–2013", name: "S-Class (W221)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], aliases: ["W221", "S63", "S65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "222", years: "2013–2020", name: "S-Class / Maybach (W222)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], showVariants: true, aliases: ["W222", "V222", "Guard", "B7"], variants: [{ condition: "Standard (not armoured)", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (B7)", alloy: "75 then 180 Nm", steel: "" }] },

  { code: "223", years: "2020–Present", name: "S-Class / Maybach (W223)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], showVariants: true, aliases: ["W223", "Z223", "Guard", "Z07"], variants: [{ condition: "Standard (not armoured)", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (Z07)", alloy: "75 then 180 Nm", steel: "" }] },

  { code: "230", years: "2001–2011", name: "SL-Class Roadster (R230)", category: "amg", series: "SL", bodies: ["Convertible"], aliases: ["R230", "SL55", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "231", years: "2012–2020", name: "SL-Class Roadster (R231)", category: "amg", series: "SL", bodies: ["Convertible"], aliases: ["R231", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "232", years: "2022–Present", name: "Mercedes-AMG SL (R232)", category: "amg", series: "SL", bodies: ["Convertible"], aliases: ["R232", "SL43", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },

  { code: "236", years: "2023–Present", name: "CLE-Class Coupe / Cabrio (C236)", category: "passenger", series: "CL / CLK / CLE", bodies: ["Coupe", "Convertible"], showVariants: true, aliases: ["C236", "A236", "CLE"], variants: [{ condition: "W/O ME10 + MO14", alloy: "65 then 130 Nm", steel: "" }, { condition: "With MO16 + 254", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "238", years: "2017–2023", name: "E-Class Coupe / Cabrio (C238)", category: "passenger", series: "E-Class", bodies: ["Coupe", "Convertible"], aliases: ["C238", "A238", "E53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "240", years: "2002–2012", name: "Maybach 57 / 62 (W240)", category: "passenger", series: "S-Class / Maybach", bodies: ["Saloon"], aliases: ["W240", "V240", "Maybach"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "242", years: "2014–2017", name: "B-Class Electric Drive (W242)", category: "eq", series: "B-Class", bodies: ["Hatchback"], fuel: "ev", aliases: ["W242", "B250e"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "243", years: "2021–Present", name: "EQA Electric SUV (H243)", category: "eq", series: "EQ Electric", bodies: ["SUV"], fuel: "ev", aliases: ["H243", "EQA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "244", years: "2026–Present", name: "GLB-Class / GLA (244)", category: "suv", series: "GLA / GLB", bodies: ["SUV"], fuel: "ev", aliases: ["244", "X244", "H244", "GLB", "GLA", "Electric"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub cover to light-alloy wheel", alloy: "27 Nm", steel: "" }] },

  { code: "245", years: "2005–2011", name: "B-Class (W245)", category: "passenger", series: "B-Class", bodies: ["Hatchback"], aliases: ["W245"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "246", years: "2011–2018", name: "B-Class (W246)", category: "passenger", series: "B-Class", bodies: ["Hatchback"], aliases: ["W246"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },

  { code: "247", years: "2019–Present", name: "GLA / GLB-Class (H247 / X247)", category: "suv", series: "GLA / GLB", bodies: ["SUV"], aliases: ["H247", "X247", "GLA", "GLB"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },

  { code: "248", years: "2026–Present", name: "GLB-Class / GLA (248)", category: "suv", series: "GLA / GLB", bodies: ["SUV"], fuel: "ev-option", aliases: ["248", "X248", "H248", "GLB", "GLA"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },

  { code: "251", years: "2005–2017", name: "R-Class Grand Sports Tourer (W251)", category: "passenger", series: "R-Class", bodies: ["Van / MPV"], aliases: ["W251", "V251", "R350", "R63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "253", years: "2015–2022", name: "GLC-Class / Coupe (X253)", category: "suv", series: "GLC / GLK", bodies: ["SUV"], aliases: ["X253", "C253", "GLC", "GLC63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "254", years: "2022–Present", name: "GLC-Class / Coupe (X254)", category: "suv", series: "GLC / GLK", bodies: ["SUV"], aliases: ["X254", "C254", "GLC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "257", years: "2018–2023", name: "CLS-Class (C257)", category: "passenger", series: "CLS", bodies: ["Saloon"], aliases: ["C257", "CLS53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "290", years: "2018–Present", name: "AMG GT 4-Door Coupe (X290)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Saloon"], aliases: ["X290", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "292", years: "2015–2019", name: "GLE Coupe (C292)", category: "suv", series: "M-Class / GLE / GLS", bodies: ["SUV"], aliases: ["C292", "GLE63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "293", years: "2019–2023", name: "EQC Electric SUV (N293)", category: "eq", series: "EQ Electric", bodies: ["SUV"], fuel: "ev", aliases: ["N293", "EQC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "294", years: "2022–Present", name: "EQE SUV (X294)", category: "eq", series: "EQ Electric", bodies: ["SUV"], fuel: "ev", aliases: ["X294", "EQE SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "295", years: "2022–Present", name: "EQE Saloon (V295)", category: "eq", series: "EQ Electric", bodies: ["Saloon"], fuel: "ev", aliases: ["V295", "EQE Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "296", years: "2022–Present", name: "EQS SUV (X296)", category: "eq", series: "EQ Electric", bodies: ["SUV"], fuel: "ev", aliases: ["X296", "EQS SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "297", years: "2021–Present", name: "EQS Saloon (V297)", category: "eq", series: "EQ Electric", bodies: ["Saloon"], fuel: "ev", aliases: ["V297", "EQS Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },

  { code: "447", years: "2014–Present", name: "V-Class (W447)", category: "passenger", series: "V-Class / Viano", bodies: ["Van / MPV"], aliases: ["W447", "V-Class", "V220d", "V250d", "V300d"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "200 Nm" }] },

  { code: "448", years: "2024–Present", name: "V-Class / EQV Facelift (W448)", category: "passenger", series: "V-Class / Viano", bodies: ["Van / MPV"], fuel: "ev-option", aliases: ["W448", "V-Class", "EQV"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "200 Nm" }] },

  { code: "460", years: "1979–1992", name: "G-Class Classic (W460)", category: "suv", series: "G-Class", bodies: ["SUV"], showVariants: true, aliases: ["W460", "G-Wagen"], variants: [{ condition: "Wheel bolts", alloy: "130 Nm", steel: "180 Nm" }, { condition: "Wheel nuts", alloy: "150 Nm", steel: "180 Nm" }] },


  { code: "463", years: "1989–Present", name: "G-Class / G63 AMG (W463)", category: "suv", series: "G-Class", bodies: ["SUV"], showVariants: true, aliases: ["W463", "G63", "G500"], variants: [{ condition: "Gen 1 (1989–2018)", photo: "gen1", alloy: "130 Nm", steel: "180 Nm" }, { condition: "Gen 2 (2019–Present)", photo: "gen2", alloy: "150 Nm", steel: "180 Nm" }] },

  { code: "465", years: "2024–Present", name: "G-Class Electric / Hybrid (W465)", category: "suv", series: "G-Class", bodies: ["SUV"], fuel: "ev", aliases: ["W465", "G580", "EQG", "Electric G"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },

  { code: "638", years: "1996–2003", name: "Viano / V-Class Passenger (W638)", category: "passenger", series: "V-Class / Viano", bodies: ["Van / MPV"], aliases: ["W638", "Viano", "V-Class"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "140 Nm" }] },
  { code: "639", years: "2003–2014", name: "Viano / Vito Passenger (W639)", category: "passenger", series: "V-Class / Viano", bodies: ["Van / MPV"], showVariants: true, aliases: ["W639", "Viano", "Vito", "Viano 639", "639.601", "639.603", "639.605", "639.701", "639.703", "639.705", "639.711", "639.713", "639.811", "639.813", "639.815"], variants: [{ condition: "Wheel bolt \u2013 up to chassis no. 458173", alloy: "150 Nm", steel: "180 Nm" }, { condition: "Wheel bolt \u2013 as of chassis no. 458174", alloy: "180 Nm", steel: "200 Nm" }] },

  { code: "447.EQV", years: "2020–Present", name: "EQV Electric MPV (W447)", category: "eq", series: "EQ Electric", bodies: ["Van / MPV"], fuel: "ev", aliases: ["EQV", "W447 EQV", "EQV 300"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },

  { code: "520", years: "2026–Present", name: "C-Class Electric (520)", category: "eq", series: "C-Class", bodies: ["Saloon"], fuel: "ev", aliases: ["520", "C-Class", "C-Class Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },

  { code: "540", years: "2026–Present", name: "GLC-Class Electric (540)", category: "eq", series: "GLC / GLK", bodies: ["SUV"], fuel: "ev", aliases: ["540", "GLC", "GLC-Class", "GLC Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub Cover to Light-Alloy Wheel", alloy: "27 Nm", steel: "" }] },

  { code: "590", years: "2026–Present", name: "Mercedes-AMG GT Electric (590)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Saloon"], fuel: "ev", aliases: ["590", "AMG GT", "GT 590", "AMG GT Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] },

  { code: "591", years: "2026–Present", name: "Mercedes-AMG EA Electric (591)", category: "amg", series: "AMG GT / SLS / SLR", bodies: ["Saloon"], fuel: "ev", aliases: ["591", "AMG-EA", "AMG EA", "AMG EA Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] }

];



const INITIAL_SMART_MODELS = [

  { code: "450.3/4", years: "1998–2007", name: "fortwo / city-coupé / Cabrio", category: "micro", series: "fortwo / forfour", bodies: ["Coupe", "Convertible"], aliases: ["450", "450.3", "450.4", "fortwo", "city-coupe", "cabrio", "crossblade"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },

  { code: "451.3/4", years: "2007–2015", name: "fortwo / Cabrio / ED", category: "micro", series: "fortwo / forfour", bodies: ["Coupe", "Convertible"], fuel: "ev-option", aliases: ["451", "451.3", "451.4", "fortwo", "cabrio", "electric drive", "ed"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },

  { code: "452.3/4", years: "2003–2006", name: "Roadster / Roadster Coupé", category: "sport", series: "Roadster", bodies: ["Convertible", "Coupe"], aliases: ["452", "452.3", "452.4", "roadster", "coupe", "brabus"], variants: [{ condition: "Wheel Bolt", alloy: "120 Nm", steel: "" }] },

  { code: "453", years: "2014–2024", name: "fortwo / Cabrio / forfour / EQ", category: "micro", series: "fortwo / forfour", bodies: ["Coupe", "Convertible", "Hatchback"], fuel: "ev-option", aliases: ["453", "fortwo", "forfour", "cabrio", "eq"], variants: [{ condition: "Wheel Bolt", alloy: "105 Nm", steel: "105 Nm" }] },

  { code: "454.0", years: "2004–2006", name: "forfour 1st Gen", category: "micro", series: "fortwo / forfour", bodies: ["Hatchback"], aliases: ["454", "454.0", "W454", "forfour", "brabus"], variants: [{ condition: "Wheel Nut", alloy: "120 Nm", steel: "120 Nm" }] },

  { code: "HX11", years: "2022–Present", name: "#1", category: "hashtag", series: "#1 / #3 / #5 Electric", bodies: ["SUV"], fuel: "ev", aliases: ["#1", "HX11", "hash 1", "number 1", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },

  { code: "HC11", years: "2023–Present", name: "#3", category: "hashtag", series: "#1 / #3 / #5 Electric", bodies: ["SUV"], fuel: "ev", aliases: ["#3", "HC11", "hash 3", "number 3", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },

  { code: "HY11", years: "2024–Present", name: "#5", category: "hashtag", series: "#1 / #3 / #5 Electric", bodies: ["SUV"], fuel: "ev", aliases: ["#5", "HY11", "hash 5", "number 5", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] }

];

// =========================================================================
// SERIES ORDER - the order the large series pills appear on the page.
// Every model has a  series: "..."  field; any series not listed here is
// added to the end automatically.
// =========================================================================
const SERIES_ORDER_MB = [
  "A-Class",
  "B-Class",
  "C-Class",
  "CLA",
  "CL / CLK / CLE",
  "CLS",
  "E-Class",
  "S-Class / Maybach",
  "GLA / GLB",
  "GLC / GLK",
  "M-Class / GLE / GLS",
  "G-Class",
  "SL",
  "SLK / SLC",
  "AMG GT / SLS / SLR",
  "V-Class / Viano",
  "R-Class",
  "EQ Electric"
];

const SERIES_ORDER_SMART = [
  "fortwo / forfour",
  "Roadster",
  "#1 / #3 / #5 Electric"
];

// =========================================================================
// BODY TYPE ORDER - the big first-level pills. Every model has a
// bodies: ["Saloon", "Estate", ...] field; a model can appear under several.
// =========================================================================
// Models listed here stay in the data but are hidden from the site (e.g. not yet released).
// To show one again, delete its code from this list.
const HIDDEN_CODES = ["244"];
const BODY_ORDER = ["Hatchback", "Saloon", "Estate", "Coupe", "Convertible", "SUV", "Van / MPV"];

// =========================================================================
// FUEL BADGE - optional per-model field:  fuel: "ev" | "hybrid" | "ev-option"
//   ev         = fully electric           -> green "EV" badge
//   hybrid     = plug-in / mild hybrid    -> "Hybrid" badge
//   ev-option  = chassis also covers an electric version -> "EV version" badge
// Leave the field out for ordinary petrol / diesel models.
// =========================================================================

// =========================================================================
// SHOW ALL GROUPS - the letter groups used by the "Show all" pill
// (like XENTRY: A / B, C, E, S ...). Each group lists the series inside it.
// A series not listed here appears under "Other". smart uses one group per series.
// =========================================================================
const SERIES_GROUPS = [
  { name: "A / B", series: ["A-Class", "B-Class"] },
  { name: "C", series: ["C-Class"] },
  { name: "CL / CLA / CLS", series: ["CLA", "CL / CLK / CLE", "CLS"] },
  { name: "E", series: ["E-Class"] },
  { name: "S / Maybach", series: ["S-Class / Maybach"] },
  { name: "SUV", series: ["GLA / GLB", "GLC / GLK", "M-Class / GLE / GLS", "G-Class"] },
  { name: "Sports", series: ["SL", "SLK / SLC", "AMG GT / SLS / SLR"] },
  { name: "Van / MPV", series: ["V-Class / Viano", "R-Class"] },
  { name: "EQ Electric", series: ["EQ Electric"] }
];

// =========================================================================
// showVariants: true  -> the spec sheet lists EVERY condition of that model
// (e.g. different engines) under a "When: ..." heading, and its card says
// "Varies - see conditions". Without it only the first variant is shown.
// =========================================================================
