// =========================================================================
// IMAGE FOLDERS & ASSET PATHS (CASE-SENSITIVE ON GITHUB PAGES)
// =========================================================================
const ASSET_FOLDERS = {
  wheels: "Images/wheels",
  logos: "Images/logos"
};

const IMAGE_ASSETS = {
  logos: {
    mb: `${ASSET_FOLDERS.logos}/mb-star.jpg`,
    smart: `${ASSET_FOLDERS.logos}/smart-logo.jpg`
  },
  wheels: {
    mbAlloy: `${ASSET_FOLDERS.wheels}/alloy-wheel.jpg`,
    mbSteel: `${ASSET_FOLDERS.wheels}/steel-wheel.jpg`,
    smartAlloy: `${ASSET_FOLDERS.wheels}/smart-alloy-wheel.jpg`,
    smartSteel: `${ASSET_FOLDERS.wheels}/smart-steel-wheel.jpg`
  }
};

// =========================================================================
// BRAND EMBLEMS & WHEEL ARTWORK CONFIGURATION
// =========================================================================
const MB_HEADER_EMBLEM = `
  <img src="${IMAGE_ASSETS.logos.mb}" alt="Mercedes-Benz Star" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
  <svg style="display:none" viewBox="0 0 64 64" class="w-8 h-8 text-slate-100 drop-shadow" fill="none" stroke="currentColor" stroke-width="2.6">
    <circle cx="32" cy="32" r="27" />
    <path d="M32 7 L32 32 L53.6 44.5 M32 32 L10.4 44.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

const SMART_HEADER_EMBLEM = `
  <img src="${IMAGE_ASSETS.logos.smart}" alt="smart Logo" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
  <span style="display:none" class="font-mono text-xs font-extrabold text-petronas tracking-tight">smart</span>
`;

function getWheelAssets() {
  if (activeBrand === "smart") {
    return {
      alloySrc: IMAGE_ASSETS.wheels.smartAlloy,
      steelSrc: IMAGE_ASSETS.wheels.smartSteel,
      alloyAlt: "smart Alloy Wheel",
      steelAlt: "smart Steel Wheel"
    };
  }
  return {
    alloySrc: IMAGE_ASSETS.wheels.mbAlloy,
    steelSrc: IMAGE_ASSETS.wheels.mbSteel,
    alloyAlt: "Mercedes-Benz Alloy Wheel",
    steelAlt: "Mercedes-Benz Steel Wheel"
  };
}

function renderSpotlightWheelArtwork(hasSteel) {
  const w = getWheelAssets();

  if (hasSteel) {
    return `
      <div class="flex items-center justify-center gap-3 py-2 px-1 min-h-[155px]">
        <img
          src="${w.steelSrc}"
          alt="${w.steelAlt}"
          class="w-32 h-32 sm:w-36 sm:h-36 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
        <img
          src="${w.alloySrc}"
          alt="${w.alloyAlt}"
          class="w-32 h-32 sm:w-36 sm:h-36 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
      </div>
    `;
  }

  return `
    <div class="flex items-center justify-center py-2 px-1 min-h-[155px]">
      <img
        src="${w.alloySrc}"
        alt="${w.alloyAlt}"
        class="w-36 h-36 sm:w-40 sm:h-40 object-contain rounded-full border border-slate-500/50"
        onerror="this.style.display='none'"
      />
    </div>
  `;
}

function renderCardWheelBadge(model, wheelAssets) {
  const hasSteel = Array.isArray(model.variants) && model.variants.some(v => v.steel && v.steel.trim() !== "");
  if (hasSteel) {
    return `
      <div class="flex items-center gap-1.5 shrink-0">
        <img
          src="${wheelAssets.steelSrc}"
          alt="${wheelAssets.steelAlt}"
          class="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
        <img
          src="${wheelAssets.alloySrc}"
          alt="${wheelAssets.alloyAlt}"
          class="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
      </div>
    `;
  }

  return `
    <img
      src="${wheelAssets.alloySrc}"
      alt="${wheelAssets.alloyAlt}"
      class="w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-full shrink-0 border border-slate-500/50"
      onerror="this.style.display='none'"
    />
  `;
}

// =========================================================================
// ANIMATED INLINE SVG SEASONAL ORNAMENTS & EDGE PILE-UPS
// =========================================================================
const FROSTED_HOLLY_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="holly-rock">
      <path d="M32 34 C24 26, 14 27, 8 22 C11 30, 8 36, 4 40 C12 42, 16 48, 18 54 C24 47, 29 42, 32 34 Z" fill="#15803d" stroke="#052e16" stroke-width="1.5"/>
      <path d="M31 35 L11 38" stroke="#bae6fd" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
      <path d="M32 34 C38 24, 48 22, 54 15 C53 23, 57 29, 62 32 C54 36, 52 43, 51 50 C44 44, 37 40, 32 34 Z" fill="#16a34a" stroke="#052e16" stroke-width="1.5"/>
      <path d="M33 34 L52 30" stroke="#e0f2fe" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
      <path d="M32 33 C26 24, 27 14, 23 6 C30 10, 36 9, 41 5 C40 13, 43 20, 46 24 C40 27, 35 30, 32 33 Z" fill="#166534" stroke="#052e16" stroke-width="1.5"/>
      <path d="M12 24 C17 26, 22 27, 27 30 C22 30, 17 29, 13 27 Z" fill="#f8fafc" opacity="0.9"/>
      <path d="M51 17 C46 21, 41 24, 37 28 C42 27, 47 24, 52 20 Z" fill="#f8fafc" opacity="0.9"/>
      <circle cx="29" cy="35" r="4.8" fill="#dc2626" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="36.5" cy="36" r="4.6" fill="#ef4444" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="32.5" cy="29.5" r="4.6" fill="#b91c1c" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="27.5" cy="33.5" r="1.5" fill="#ffffff" class="berry-sparkle"/>
      <circle cx="35" cy="34.5" r="1.5" fill="#ffffff" class="berry-sparkle"/>
      <circle cx="31" cy="28" r="1.5" fill="#ffffff" class="berry-sparkle"/>
    </g>
  </svg>
`;

const OAK_LEAF_ACORN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="leaf-breeze">
      <path d="M24 54 C22 46, 14 44, 10 38 C15 35, 16 30, 11 25 C17 22, 19 16, 16 10 C22 10, 26 7, 29 5 C32 8, 35 12, 33 18 C38 20, 40 26, 35 31 C40 34, 40 40, 34 44 C30 47, 27 50, 24 54 Z" fill="#d97706" stroke="#451a03" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M25 53 L26 11" stroke="#78350f" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M25.5 38 L16 32 M25.5 38 L34 35 M25.5 26 L17 20 M25.5 26 L32 22" stroke="#78350f" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
      <path d="M40 34 C40 27, 56 27, 56 34 Z" fill="#78350f" stroke="#451a03" stroke-width="1.4"/>
      <path d="M48 28 C48 24, 51 22, 53 22" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M41 34 C41 44, 45 52, 48 54 C51 52, 55 44, 55 34 Z" fill="#f59e0b" stroke="#451a03" stroke-width="1.4"/>
    </g>
  </svg>
`;

const SUMMER_SUN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <defs>
      <radialGradient id="summerSunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#facc15" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="summerSunCore" x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="55%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="29" fill="url(#summerSunGlow)" class="sun-core-pulse"/>
    <g class="sun-rays-spin" stroke="#fde047" stroke-width="2.6" stroke-linecap="round">
      <line x1="32" y1="5" x2="32" y2="12"/>
      <line x1="32" y1="52" x2="32" y2="59"/>
      <line x1="5" y1="32" x2="12" y2="32"/>
      <line x1="52" y1="32" x2="59" y2="32"/>
      <line x1="12.9" y1="12.9" x2="17.8" y2="17.8"/>
      <line x1="46.2" y1="46.2" x2="51.1" y2="51.1"/>
      <line x1="51.1" y1="12.9" x2="46.2" y2="17.8"/>
      <line x1="17.8" y1="46.2" x2="12.9" y2="51.1"/>
    </g>
    <circle cx="32" cy="32" r="14" fill="url(#summerSunCore)" stroke="#b45309" stroke-width="1.5" class="sun-core-pulse"/>
  </svg>
`;

const HALLOWEEN_PUMPKIN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="pumpkin-rock">
      <path d="M32 14 C33 9, 37 7, 40 8" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="32" cy="36" rx="22" ry="18" fill="#ea580c" stroke="#431407" stroke-width="2"/>
      <ellipse cx="32" cy="36" rx="13" ry="18" fill="#f97316" stroke="#7c2d12" stroke-width="1.5"/>
      <g class="lantern-flicker">
        <polygon points="22,31 27,26 29,32" fill="#fef08a"/>
        <polygon points="42,31 37,26 35,32" fill="#fef08a"/>
        <path d="M21 41 L25 45 L29 42 L32 45 L35 42 L39 45 L43 41" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
  </svg>
`;

const SPRING_BLOSSOM_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="blossom-drift">
      <circle cx="32" cy="18" r="9" fill="#f9a8d4"/>
      <circle cx="45" cy="28" r="9" fill="#f472b6"/>
      <circle cx="40" cy="44" r="9" fill="#f9a8d4"/>
      <circle cx="24" cy="44" r="9" fill="#f472b6"/>
      <circle cx="19" cy="28" r="9" fill="#f9a8d4"/>
      <circle cx="32" cy="32" r="7" fill="#fde047"/>
    </g>
  </svg>
`;

const BONFIRE_PYRE_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <defs>
      <radialGradient id="bonfireAuraGrad" cx="50%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#fb923c" stop-opacity="0.45"/>
        <stop offset="65%" stop-color="#ea580c" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="outerFlameGrad" x1="32" y1="6" x2="32" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="45%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#dc2626"/>
      </linearGradient>
      <linearGradient id="innerFlameGrad" x1="32" y1="16" x2="32" y2="43" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="60%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>

    <circle cx="32" cy="36" r="28" fill="url(#bonfireAuraGrad)" class="bonfire-ember-glow"/>

    <g class="bonfire-flame-outer">
      <path d="M32 5 C37 14, 47 20, 46 32 C45.5 38, 41 42, 32 42 C23 42, 18.5 38, 18 32 C17 22, 23 17, 25 11 C28 15, 29 17, 30 19 C30 13, 31 8, 32 5 Z" fill="url(#outerFlameGrad)" stroke="#7c2d12" stroke-width="1.2" stroke-linejoin="round"/>
    </g>

    <g class="bonfire-flame-inner">
      <path d="M32 16 C35.5 23, 40 27, 39.5 35 C39 39, 36 42, 32 42 C28 42, 25 39, 24.5 35 C24 29, 28 25, 32 16 Z" fill="url(#innerFlameGrad)"/>
    </g>

    <ellipse cx="32" cy="44" rx="15" ry="3.5" fill="#ea580c" opacity="0.7" class="bonfire-ember-glow"/>

    <g stroke="#29150a" stroke-width="1.4" stroke-linejoin="round">
      <path d="M12 45 L49 54 L47 59 L10 50 Z" fill="#5c2d16"/>
      <path d="M52 45 L15 54 L17 59 L54 50 Z" fill="#78350f"/>
      <path d="M17 42 L45 48 L43.5 52.5 L15.5 46.5 Z" fill="#451a03"/>
      <path d="M47 42 L19 48 L20.5 52.5 L48.5 46.5 Z" fill="#6b3416"/>
    </g>

    <g stroke="#fb923c" stroke-width="1.3" stroke-linecap="round" class="bonfire-ember-glow">
      <line x1="21" y1="48" x2="28" y2="49.5"/>
      <line x1="36" y1="49.5" x2="43" y2="48"/>
      <line x1="25" y1="53" x2="39" y2="53"/>
    </g>
  </svg>
`;

const SEASON_ORNAMENTS = {
  christmas: FROSTED_HOLLY_SVG,
  halloween: HALLOWEEN_PUMPKIN_SVG,
  bonfire: BONFIRE_PYRE_SVG,
  spring: SPRING_BLOSSOM_SVG,
  summer: SUMMER_SUN_SVG,
  autumn: OAK_LEAF_ACORN_SVG
};

const SEASON_DRIFT_PALETTES = {
  christmas: {
    backTop: "#dbeafe", backTopOp: "0.82", backBot: "#93c5fd", backBotOp: "0.65",
    frontTop: "#ffffff", frontTopOp: "0.98", frontMid: "#e0f2fe", frontMidOp: "0.95",
    frontBot: "#bae6fd", frontBotOp: "0.92", rimStroke: "#ffffff", rimOp: "0.95"
  },
  spring: {
    backTop: "#6ee7b7", backTopOp: "0.65", backBot: "#047857", backBotOp: "0.75",
    frontTop: "#fbcfe8", frontTopOp: "0.94", frontMid: "#34d399", frontMidOp: "0.90",
    frontBot: "#065f46", frontBotOp: "0.94", rimStroke: "#fce7f3", rimOp: "0.90"
  },
  summer: {
    backTop: "#fde047", backTopOp: "0.72", backBot: "#d97706", backBotOp: "0.78",
    frontTop: "#fef08a", frontTopOp: "0.95", frontMid: "#facc15", frontMidOp: "0.92",
    frontBot: "#b45309", frontBotOp: "0.94", rimStroke: "#fef9c3", rimOp: "0.94"
  },
  autumn: {
    backTop: "#fbbf24", backTopOp: "0.72", backBot: "#92400e", backBotOp: "0.82",
    frontTop: "#f59e0b", frontTopOp: "0.95", frontMid: "#d97706", frontMidOp: "0.92",
    frontBot: "#78350f", frontBotOp: "0.96", rimStroke: "#fcd34d", rimOp: "0.88"
  },
  halloween: {
    backTop: "#c084fc", backTopOp: "0.62", backBot: "#581c87", backBotOp: "0.78",
    frontTop: "#fb923c", frontTopOp: "0.92", frontMid: "#ea580c", frontMidOp: "0.90",
    frontBot: "#431407", frontBotOp: "0.95", rimStroke: "#fed7aa", rimOp: "0.85"
  },
  bonfire: {
    backTop: "#fb923c", backTopOp: "0.74", backBot: "#9a3412", backBotOp: "0.85",
    frontTop: "#facc15", frontTopOp: "0.95", frontMid: "#f97316", frontMidOp: "0.92",
    frontBot: "#7c2d12", frontBotOp: "0.96", rimStroke: "#fef08a", rimOp: "0.94"
  }
};

function renderSeasonalBottomPile(theme, variant = "card") {
  const pal = SEASON_DRIFT_PALETTES[theme];
  if (!pal) return "";
  const uid = `${theme}_${variant}_${Math.random().toString(36).slice(2, 7)}`;

  return `
    <svg viewBox="0 0 600 44" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="driftGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.frontTop}" stop-opacity="${pal.frontTopOp}"/>
          <stop offset="50%" stop-color="${pal.frontMid}" stop-opacity="${pal.frontMidOp}"/>
          <stop offset="100%" stop-color="${pal.frontBot}" stop-opacity="${pal.frontBotOp}"/>
        </linearGradient>
        <linearGradient id="driftBack_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.backTop}" stop-opacity="${pal.backTopOp}"/>
          <stop offset="100%" stop-color="${pal.backBot}" stop-opacity="${pal.backBotOp}"/>
        </linearGradient>
      </defs>
      <path d="M0,44 L0,16 Q38,2 82,16 Q132,32 185,15 Q240,0 298,17 Q358,34 415,15 Q472,-2 530,14 Q568,25 600,8 L600,44 Z" fill="url(#driftBack_${uid})"/>
      <path d="M0,44 L0,9 Q28,1 62,15 Q102,31 148,20 Q196,9 246,22 Q298,35 352,20 Q406,6 460,21 Q512,35 556,14 Q580,2 600,5 L600,44 Z" fill="url(#driftGrad_${uid})"/>
      <path d="M0,9 Q28,1 62,15 Q102,31 148,20 Q196,9 246,22 Q298,35 352,20 Q406,6 460,21 Q512,35 556,14 Q580,2 600,5" fill="none" stroke="${pal.rimStroke}" stroke-width="2" stroke-linecap="round" opacity="${pal.rimOp}"/>
    </svg>
  `;
}

function renderSeasonalTopRim(theme) {
  const pal = SEASON_DRIFT_PALETTES[theme];
  if (!pal) return "";
  return `
    <svg viewBox="0 0 600 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0,0 L600,0 L600,7 Q560,14 510,6 Q455,-1 395,7 Q335,14 275,6 Q215,-1 155,7 Q95,14 45,6 Q20,2 0,8 Z" fill="${pal.frontTop}" opacity="0.88"/>
    </svg>
  `;
}

const INITIAL_MODELS = [
  { code: "117", years: "2013–2019", name: "CLA-Class (C117 / X117)", category: "passenger", aliases: ["C117", "X117", "CLA", "Shooting Brake"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "118", years: "2019–Present", name: "CLA-Class (C118 / X118)", category: "passenger", aliases: ["C118", "X118", "CLA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "124", years: "1984–1997", name: "E-Class / Mid-Size (W124)", category: "passenger", aliases: ["W124", "S124", "C124", "A124", "300E", "500E"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "129", years: "1989–2001", name: "SL-Class Roadster (R129)", category: "amg", aliases: ["R129", "SL320", "SL500"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "140", years: "1991–1998", name: "S-Class Saloon (W140)", category: "passenger", aliases: ["W140", "V140", "C140", "S500", "S600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "156", years: "2013–2019", name: "GLA-Class (X156)", category: "suv", aliases: ["X156", "GLA", "GLA45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "163", years: "1997–2005", name: "M-Class / ML (W163)", category: "suv", aliases: ["W163", "ML", "M-Class"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "164", years: "2005–2012", name: "M-Class / GL (W164 / X164)", category: "suv", aliases: ["W164", "X164", "ML", "GL"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "166", years: "2011–2019", name: "M-Class / GLE / GLS (W166)", category: "suv", aliases: ["W166", "X166", "GLE", "GLS"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "167", years: "2018–Present", name: "GLE / GLS (V167 / X167)", category: "suv", aliases: ["V167", "X167", "C167", "GLE Coupe"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "168", years: "1997–2004", name: "A-Class (W168)", category: "passenger", aliases: ["W168", "V168", "A140", "A160"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "169", years: "2004–2012", name: "A-Class (W169)", category: "passenger", aliases: ["W169", "C169", "A150", "A180"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "130 Nm" }] },
  { code: "171", years: "2004–2011", name: "SLK-Class Roadster (R171)", category: "amg", aliases: ["R171", "SLK", "SLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "172", years: "2011–2020", name: "SLK / SLC Roadster (R172)", category: "amg", aliases: ["R172", "SLC", "SLC43"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "174", years: "2025–Present", name: "CLA-Class Electric (C174 / X174)", category: "eq", aliases: ["C174", "X174", "CLA", "EQ"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Aluminum Hub Cover to Alloy Wheel", alloy: "27 Nm", steel: "" }] },
  { code: "176", years: "2012–2018", name: "A-Class (W176)", category: "passenger", aliases: ["W176", "A200", "A45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "177", years: "2018–Present", name: "A-Class / AMG A35 / A45 (W177 / V177)", category: "passenger", aliases: ["W177", "A35", "A45"], variants: [{ condition: "Alloy / Steel Wheel", alloy: "75 then 150 Nm", steel: "150 Nm" }, { condition: "Hub Cover / Trim Cap", alloy: "27 Nm", steel: "" }] },
  { code: "178", years: "2025–Present", name: "CLA-Class Hybrid (C178 / X178)", category: "passenger", aliases: ["C178", "X178", "CLA", "Hybrid"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "190", years: "2014–2023", name: "Mercedes-AMG GT (C190)", category: "amg", aliases: ["C190", "R190", "AMG GT", "GTR"], variants: [{ condition: "Standard Bolt", alloy: "110 Nm", steel: "" }, { condition: "19mm Wheel Bolt", alloy: "180 Nm", steel: "" }] },
  { code: "192", years: "2023–Present", name: "Mercedes-AMG GT Coupe (C192)", category: "amg", aliases: ["C192", "GT55", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },
  { code: "197", years: "2010–2014", name: "SLS AMG Gullwing (C197)", category: "amg", aliases: ["C197", "R197", "SLS", "Gullwing"], variants: [{ condition: "17mm Wheel Bolt", alloy: "130 Nm", steel: "" }, { condition: "19mm Wheel Bolt", alloy: "180 Nm", steel: "" }] },
  { code: "199", years: "2003–2010", name: "SLR McLaren (C199)", category: "amg", aliases: ["C199", "SLR", "722"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "202", years: "1993–2000", name: "C-Class (W202)", category: "passenger", aliases: ["W202", "S202", "C36", "C43"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "203", years: "2000–2007", name: "C-Class (W203)", category: "passenger", aliases: ["W203", "S203", "CL203", "C32", "C55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "204", years: "2007–2014", name: "C-Class (W204)", category: "passenger", aliases: ["W204", "C63", "Black Series"], variants: [{ condition: "Except code P98", alloy: "130 Nm", steel: "" }, { condition: "With code P98", alloy: "180 Nm", steel: "" }] },
  { code: "204.9", years: "2008–2015", name: "GLK-Class (X204)", category: "suv", aliases: ["X204", "GLK", "GLK350"], variants: [{ condition: "GLK-Class", alloy: "140 Nm", steel: "" }] },
  { code: "205", years: "2014–2021", name: "C-Class (W205)", category: "passenger", aliases: ["W205", "C43", "C63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "206", years: "2021–Present", name: "C-Class (W206)", category: "passenger", aliases: ["W206", "S206", "C43"], variants: [{ condition: "Engine 254 / 654", alloy: "65 then 130 Nm", steel: "" }, { condition: "Engine 139 / ME10", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "207", years: "2009–2017", name: "E-Class Coupe / Cabrio (C207)", category: "passenger", aliases: ["C207", "A207"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "208", years: "1997–2003", name: "CLK-Class (C208)", category: "passenger", aliases: ["W208", "C208", "CLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "209", years: "2002–2010", name: "CLK-Class (C209)", category: "passenger", aliases: ["C209", "A209", "CLK DTM"], variants: [{ condition: "Except code P98", alloy: "110 Nm", steel: "" }, { condition: "With code P98", alloy: "130 Nm", steel: "" }] },
  { code: "210", years: "1995–2002", name: "E-Class (W210)", category: "passenger", aliases: ["W210", "S210", "E55"], variants: [{ condition: "Code 979 (A)", alloy: "150 Nm", steel: "" }, { condition: "Standard / Code 979 (B/C)", alloy: "110 Nm", steel: "" }] },
  { code: "211", years: "2002–2009", name: "E-Class (W211)", category: "passenger", aliases: ["W211", "E55", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "212", years: "2009–2016", name: "E-Class (W212)", category: "passenger", aliases: ["W212", "S212", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "213", years: "2016–2023", name: "E-Class (W213)", category: "passenger", aliases: ["W213", "S213", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 130 Nm" }] },
  { code: "214", years: "2023–Present", name: "E-Class (W214)", category: "passenger", aliases: ["W214", "All-Terrain"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "215", years: "1999–2006", name: "CL-Class Coupe (C215)", category: "passenger", aliases: ["C215", "CL55", "CL600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "216", years: "2006–2013", name: "CL-Class Coupe (C216)", category: "passenger", aliases: ["C216", "CL63", "CL65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "217", years: "2014–2020", name: "S-Class Coupe / Cabrio (C217)", category: "passenger", aliases: ["C217", "A217", "S63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "218", years: "2011–2018", name: "CLS-Class (C218)", category: "passenger", aliases: ["C218", "X218", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "219", years: "2004–2010", name: "CLS-Class (C219)", category: "passenger", aliases: ["C219", "CLS55", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "220", years: "1998–2005", name: "S-Class (W220)", category: "passenger", aliases: ["W220", "V220", "S55"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "221", years: "2005–2013", name: "S-Class (W221)", category: "passenger", aliases: ["W221", "S63", "S65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "222", years: "2013–2020", name: "S-Class / Maybach (W222)", category: "passenger", aliases: ["W222", "V222", "Guard", "B7"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (B7)", alloy: "75 then 180 Nm", steel: "" }] },
  { code: "223", years: "2020–Present", name: "S-Class / Maybach (W223)", category: "passenger", aliases: ["W223", "Z223", "Guard", "Z07"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (Z07)", alloy: "75 then 180 Nm", steel: "" }] },
  { code: "230", years: "2001–2011", name: "SL-Class Roadster (R230)", category: "amg", aliases: ["R230", "SL55", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "231", years: "2012–2020", name: "SL-Class Roadster (R231)", category: "amg", aliases: ["R231", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "232", years: "2022–Present", name: "Mercedes-AMG SL (R232)", category: "amg", aliases: ["R232", "SL43", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },
  { code: "236", years: "2023–Present", name: "CLE-Class Coupe / Cabrio (C236)", category: "passenger", aliases: ["C236", "A236", "CLE"], variants: [{ condition: "W/O ME10 + MO14", alloy: "65 then 130 Nm", steel: "" }, { condition: "With MO16 + 254", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "238", years: "2017–2023", name: "E-Class Coupe / Cabrio (C238)", category: "passenger", aliases: ["C238", "A238", "E53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "240", years: "2002–2012", name: "Maybach 57 / 62 (W240)", category: "passenger", aliases: ["W240", "V240", "Maybach"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "242", years: "2014–2017", name: "B-Class Electric Drive (W242)", category: "eq", aliases: ["W242", "B250e"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "243", years: "2021–Present", name: "EQA Electric SUV (H243)", category: "eq", aliases: ["H243", "EQA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "244", years: "2026–Present", name: "GLB-Class / GLA (244)", category: "suv", aliases: ["244", "X244", "H244", "GLB", "GLA", "Electric"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub cover to light-alloy wheel", alloy: "27 Nm", steel: "" }] },
  { code: "245", years: "2005–2011", name: "B-Class (W245)", category: "passenger", aliases: ["W245"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "246", years: "2011–2018", name: "B-Class (W246)", category: "passenger", aliases: ["W246"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "247", years: "2019–Present", name: "GLA / GLB-Class (H247 / X247)", category: "suv", aliases: ["H247", "X247", "GLA", "GLB"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "248", years: "2026–Present", name: "GLB-Class / GLA (248)", category: "suv", aliases: ["248", "X248", "H248", "GLB", "GLA"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "251", years: "2005–2017", name: "R-Class Grand Sports Tourer (W251)", category: "passenger", aliases: ["W251", "V251", "R350", "R63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "253", years: "2015–2022", name: "GLC-Class / Coupe (X253)", category: "suv", aliases: ["X253", "C253", "GLC", "GLC63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "254", years: "2022–Present", name: "GLC-Class / Coupe (X254)", category: "suv", aliases: ["X254", "C254", "GLC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "257", years: "2018–2023", name: "CLS-Class (C257)", category: "passenger", aliases: ["C257", "CLS53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "290", years: "2018–Present", name: "AMG GT 4-Door Coupe (X290)", category: "amg", aliases: ["X290", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "292", years: "2015–2019", name: "GLE Coupe (C292)", category: "suv", aliases: ["C292", "GLE63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "293", years: "2019–2023", name: "EQC Electric SUV (N293)", category: "eq", aliases: ["N293", "EQC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "294", years: "2022–Present", name: "EQE SUV (X294)", category: "eq", aliases: ["X294", "EQE SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "295", years: "2022–Present", name: "EQE Saloon (V295)", category: "eq", aliases: ["V295", "EQE Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "296", years: "2022–Present", name: "EQS SUV (X296)", category: "eq", aliases: ["X296", "EQS SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "297", years: "2021–Present", name: "EQS Saloon (V297)", category: "eq", aliases: ["V297", "EQS Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "447", years: "2014–Present", name: "V-Class / EQV (W447)", category: "passenger", aliases: ["W447", "V-Class", "EQV", "V220d", "V250d", "V300d"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "200 Nm" }] },
  { code: "448", years: "2024–Present", name: "V-Class / EQV Facelift (W448)", category: "passenger", aliases: ["W448", "V-Class", "EQV"], variants: [{ condition: "Alloy Wheel", alloy: "140 Nm", steel: "140 Nm" }] },
  { code: "460", years: "1979–1992", name: "G-Class Classic (W460)", category: "suv", aliases: ["W460", "G-Wagen"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }] },
  { code: "461", years: "1992–2019", name: "G-Class Pur / Worker (W461)", category: "suv", aliases: ["W461", "G-Wagen", "Pur"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }] },
  { code: "463", years: "1990–Present", name: "G-Class / G63 AMG (W463)", category: "suv", aliases: ["W463", "G63", "G500"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }, { condition: "As of 2019", alloy: "150 Nm", steel: "150 Nm" }] },
  { code: "464", years: "2022–Present", name: "G-Class Professional (W464)", category: "suv", aliases: ["W464", "Professional"], variants: [{ condition: "Wheel Bolt", alloy: "130 Nm", steel: "" }, { condition: "Wheel Nut", alloy: "150 Nm", steel: "" }] },
  { code: "638", years: "1996–2003", name: "Viano / V-Class Passenger (W638)", category: "passenger", aliases: ["W638", "Viano", "V-Class"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "140 Nm" }] },
  { code: "447.EQV", years: "2020–Present", name: "EQV Electric MPV (W447)", category: "eq", aliases: ["EQV", "W447 EQV", "EQV 300"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "520", years: "2026–Present", name: "C-Class Electric (520)", category: "eq", aliases: ["520", "C-Class", "C-Class Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "540", years: "2026–Present", name: "GLC-Class Electric (540)", category: "eq", aliases: ["540", "GLC", "GLC-Class", "GLC Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub Cover to Light-Alloy Wheel", alloy: "27 Nm", steel: "" }] },
  { code: "590", years: "2026–Present", name: "Mercedes-AMG GT Electric (590)", category: "amg", aliases: ["590", "AMG GT", "GT 590", "AMG GT Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] },
  { code: "591", years: "2026–Present", name: "Mercedes-AMG EA Electric (591)", category: "amg", aliases: ["591", "AMG-EA", "AMG EA", "AMG EA Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] }
];

const INITIAL_SMART_MODELS = [
  { code: "450.3/4", years: "1998–2007", name: "fortwo / city-coupé / Cabrio", category: "micro", aliases: ["450", "450.3", "450.4", "fortwo", "city-coupe", "cabrio", "crossblade"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "451.3/4", years: "2007–2015", name: "fortwo / Cabrio / ED", category: "micro", aliases: ["451", "451.3", "451.4", "fortwo", "cabrio", "electric drive", "ed"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "452.3/4", years: "2003–2006", name: "Roadster / Roadster Coupé", category: "sport", aliases: ["452", "452.3", "452.4", "roadster", "coupe", "brabus"], variants: [{ condition: "Wheel Bolt", alloy: "120 Nm", steel: "" }] },
  { code: "453", years: "2014–2024", name: "fortwo / Cabrio / forfour / EQ", category: "micro", aliases: ["453", "fortwo", "forfour", "cabrio", "eq"], variants: [{ condition: "Wheel Bolt", alloy: "105 Nm", steel: "105 Nm" }] },
  { code: "454.0", years: "2004–2006", name: "forfour 1st Gen", category: "micro", aliases: ["454", "454.0", "W454", "forfour", "brabus"], variants: [{ condition: "Wheel Nut", alloy: "120 Nm", steel: "120 Nm" }] },
  { code: "HX11", years: "2022–Present", name: "#1", category: "hashtag", aliases: ["#1", "HX11", "hash 1", "number 1", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "HC11", years: "2023–Present", name: "#3", category: "hashtag", aliases: ["#3", "HC11", "hash 3", "number 3", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "HY11", years: "2024–Present", name: "#5", category: "hashtag", aliases: ["#5", "HY11", "hash 5", "number 5", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] }
];

const BRAND_CONFIG = {
  mb: {
    label: "Mercedes-Benz",
    titleHtml: `MERCEDES-BENZ <span class="text-petronas">WHEEL TORQUE</span>`,
    subtitle: "Passenger Vehicle Fastener Reference",
    badgeText: "WIS FASTENER REFERENCE • R.H VERIFIED",
    footerStamp: "WIS WHEEL TORQUE TABLE v6.4",
    storageKey: "mb_wheel_torque_dualwheel_v7",
    recentKey: "mb_wheel_torque_recent_v1",
    searchPlaceholder: "Type exact chassis code (e.g. 177, 205, 447, 638), model name, or year... (Press /)",
    quickChips: ["177", "205", "206", "213", "447", "463", "638"],
    categories: [
      { id: "all", label: "All Passenger Models" },
      { id: "passenger", label: "Saloon / Hatch / V-Class / EQV" },
      { id: "amg", label: "AMG / Roadster" },
      { id: "suv", label: "SUV / G-Class" },
      { id: "eq", label: "EQ Electric" }
    ]
  },
  smart: {
    label: "smart",
    titleHtml: `SMART <span class="text-petronas">WHEEL TORQUE</span>`,
    subtitle: "smart Passenger & Electric Reference (UK)",
    badgeText: "Just for you Dom 👍",
    footerStamp: "SMART WHEEL TORQUE TABLE v6.4",
    storageKey: "smart_wheel_torque_v4",
    recentKey: "smart_wheel_torque_recent_v1",
    searchPlaceholder: "Type smart model or chassis (e.g. HX11, HC11, HY11, #1, #3, #5, 450.3/4, 453)... (Press /)",
    quickChips: ["HX11", "HC11", "HY11", "450.3/4", "451.3/4", "452.3/4", "453", "454.0"],
    categories: [
      { id: "all", label: "All smart Models" },
      { id: "micro", label: "fortwo / forfour / EQ" },
      { id: "sport", label: "Roadster & Crossblade" },
      { id: "hashtag", label: "#1 / #3 / #5 Electric" }
    ]
  }
};

const BRAND_STORAGE_KEY = "vehicle_torque_active_brand_v1";
const UNIT_STORAGE_KEY = "mb_wheel_torque_unit_v1";
const SEASONAL_ENABLED_KEY = "mb_seasonal_enabled_v1";
const SEASONAL_CHOICE_KEY = "mb_seasonal_choice_v1";
const AUTO_SNAPSHOT_KEY = "wheel_torque_auto_snapshot_v5";

let activeBrand = "mb";
let modelsData = [];
let smartModelsData = [];
let activeCategory = "all";
let searchQuery = "";
let selectedSpotlightCode = null;
let lastRecordedSpotlightCode = null;
let torqueUnit = "nm";
let recentLookups = { mb: [], smart: [] };
let seasonalEnabled = false;
let seasonalChoice = "auto";

function getCurrentModels() {
  return activeBrand === "smart" ? smartModelsData : modelsData;
}

function buildCombinedBackupPayload() {
  return {
    backupType: "wheel_torque_combined_v1",
    savedAt: new Date().toISOString(),
    mercedesBenz: modelsData,
    smart: smartModelsData
  };
}

function writeAutoSnapshot() {
  try {
    localStorage.setItem(AUTO_SNAPSHOT_KEY, JSON.stringify(buildCombinedBackupPayload()));
  } catch (err) {
    console.error(err);
  }
}

// =========================================================================
// UK SEASONAL THEME, SVG ORNAMENTS & DETAILED VECTOR PARTICLE ENGINE
// =========================================================================
const SEASON_LABELS = {
  petronas: "PETRONAS F1",
  christmas: "Christmas",
  halloween: "Halloween",
  bonfire: "Bonfire Night",
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn"
};

function detectUKSeason(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();

  if (m === 12 || (m === 1 && d <= 2)) return "christmas";
  if (m === 10 && d >= 20) return "halloween";
  if (m === 11 && d <= 7) return "bonfire";
  if ((m === 3 && d >= 20) || m === 4 || m === 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "christmas";
}

function getResolvedTheme() {
  if (!seasonalEnabled) return "petronas";
  if (seasonalChoice === "auto") return detectUKSeason();
  return seasonalChoice;
}

function applyBrandUI() {
  const cfg = BRAND_CONFIG[activeBrand];
  document.title = `${cfg.label} Wheel Torque Specification Lookup`;
  document.getElementById("headerTitle").innerHTML = cfg.titleHtml;
  document.getElementById("headerSubtitle").textContent = cfg.subtitle;
  document.getElementById("verifiedBadge").innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-petronas"></span><span>${escapeHtml(cfg.badgeText)}</span>`;
  document.getElementById("footerStamp").textContent = cfg.footerStamp;
  document.getElementById("searchInput").placeholder = cfg.searchPlaceholder;
  document.getElementById("brandHeaderEmblem").innerHTML = activeBrand === "smart" ? SMART_HEADER_EMBLEM : MB_HEADER_EMBLEM;

  const mbBtn = document.getElementById("brandMbBtn");
  const smartBtn = document.getElementById("brandSmartBtn");
  const activeCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition bg-petronas text-obsidian shadow-sm";
  const idleCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition text-slate-300 hover:text-white";
  mbBtn.className = activeBrand === "mb" ? activeCls : idleCls;
  smartBtn.className = activeBrand === "smart" ? activeCls : idleCls;

  renderCategoryPills();
  populateQuickChips();
}

function switchBrand(brand) {
  if (brand !== "mb" && brand !== "smart") return;
  activeBrand = brand;
  localStorage.setItem(BRAND_STORAGE_KEY, brand);
  activeCategory = "all";
  searchQuery = "";
  selectedSpotlightCode = null;
  lastRecordedSpotlightCode = null;
  document.getElementById("searchInput").value = "";
  applyBrandUI();
  renderApp();
}

function renderCategoryPills() {
  const cfg = BRAND_CONFIG[activeBrand];
  const container = document.getElementById("categoryFilters");
  container.innerHTML = cfg.categories.map(cat => {
    const isActive = cat.id === activeCategory;
    const cls = isActive
      ? "cat-pill active px-3.5 py-1.5 rounded-full text-xs font-semibold border transition whitespace-nowrap bg-petronas/15 text-petronas border-petronas/70 shadow-sm"
      : "cat-pill px-3.5 py-1.5 rounded-full text-xs font-semibold border transition whitespace-nowrap bg-slate-900/75 text-slate-300 border-slate-600/50 hover:border-slate-400";
    return `<button data-cat="${escapeHtml(cat.id)}" class="${cls}">${escapeHtml(cat.label)}</button>`;
  }).join("");

  container.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategoryPills();
      selectedSpotlightCode = null;
      renderApp();
    });
  });
}

function applySeasonalTheme() {
  const resolved = getResolvedTheme();
  document.documentElement.setAttribute("data-theme", resolved);

  const toggleLabel = document.getElementById("seasonalToggleLabel");
  const statusDot = document.getElementById("seasonalStatusDot");
  const searchOrnament = document.getElementById("searchDeckOrnament");
  const headerEdgeStrip = document.getElementById("headerEdgeStrip");
  const searchDeckBottomPile = document.getElementById("searchDeckBottomPile");
  const searchDeckTopFrost = document.getElementById("searchDeckTopFrost");
  const footerCredit = document.getElementById("themeFooterCredit");

  const headerEl = document.querySelector("header");
  if (headerEl) {
    headerEl.classList.remove("bg-white/95", "text-slate-900", "border-slate-200");
    headerEl.classList.add("bg-slate-950/90", "border-steelBorder");
  }

  if (seasonalEnabled) {
    toggleLabel.textContent = SEASON_LABELS[resolved].toUpperCase();
    statusDot.className = "w-2 h-2 rounded-full bg-petronas animate-pulse";
    footerCredit.textContent = `SEASONAL EDITION • ${SEASON_LABELS[resolved].toUpperCase()}`;

    const ornamentHtml = SEASON_ORNAMENTS[resolved] || "";
    if (ornamentHtml) {
      searchOrnament.innerHTML = ornamentHtml;
      searchOrnament.classList.remove("hidden");
    } else {
      searchOrnament.classList.add("hidden");
    }

    headerEdgeStrip.innerHTML = renderSeasonalBottomPile(resolved, "header");
    headerEdgeStrip.className = `seasonal-edge-strip ${resolved === "christmas" ? "h-4" : "h-3"}`;

    searchDeckBottomPile.innerHTML = renderSeasonalBottomPile(resolved, "search");
    searchDeckBottomPile.className = `seasonal-edge-strip ${resolved === "christmas" ? "h-7" : "h-5"}`;

    const topFrostHtml = renderSeasonalTopRim(resolved);
    if (topFrostHtml) {
      searchDeckTopFrost.innerHTML = topFrostHtml;
      searchDeckTopFrost.classList.remove("hidden");
    } else {
      searchDeckTopFrost.classList.add("hidden");
    }
  } else {
    toggleLabel.textContent = "PETRONAS F1";
    statusDot.className = "w-2 h-2 rounded-full bg-petronas";
    footerCredit.textContent = "MERCEDES-AMG PETRONAS FORMULA ONE TEAM THEME";
    searchOrnament.classList.add("hidden");
    headerEdgeStrip.classList.add("hidden");
    searchDeckBottomPile.classList.add("hidden");
    searchDeckTopFrost.classList.add("hidden");
  }

  document.querySelectorAll(".season-opt").forEach(btn => {
    const opt = btn.dataset.season;
    const isCurrent = (!seasonalEnabled && opt === "off") || (seasonalEnabled && seasonalChoice === opt);
    btn.classList.toggle("text-petronas", isCurrent);
    btn.classList.toggle("bg-slate-800/70", isCurrent);
  });

  startParticleEffect(resolved);
  renderApp();
}

function drawSnowflake(ctx, r, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.1, r * 0.16);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.45);
    ctx.lineTo(-r * 0.28, -r * 0.68);
    ctx.moveTo(0, -r * 0.45);
    ctx.lineTo(r * 0.28, -r * 0.68);
    ctx.moveTo(0, -r * 0.72);
    ctx.lineTo(-r * 0.2, -r * 0.88);
    ctx.moveTo(0, -r * 0.72);
    ctx.lineTo(r * 0.2, -r * 0.88);
    ctx.stroke();
    ctx.restore();
  }
}

function drawOakLeaf(ctx, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, r * 1.15);
  ctx.bezierCurveTo(-r * 0.22, r * 0.75, -r * 0.75, r * 0.65, -r * 0.68, r * 0.28);
  ctx.bezierCurveTo(-r * 0.42, r * 0.18, -r * 0.42, r * 0.02, -r * 0.78, -r * 0.12);
  ctx.bezierCurveTo(-r * 0.82, -r * 0.52, -r * 0.35, -r * 0.55, -r * 0.35, -r * 0.78);
  ctx.bezierCurveTo(-r * 0.2, -r * 0.98, 0, -r * 1.15, 0, -r * 1.15);
  ctx.bezierCurveTo(0, -r * 1.15, r * 0.2, -r * 0.98, r * 0.35, -r * 0.78);
  ctx.bezierCurveTo(r * 0.35, -r * 0.55, r * 0.82, -r * 0.52, r * 0.78, -r * 0.12);
  ctx.bezierCurveTo(r * 0.42, r * 0.02, r * 0.42, r * 0.18, r * 0.68, r * 0.28);
  ctx.bezierCurveTo(r * 0.75, r * 0.65, r * 0.22, r * 0.75, 0, r * 1.15);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(54, 24, 5, 0.42)";
  ctx.lineWidth = Math.max(1, r * 0.1);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, r * 1.32);
  ctx.lineTo(0, -r * 0.85);
  ctx.moveTo(0, r * 0.35);
  ctx.lineTo(-r * 0.45, r * 0.32);
  ctx.moveTo(0, r * 0.35);
  ctx.lineTo(r * 0.45, r * 0.32);
  ctx.moveTo(0, -r * 0.15);
  ctx.lineTo(-r * 0.52, -r * 0.22);
  ctx.moveTo(0, -r * 0.15);
  ctx.lineTo(r * 0.52, -r * 0.22);
  ctx.moveTo(0, -r * 0.58);
  ctx.lineTo(-r * 0.25, -r * 0.68);
  ctx.moveTo(0, -r * 0.58);
  ctx.lineTo(r * 0.25, -r * 0.68);
  ctx.stroke();
}

function drawBlossom(ctx, r, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 / 5) * i);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.55, r * 0.32, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
}

function drawBat(ctx, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.3);
  ctx.quadraticCurveTo(r * 0.5, -r * 0.9, r * 1.3, -r * 0.2);
  ctx.quadraticCurveTo(r * 0.85, r * 0.1, r * 0.65, r * 0.35);
  ctx.quadraticCurveTo(r * 0.35, r * 0.1, 0, r * 0.45);
  ctx.quadraticCurveTo(-r * 0.35, r * 0.1, -r * 0.65, r * 0.35);
  ctx.quadraticCurveTo(-r * 0.85, r * 0.1, -r * 1.3, -r * 0.2);
  ctx.quadraticCurveTo(-r * 0.5, -r * 0.9, 0, -r * 0.3);
  ctx.closePath();
  ctx.fill();
}

let animFrameId = null;
let particles = [];

function startParticleEffect(theme) {
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  const canvas = document.getElementById("seasonalCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || theme === "petronas" || theme === "summer") {
    particles = [];
    return;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.onresize = resizeCanvas;

  const count = theme === "christmas" ? 42 : theme === "bonfire" ? 34 : 26;
  particles = Array.from({ length: count }, () => createParticle(canvas, theme, true));

  function loop() {
    if (document.hidden) {
      animFrameId = requestAnimationFrame(loop);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx + Math.sin(p.phase) * p.sway;
      p.y += p.vy;
      p.phase += p.spinSpeed;
      p.rot += p.rotSpeed;

      if (theme === "bonfire") {
        p.alpha -= 0.0024;
        if (p.y < -15 || p.alpha <= 0) particles[i] = createParticle(canvas, theme, false);
      } else {
        if (p.y > canvas.height + 24) particles[i] = createParticle(canvas, theme, false);
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (theme === "christmas") {
        drawSnowflake(ctx, p.r, p.color);
      } else if (theme === "autumn") {
        drawOakLeaf(ctx, p.r, p.color);
      } else if (theme === "spring") {
        drawBlossom(ctx, p.r, p.color);
      } else if (theme === "halloween") {
        drawBat(ctx, p.r, p.color);
      } else if (theme === "bonfire") {
        const grad = ctx.createLinearGradient(0, 0, 0, p.r * 4.5);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.r * 0.95;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.r * 4);
        ctx.stroke();
      }
      ctx.restore();
    }
    animFrameId = requestAnimationFrame(loop);
  }
  animFrameId = requestAnimationFrame(loop);
}

function createParticle(canvas, theme, randomY) {
  const w = canvas.width || window.innerWidth;
  const h = canvas.height || window.innerHeight;
  const edgeBias = Math.random() < 0.7
    ? (Math.random() < 0.5 ? Math.random() * w * 0.2 : w - Math.random() * w * 0.2)
    : Math.random() * w;

  if (theme === "christmas") {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -15,
      r: 5.5 + Math.random() * 5.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: 0.45 + Math.random() * 0.65,
      sway: 0.35,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.015,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: 0.38 + Math.random() * 0.38,
      color: Math.random() < 0.25 ? "#bae6fd" : "#ffffff"
    };
  }
  if (theme === "autumn") {
    const oakColors = ["#d97706", "#b45309", "#c2410c", "#ca8a04", "#92400e"];
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -20,
      r: 7.5 + Math.random() * 6,
      vx: 0.15 + Math.random() * 0.3,
      vy: 0.5 + Math.random() * 0.65,
      sway: 0.75,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.024,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.028,
      alpha: 0.48 + Math.random() * 0.3,
      color: oakColors[Math.floor(Math.random() * oakColors.length)]
    };
  }
  if (theme === "spring") {
    const springColors = ["#f9a8d4", "#fbcfe8", "#6ee7b7", "#fef08a"];
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -15,
      r: 6 + Math.random() * 4.5,
      vx: 0.2 + Math.random() * 0.3,
      vy: 0.4 + Math.random() * 0.5,
      sway: 0.55,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.02,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      alpha: 0.42 + Math.random() * 0.28,
      color: springColors[Math.floor(Math.random() * springColors.length)]
    };
  }
  if (theme === "halloween") {
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -15,
      r: 6.5 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: 0.35 + Math.random() * 0.45,
      sway: 0.6,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.03,
      rot: (Math.random() - 0.5) * 0.4,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      alpha: 0.35 + Math.random() * 0.25,
      color: Math.random() < 0.6 ? "#f97316" : "#a855f7"
    };
  }
  const emberColors = ["#fef08a", "#facc15", "#fb923c", "#f97316"];
  return {
    x: edgeBias,
    y: randomY ? Math.random() * h : h + 12,
    r: 2 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -(0.7 + Math.random() * 1.15),
    sway: 0.5,
    phase: Math.random() * Math.PI * 2,
    spinSpeed: 0.025,
    rot: (Math.random() - 0.5) * 0.28,
    rotSpeed: 0,
    alpha: 0.55 + Math.random() * 0.35,
    color: emberColors[Math.floor(Math.random() * emberColors.length)]
  };
}

// =========================================================================
// UNIT CONVERSION (Nm <-> lb-ft)
// =========================================================================
function nmToLbft(nmVal) {
  return Math.round(Number(nmVal) * 0.737562);
}

function formatTorqueText(torqueStr) {
  if (!torqueStr || !torqueStr.trim()) return "TBA";
  const clean = torqueStr.trim();
  if (torqueUnit === "nm") return clean;

  const twoStage = clean.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  if (twoStage) {
    return `${nmToLbft(twoStage[1])} then ${nmToLbft(twoStage[2])} lb-ft`;
  }
  const single = clean.match(/^(\d+)\s*Nm$/i);
  if (single) {
    return `${nmToLbft(single[1])} lb-ft`;
  }
  return clean;
}

function setTorqueUnit(unit) {
  torqueUnit = unit;
  localStorage.setItem(UNIT_STORAGE_KEY, unit);
  const nmBtn = document.getElementById("unitNmBtn");
  const lbBtn = document.getElementById("unitLbftBtn");
  const activeCls = "px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition bg-petronas text-obsidian shadow-sm";
  const idleCls = "px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition text-slate-300 hover:text-white";
  nmBtn.className = unit === "nm" ? activeCls : idleCls;
  lbBtn.className = unit === "lbft" ? activeCls : idleCls;
  renderApp();
}

// =========================================================================
// RECENT LOOKUPS MANAGEMENT
// =========================================================================
function loadPreferences() {
  const savedBrand = localStorage.getItem(BRAND_STORAGE_KEY);
  if (savedBrand === "smart" || savedBrand === "mb") activeBrand = savedBrand;

  const savedUnit = localStorage.getItem(UNIT_STORAGE_KEY);
  if (savedUnit === "lbft" || savedUnit === "nm") torqueUnit = savedUnit;

  try {
    const mbRecent = JSON.parse(localStorage.getItem(BRAND_CONFIG.mb.recentKey) || "[]");
    if (Array.isArray(mbRecent)) recentLookups.mb = mbRecent.slice(0, 8);
  } catch (e) { recentLookups.mb = []; }

  try {
    const smartRecent = JSON.parse(localStorage.getItem(BRAND_CONFIG.smart.recentKey) || "[]");
    if (Array.isArray(smartRecent)) recentLookups.smart = smartRecent.slice(0, 8);
  } catch (e) { recentLookups.smart = []; }

  seasonalEnabled = localStorage.getItem(SEASONAL_ENABLED_KEY) === "true";
  const savedSeason = localStorage.getItem(SEASONAL_CHOICE_KEY);
  if (savedSeason) seasonalChoice = savedSeason;
}

function recordRecentLookup(code) {
  if (!code || code === lastRecordedSpotlightCode) return;
  lastRecordedSpotlightCode = code;
  const list = recentLookups[activeBrand] || [];
  recentLookups[activeBrand] = [code, ...list.filter(c => c !== code)].slice(0, 8);
  localStorage.setItem(BRAND_CONFIG[activeBrand].recentKey, JSON.stringify(recentLookups[activeBrand]));
  renderRecentLookups();
}

function renderRecentLookups() {
  const row = document.getElementById("recentLookupsRow");
  const container = document.getElementById("recentChips");
  const currentList = getCurrentModels();
  const validCodes = (recentLookups[activeBrand] || []).filter(c => currentList.some(m => m.code === c));

  if (validCodes.length === 0) {
    row.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  row.classList.remove("hidden");
  container.innerHTML = validCodes.map(c => {
    const m = currentList.find(item => item.code === c);
    return `
      <button onclick="jumpToCode('${escapeHtml(c)}')" title="${m ? escapeHtml(m.name) : escapeHtml(c)}" class="px-2.5 py-1 rounded-lg bg-petronas/10 text-petronas hover:bg-petronas/20 border border-petronas/35 font-mono text-xs font-semibold transition">
        ${escapeHtml(c)}
      </button>
    `;
  }).join("");
}

// =========================================================================
// CORE DATABASE & RENDERING
// =========================================================================
function loadDatabase() {
  let snap = null;
  try {
    snap = JSON.parse(localStorage.getItem(AUTO_SNAPSHOT_KEY) || "null");
  } catch (err) { snap = null; }

  try {
    const savedMb = localStorage.getItem(BRAND_CONFIG.mb.storageKey);
    if (savedMb) {
      const parsedMb = JSON.parse(savedMb);
      if (Array.isArray(parsedMb) && parsedMb.length > 0) modelsData = parsedMb;
    }
  } catch (err) { console.error(err); }
  if (!modelsData.length && snap && Array.isArray(snap.mercedesBenz) && snap.mercedesBenz.length > 0) {
    modelsData = snap.mercedesBenz;
  }
  if (!modelsData.length) modelsData = JSON.parse(JSON.stringify(INITIAL_MODELS));

  try {
    const savedSmart = localStorage.getItem(BRAND_CONFIG.smart.storageKey);
    if (savedSmart) {
      const parsedSmart = JSON.parse(savedSmart);
      if (Array.isArray(parsedSmart) && parsedSmart.length > 0) smartModelsData = parsedSmart;
    }
  } catch (err) { console.error(err); }
  if (!smartModelsData.length && snap && Array.isArray(snap.smart) && snap.smart.length > 0) {
    smartModelsData = snap.smart;
  }
  if (!smartModelsData.length) smartModelsData = JSON.parse(JSON.stringify(INITIAL_SMART_MODELS));

  writeAutoSnapshot();
}

function saveDatabase() {
  try {
    localStorage.setItem(BRAND_CONFIG.mb.storageKey, JSON.stringify(modelsData));
    localStorage.setItem(BRAND_CONFIG.smart.storageKey, JSON.stringify(smartModelsData));
    writeAutoSnapshot();
  } catch (err) { console.error(err); }
}

function showToast(msg) {
  const t = document.getElementById("toastBanner");
  document.getElementById("toastMessage").textContent = msg;
  t.classList.remove("hidden");
  t.classList.add("flex");
  setTimeout(() => { t.classList.remove("flex"); t.classList.add("hidden"); }, 3000);
}

function formatTorqueBadge(torqueStr, type = "alloy", isHero = false) {
  if (!torqueStr || !torqueStr.trim()) {
    return `<span class="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700 text-slate-400 font-mono text-xs">TBA</span>`;
  }
  const clean = torqueStr.trim();
  const twoStageMatch = clean.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  const unitLabel = torqueUnit === "lbft" ? "lb-ft" : "Nm";

  if (twoStageMatch) {
    const s1 = torqueUnit === "lbft" ? nmToLbft(twoStageMatch[1]) : twoStageMatch[1];
    const s2 = torqueUnit === "lbft" ? nmToLbft(twoStageMatch[2]) : twoStageMatch[2];
    if (isHero) {
      return `
        <div class="inline-flex flex-wrap items-center gap-2 tabular-nums">
          <span class="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold">${s1} ${unitLabel}</span>
          <span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold">${s2} ${unitLabel}</span>
          <span class="text-xs font-mono text-slate-300">1st: ${s1} ${unitLabel} → Final: ${s2} ${unitLabel}</span>
        </div>
      `;
    }
    return `
      <span class="px-2 py-0.5 rounded bg-petronas/15 border border-petronas/40 text-petronas font-mono text-xs font-semibold tabular-nums">
        Alloy: ${s1} then ${s2} ${unitLabel}
      </span>
    `;
  }

  const displayVal = formatTorqueText(clean);
  if (isHero) {
    return `<span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold tabular-nums">${escapeHtml(displayVal)}</span>`;
  }
  const prefix = type === "steel" ? "Steel: " : "Alloy: ";
  return `<span class="px-2 py-0.5 rounded bg-petronas/15 border border-petronas/40 text-petronas font-mono text-xs font-semibold tabular-nums">${prefix}${escapeHtml(displayVal)}</span>`;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getFilteredModels() {
  const sourceList = getCurrentModels();
  const q = searchQuery.trim().toLowerCase();
  return sourceList.filter(m => {
    if (activeCategory !== "all" && m.category !== activeCategory) return false;
    if (!q) return true;
    if (/^#?\d+(\.\d+)?$/.test(q)) {
      const normalizedCode = m.code.toLowerCase();
      return normalizedCode === q || normalizedCode === q.replace(/^#/, "") || normalizedCode.startsWith(q);
    }
    const haystack = [m.code, `w${m.code}`, m.name, m.years || "", ...(m.aliases || [])].join(" ").toLowerCase();
    return q.split(/\s+/).every(term => haystack.includes(term));
  });
}

function printActiveSpec() {
  window.print();
}

function renderSpotlight(model) {
  const spotlightEl = document.getElementById("spotlightSection");
  if (!model) {
    spotlightEl.classList.add("hidden");
    spotlightEl.innerHTML = "";
    lastRecordedSpotlightCode = null;
    return;
  }

  recordRecentLookup(model.code);
  const hasAnySteel = model.variants.some(v => v.steel && v.steel.trim() !== "");
  const primaryVariant = model.variants[0] || { condition: "Wheel bolt", alloy: "", steel: "" };
  const hubCoverVariant = model.variants.find(v => /hub\s*cover|trim\s*cap/i.test(v.condition));
  const twoStageMatch = (primaryVariant.alloy || "").trim().match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  const unitLabel = torqueUnit === "lbft" ? "lb-ft" : "Nm";

  const stage1Html = twoStageMatch
    ? `<span class="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold tabular-nums">${torqueUnit === "lbft" ? nmToLbft(twoStageMatch[1]) : twoStageMatch[1]} ${unitLabel}</span>`
    : formatTorqueBadge(primaryVariant.alloy, "alloy", true);

  const stage2Val = twoStageMatch
    ? `${torqueUnit === "lbft" ? nmToLbft(twoStageMatch[2]) : twoStageMatch[2]} ${unitLabel}`
    : formatTorqueText(primaryVariant.steel || primaryVariant.alloy);

  const stage2Html = `<span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold tabular-nums">${escapeHtml(stage2Val)}</span>`;

  const hubCoverHtml = hubCoverVariant
    ? `<span class="font-mono text-xs text-slate-200">${escapeHtml(formatTorqueText(hubCoverVariant.alloy))}</span>`
    : `<span class="font-mono text-xs text-slate-400">Standard OEM cap / bolt spec</span>`;

  const resolvedTheme = getResolvedTheme();
  const ornamentHtml = seasonalEnabled && SEASON_ORNAMENTS[resolvedTheme] ? SEASON_ORNAMENTS[resolvedTheme] : "";
  const bottomPileHtml = seasonalEnabled ? renderSeasonalBottomPile(resolvedTheme, "spotlight") : "";
  const topFrostHtml = seasonalEnabled ? renderSeasonalTopRim(resolvedTheme) : "";
  const spotlightPileHeight = resolvedTheme === "christmas" ? "h-8" : "h-5";
  const spotlightBottomPad = seasonalEnabled ? (resolvedTheme === "christmas" ? "pb-11" : "pb-8") : "pb-5";
  const brandUpper = BRAND_CONFIG[activeBrand].label.toUpperCase();

  spotlightEl.classList.remove("hidden");
  spotlightEl.innerHTML = `
    <div id="spotlightCard" class="seasonal-surface carbon-spotlight border-2 border-slate-200/80 ring-1 ring-slate-100/35 rounded-2xl overflow-visible shadow-2xl transition-all duration-300">
      ${topFrostHtml ? `<div class="seasonal-top-frost h-3.5">${topFrostHtml}</div>` : ""}
      ${ornamentHtml ? `<div class="seasonal-ornament pointer-events-none absolute -top-4 -left-3 w-12 h-12 drop-shadow-lg z-20">${ornamentHtml}</div>` : ""}
      ${bottomPileHtml ? `<div class="seasonal-edge-strip ${spotlightPileHeight}">${bottomPileHtml}</div>` : ""}

      <div id="printHeaderStamp" class="hidden items-center justify-between px-5 py-2 border-b border-gray-400 text-xs font-mono">
        <span>${brandUpper} WHEEL TORQUE REFERENCE</span>
        <span>Printed: ${new Date().toLocaleDateString("en-GB")}</span>
      </div>

      <div class="px-5 py-2.5 bg-slate-900/75 border-b border-slate-700/70 rounded-t-2xl flex items-center justify-center">
        <span class="px-3 py-0.5 rounded-full bg-petronas/15 border border-petronas/45 text-petronas font-mono text-[11px] font-bold uppercase tracking-wider">
          ACTIVE SPEC SHEET — CURRENT MODEL: ${escapeHtml(model.code)} (${escapeHtml(model.name.split(" ")[0])})
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 sm:p-6 ${spotlightBottomPad} items-center">
        <div class="lg:col-span-4 flex items-center justify-center">
          ${renderSpotlightWheelArtwork(hasAnySteel)}
        </div>

        <div class="lg:col-span-8 space-y-3">
          <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Chassis ${escapeHtml(model.code)} — ${escapeHtml(model.name)} (${escapeHtml(model.years)})
          </h2>

          <div class="rounded-xl border border-slate-700/80 bg-slate-950/60 divide-y divide-slate-800/90 text-xs sm:text-sm">
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Stage 1 (Initial Torque)</span>
              <div class="col-span-7 sm:col-span-8">${stage1Html}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Stage 2 (Final Torque)</span>
              <div class="col-span-7 sm:col-span-8">${stage2Html}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Hub Cover / Trim Cap</span>
              <div class="col-span-7 sm:col-span-8">${hubCoverHtml}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Notes</span>
              <span class="col-span-7 sm:col-span-8 text-slate-200 text-xs">Tighten crosswise in star sequence. Clean threads only. Do not oil.</span>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1 no-print">
            <button onclick="printActiveSpec()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-600/80 text-xs font-semibold transition">
              <span>Print Spec Sheet</span>
            </button>
            <button onclick="closeSpotlight()" class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-red-500/15 text-slate-300 hover:text-red-300 border border-slate-700 hover:border-red-500/40 text-xs font-semibold transition">
              <span>Close Spec</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  const currentList = getCurrentModels();
  const filtered = getFilteredModels();
  const gridEl = document.getElementById("modelsGrid");
  const emptyEl = document.getElementById("emptyState");
  document.getElementById("resultCount").textContent = filtered.length;
  document.getElementById("clearSearchBtn").classList.toggle("hidden", !searchQuery);
  document.getElementById("shortcutHint").classList.toggle("hidden", Boolean(searchQuery));

  let spotlightModel = selectedSpotlightCode
    ? currentList.find(m => m.code === selectedSpotlightCode)
    : (filtered.length === 1 ? filtered[0] : null);
  renderSpotlight(spotlightModel);
  renderRecentLookups();

  if (filtered.length === 0) {
    gridEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    document.getElementById("emptyQueryText").textContent = searchQuery;
    return;
  }
  emptyEl.classList.add("hidden");

  const wheelAssets = getWheelAssets();
  const resolvedTheme = getResolvedTheme();
  const cardBottomPileHtml = seasonalEnabled ? renderSeasonalBottomPile(resolvedTheme, "card") : "";
  const cardTopFrostHtml = seasonalEnabled ? renderSeasonalTopRim(resolvedTheme) : "";
  const cardPileHeight = resolvedTheme === "christmas" ? "h-6" : "h-4";
  const cardBottomPad = seasonalEnabled ? (resolvedTheme === "christmas" ? "pb-8" : "pb-6") : "pb-4";

  gridEl.innerHTML = filtered.map(model => {
    const isSelected = spotlightModel?.code === model.code;
    const primary = model.variants[0] || { alloy: "", steel: "" };
    const alloyBadge = formatTorqueBadge(primary.alloy, "alloy", false);
    const steelBadge = primary.steel
      ? `<span class="px-2 py-0.5 rounded bg-slate-800/95 border border-slate-600/70 text-slate-200 font-mono text-xs font-semibold tabular-nums">Steel: ${escapeHtml(formatTorqueText(primary.steel))}</span>`
      : "";

    return `
      <article onclick="selectSpotlight('${escapeHtml(model.code)}')" class="seasonal-surface carbon-panel group cursor-pointer hover:border-petronas/75 border ${isSelected ? 'border-petronas ring-1 ring-petronas/40' : 'border-steelBorder'} rounded-2xl p-4 ${cardBottomPad} flex items-center justify-between gap-3 transition-all duration-200 shadow-lg">
        ${cardTopFrostHtml ? `<div class="seasonal-top-frost h-2.5">${cardTopFrostHtml}</div>` : ""}
        ${cardBottomPileHtml ? `<div class="seasonal-edge-strip ${cardPileHeight}">${cardBottomPileHtml}</div>` : ""}

        <div class="min-w-0 space-y-2">
          <div>
            <h3 class="font-extrabold text-white text-base group-hover:text-petronas transition truncate">Chassis ${escapeHtml(model.code)}</h3>
            <p class="text-xs text-slate-300 truncate">${escapeHtml(model.name)} (${escapeHtml(model.years)})</p>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${alloyBadge}
            ${steelBadge}
          </div>
        </div>

        ${renderCardWheelBadge(model, wheelAssets)}
      </article>
    `;
  }).join("");
}

function selectSpotlight(code) {
  selectedSpotlightCode = code;
  renderApp();
  document.getElementById("spotlightSection")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function closeSpotlight() { selectedSpotlightCode = null; renderApp(); }

function populateQuickChips() {
  const chips = BRAND_CONFIG[activeBrand].quickChips;
  document.getElementById("quickChips").innerHTML = chips.map(c => `
    <button onclick="jumpToCode('${escapeHtml(c)}')" class="px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-200 hover:text-petronas border border-slate-700/90 hover:border-petronas/50 font-mono text-xs transition inline-flex items-center gap-1.5">
      <span>${escapeHtml(c)}</span>
      <span class="text-[9px] px-1 rounded bg-slate-800 text-slate-400">WIS</span>
    </button>
  `).join("");
}

function jumpToCode(code) {
  document.getElementById("searchInput").value = code;
  searchQuery = code;
  activeCategory = "all";
  renderCategoryPills();
  selectedSpotlightCode = code;
  renderApp();
}

window.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  loadDatabase();
  applyBrandUI();
  applySeasonalTheme();
  setTorqueUnit(torqueUnit);

  document.getElementById("brandMbBtn").addEventListener("click", () => switchBrand("mb"));
  document.getElementById("brandSmartBtn").addEventListener("click", () => switchBrand("smart"));

  const focusSearch = () => {
    const sInput = document.getElementById("searchInput");
    sInput.focus();
    sInput.select();
  };
  document.getElementById("focusSearchBtn")?.addEventListener("click", focusSearch);

  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === "/" && activeTag !== "INPUT" && activeTag !== "TEXTAREA" && activeTag !== "SELECT") {
      e.preventDefault();
      focusSearch();
    } else if (e.key === "Escape") {
      document.getElementById("settingsDropdown").classList.add("hidden");
      document.getElementById("seasonalDropdown").classList.add("hidden");
    }
  });

  document.getElementById("unitNmBtn").addEventListener("click", () => setTorqueUnit("nm"));
  document.getElementById("unitLbftBtn").addEventListener("click", () => setTorqueUnit("lbft"));

  const seasonalDropdown = document.getElementById("seasonalDropdown");
  document.getElementById("seasonalToggleBtn").addEventListener("click", () => {
    seasonalEnabled = !seasonalEnabled;
    localStorage.setItem(SEASONAL_ENABLED_KEY, String(seasonalEnabled));
    applySeasonalTheme();
    showToast(seasonalEnabled ? `Theme: ${SEASON_LABELS[getResolvedTheme()]}` : "Theme: Petronas Carbon F1");
  });

  document.getElementById("seasonalPickerBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("settingsDropdown").classList.add("hidden");
    seasonalDropdown.classList.toggle("hidden");
  });

  document.querySelectorAll(".season-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.season;
      if (val === "off") {
        seasonalEnabled = false;
      } else {
        seasonalEnabled = true;
        seasonalChoice = val;
        localStorage.setItem(SEASONAL_CHOICE_KEY, seasonalChoice);
      }
      localStorage.setItem(SEASONAL_ENABLED_KEY, String(seasonalEnabled));
      applySeasonalTheme();
      seasonalDropdown.classList.add("hidden");
    });
  });

  document.getElementById("clearRecentBtn").addEventListener("click", () => {
    recentLookups[activeBrand] = [];
    lastRecordedSpotlightCode = null;
    localStorage.removeItem(BRAND_CONFIG[activeBrand].recentKey);
    renderRecentLookups();
  });

  const cogBtn = document.getElementById("settingsCogBtn");
  const dropdown = document.getElementById("settingsDropdown");
  cogBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    seasonalDropdown.classList.add("hidden");
    dropdown.classList.toggle("hidden");
  });
  window.addEventListener("click", () => {
    dropdown.classList.add("hidden");
    seasonalDropdown.classList.add("hidden");
  });

  document.getElementById("menuExportBtn").addEventListener("click", () => {
    const payload = buildCombinedBackupPayload();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const dl = document.createElement("a");
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", "wheel_torque_combined_backup.json");
    document.body.appendChild(dl);
    dl.click();
    dl.remove();
    showToast("Combined Mercedes-Benz & smart backup exported");
  });

  document.getElementById("importFileJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const imported = JSON.parse(evt.target.result);
        if (imported && typeof imported === "object" && !Array.isArray(imported)) {
          const mbList = Array.isArray(imported.mercedesBenz) ? imported.mercedesBenz : (Array.isArray(imported.mb) ? imported.mb : null);
          const smartList = Array.isArray(imported.smart) ? imported.smart : null;
          if (mbList && mbList.length > 0) modelsData = mbList;
          if (smartList && smartList.length > 0) smartModelsData = smartList;
          if ((mbList && mbList.length > 0) || (smartList && smartList.length > 0)) {
            saveDatabase();
            renderApp();
            showToast("Combined backup imported");
          } else {
            alert("Invalid combined JSON structure.");
          }
        } else if (Array.isArray(imported) && imported.length > 0) {
          if (activeBrand === "smart") {
            smartModelsData = imported;
          } else {
            modelsData = imported;
          }
          saveDatabase();
          renderApp();
          showToast(`${BRAND_CONFIG[activeBrand].label} list imported`);
        } else {
          alert("Invalid JSON format.");
        }
      } catch (err) {
        alert("Error parsing JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("menuResetBtn").addEventListener("click", () => {
    if (confirm(`Reset stored ${BRAND_CONFIG[activeBrand].label} database to defaults?`)) {
      localStorage.removeItem(BRAND_CONFIG[activeBrand].storageKey);
      if (activeBrand === "smart") {
        smartModelsData = JSON.parse(JSON.stringify(INITIAL_SMART_MODELS));
      } else {
        modelsData = JSON.parse(JSON.stringify(INITIAL_MODELS));
      }
      saveDatabase();
      renderApp();
      showToast("Reset to defaults");
    }
  });

  document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value; selectedSpotlightCode = null; renderApp(); });
  document.getElementById("clearSearchBtn").addEventListener("click", () => { document.getElementById("searchInput").value = ""; searchQuery = ""; renderApp(); });
  document.getElementById("emptyResetBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    searchQuery = "";
    activeCategory = "all";
    renderCategoryPills();
    renderApp();
  });
});
// =========================================================================
// IMAGE FOLDERS & ASSET PATHS (CASE-SENSITIVE ON GITHUB PAGES)
// =========================================================================
const ASSET_FOLDERS = {
  wheels: "Images/wheels",
  logos: "Images/logos"
};

const IMAGE_ASSETS = {
  logos: {
    mb: `${ASSET_FOLDERS.logos}/mb-star.jpg`,
    smart: `${ASSET_FOLDERS.logos}/smart-logo.jpg`
  },
  wheels: {
    mbAlloy: `${ASSET_FOLDERS.wheels}/alloy-wheel.jpg`,
    mbSteel: `${ASSET_FOLDERS.wheels}/steel-wheel.jpg`,
    smartAlloy: `${ASSET_FOLDERS.wheels}/smart-alloy-wheel.jpg`,
    smartSteel: `${ASSET_FOLDERS.wheels}/smart-steel-wheel.jpg`
  }
};

// =========================================================================
// BRAND EMBLEMS & WHEEL ARTWORK CONFIGURATION
// =========================================================================
const MB_HEADER_EMBLEM = `
  <img src="${IMAGE_ASSETS.logos.mb}" alt="Mercedes-Benz Star" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
  <svg style="display:none" viewBox="0 0 64 64" class="w-8 h-8 text-slate-100 drop-shadow" fill="none" stroke="currentColor" stroke-width="2.6">
    <circle cx="32" cy="32" r="27" />
    <path d="M32 7 L32 32 L53.6 44.5 M32 32 L10.4 44.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

const SMART_HEADER_EMBLEM = `
  <img src="${IMAGE_ASSETS.logos.smart}" alt="smart Logo" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
  <span style="display:none" class="font-mono text-xs font-extrabold text-petronas tracking-tight">smart</span>
`;

function getWheelAssets() {
  if (activeBrand === "smart") {
    return {
      alloySrc: IMAGE_ASSETS.wheels.smartAlloy,
      steelSrc: IMAGE_ASSETS.wheels.smartSteel,
      alloyAlt: "smart Alloy Wheel",
      steelAlt: "smart Steel Wheel"
    };
  }
  return {
    alloySrc: IMAGE_ASSETS.wheels.mbAlloy,
    steelSrc: IMAGE_ASSETS.wheels.mbSteel,
    alloyAlt: "Mercedes-Benz Alloy Wheel",
    steelAlt: "Mercedes-Benz Steel Wheel"
  };
}

function renderSpotlightWheelArtwork(hasSteel) {
  const w = getWheelAssets();

  if (hasSteel) {
    return `
      <div class="flex items-center justify-center gap-3 py-2 px-1 min-h-[155px]">
        <img
          src="${w.steelSrc}"
          alt="${w.steelAlt}"
          class="w-32 h-32 sm:w-36 sm:h-36 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
        <img
          src="${w.alloySrc}"
          alt="${w.alloyAlt}"
          class="w-32 h-32 sm:w-36 sm:h-36 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
      </div>
    `;
  }

  return `
    <div class="flex items-center justify-center py-2 px-1 min-h-[155px]">
      <img
        src="${w.alloySrc}"
        alt="${w.alloyAlt}"
        class="w-36 h-36 sm:w-40 sm:h-40 object-contain rounded-full border border-slate-500/50"
        onerror="this.style.display='none'"
      />
    </div>
  `;
}

function renderCardWheelBadge(model, wheelAssets) {
  const hasSteel = Array.isArray(model.variants) && model.variants.some(v => v.steel && v.steel.trim() !== "");
  if (hasSteel) {
    return `
      <div class="flex items-center gap-1.5 shrink-0">
        <img
          src="${wheelAssets.steelSrc}"
          alt="${wheelAssets.steelAlt}"
          class="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
        <img
          src="${wheelAssets.alloySrc}"
          alt="${wheelAssets.alloyAlt}"
          class="w-11 h-11 sm:w-12 sm:h-12 object-contain rounded-full border border-slate-500/50"
          onerror="this.style.display='none'"
        />
      </div>
    `;
  }

  return `
    <img
      src="${wheelAssets.alloySrc}"
      alt="${wheelAssets.alloyAlt}"
      class="w-12 h-12 sm:w-14 sm:h-14 object-contain rounded-full shrink-0 border border-slate-500/50"
      onerror="this.style.display='none'"
    />
  `;
}

// =========================================================================
// ANIMATED INLINE SVG SEASONAL ORNAMENTS & EDGE PILE-UPS
// =========================================================================
const FROSTED_HOLLY_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="holly-rock">
      <path d="M32 34 C24 26, 14 27, 8 22 C11 30, 8 36, 4 40 C12 42, 16 48, 18 54 C24 47, 29 42, 32 34 Z" fill="#15803d" stroke="#052e16" stroke-width="1.5"/>
      <path d="M31 35 L11 38" stroke="#bae6fd" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
      <path d="M32 34 C38 24, 48 22, 54 15 C53 23, 57 29, 62 32 C54 36, 52 43, 51 50 C44 44, 37 40, 32 34 Z" fill="#16a34a" stroke="#052e16" stroke-width="1.5"/>
      <path d="M33 34 L52 30" stroke="#e0f2fe" stroke-width="1.3" stroke-linecap="round" opacity="0.8"/>
      <path d="M32 33 C26 24, 27 14, 23 6 C30 10, 36 9, 41 5 C40 13, 43 20, 46 24 C40 27, 35 30, 32 33 Z" fill="#166534" stroke="#052e16" stroke-width="1.5"/>
      <path d="M12 24 C17 26, 22 27, 27 30 C22 30, 17 29, 13 27 Z" fill="#f8fafc" opacity="0.9"/>
      <path d="M51 17 C46 21, 41 24, 37 28 C42 27, 47 24, 52 20 Z" fill="#f8fafc" opacity="0.9"/>
      <circle cx="29" cy="35" r="4.8" fill="#dc2626" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="36.5" cy="36" r="4.6" fill="#ef4444" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="32.5" cy="29.5" r="4.6" fill="#b91c1c" stroke="#450a0a" stroke-width="1.2"/>
      <circle cx="27.5" cy="33.5" r="1.5" fill="#ffffff" class="berry-sparkle"/>
      <circle cx="35" cy="34.5" r="1.5" fill="#ffffff" class="berry-sparkle"/>
      <circle cx="31" cy="28" r="1.5" fill="#ffffff" class="berry-sparkle"/>
    </g>
  </svg>
`;

const OAK_LEAF_ACORN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="leaf-breeze">
      <path d="M24 54 C22 46, 14 44, 10 38 C15 35, 16 30, 11 25 C17 22, 19 16, 16 10 C22 10, 26 7, 29 5 C32 8, 35 12, 33 18 C38 20, 40 26, 35 31 C40 34, 40 40, 34 44 C30 47, 27 50, 24 54 Z" fill="#d97706" stroke="#451a03" stroke-width="1.5" stroke-linejoin="round"/>
      <path d="M25 53 L26 11" stroke="#78350f" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M25.5 38 L16 32 M25.5 38 L34 35 M25.5 26 L17 20 M25.5 26 L32 22" stroke="#78350f" stroke-width="1.1" stroke-linecap="round" opacity="0.8"/>
      <path d="M40 34 C40 27, 56 27, 56 34 Z" fill="#78350f" stroke="#451a03" stroke-width="1.4"/>
      <path d="M48 28 C48 24, 51 22, 53 22" stroke="#92400e" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M41 34 C41 44, 45 52, 48 54 C51 52, 55 44, 55 34 Z" fill="#f59e0b" stroke="#451a03" stroke-width="1.4"/>
    </g>
  </svg>
`;

const SUMMER_SUN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <defs>
      <radialGradient id="summerSunGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#facc15" stop-opacity="0.45"/>
        <stop offset="100%" stop-color="#facc15" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="summerSunCore" x1="18" y1="18" x2="46" y2="46" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fef08a"/>
        <stop offset="55%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#f59e0b"/>
      </linearGradient>
    </defs>
    <circle cx="32" cy="32" r="29" fill="url(#summerSunGlow)" class="sun-core-pulse"/>
    <g class="sun-rays-spin" stroke="#fde047" stroke-width="2.6" stroke-linecap="round">
      <line x1="32" y1="5" x2="32" y2="12"/>
      <line x1="32" y1="52" x2="32" y2="59"/>
      <line x1="5" y1="32" x2="12" y2="32"/>
      <line x1="52" y1="32" x2="59" y2="32"/>
      <line x1="12.9" y1="12.9" x2="17.8" y2="17.8"/>
      <line x1="46.2" y1="46.2" x2="51.1" y2="51.1"/>
      <line x1="51.1" y1="12.9" x2="46.2" y2="17.8"/>
      <line x1="17.8" y1="46.2" x2="12.9" y2="51.1"/>
    </g>
    <circle cx="32" cy="32" r="14" fill="url(#summerSunCore)" stroke="#b45309" stroke-width="1.5" class="sun-core-pulse"/>
  </svg>
`;

const HALLOWEEN_PUMPKIN_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="pumpkin-rock">
      <path d="M32 14 C33 9, 37 7, 40 8" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="32" cy="36" rx="22" ry="18" fill="#ea580c" stroke="#431407" stroke-width="2"/>
      <ellipse cx="32" cy="36" rx="13" ry="18" fill="#f97316" stroke="#7c2d12" stroke-width="1.5"/>
      <g class="lantern-flicker">
        <polygon points="22,31 27,26 29,32" fill="#fef08a"/>
        <polygon points="42,31 37,26 35,32" fill="#fef08a"/>
        <path d="M21 41 L25 45 L29 42 L32 45 L35 42 L39 45 L43 41" stroke="#fef08a" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>
  </svg>
`;

const SPRING_BLOSSOM_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <g class="blossom-drift">
      <circle cx="32" cy="18" r="9" fill="#f9a8d4"/>
      <circle cx="45" cy="28" r="9" fill="#f472b6"/>
      <circle cx="40" cy="44" r="9" fill="#f9a8d4"/>
      <circle cx="24" cy="44" r="9" fill="#f472b6"/>
      <circle cx="19" cy="28" r="9" fill="#f9a8d4"/>
      <circle cx="32" cy="32" r="7" fill="#fde047"/>
    </g>
  </svg>
`;

const BONFIRE_PYRE_SVG = `
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-full overflow-visible">
    <defs>
      <radialGradient id="bonfireAuraGrad" cx="50%" cy="62%" r="48%">
        <stop offset="0%" stop-color="#fb923c" stop-opacity="0.45"/>
        <stop offset="65%" stop-color="#ea580c" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="outerFlameGrad" x1="32" y1="6" x2="32" y2="44" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fde047"/>
        <stop offset="45%" stop-color="#f97316"/>
        <stop offset="100%" stop-color="#dc2626"/>
      </linearGradient>
      <linearGradient id="innerFlameGrad" x1="32" y1="16" x2="32" y2="43" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stop-color="#fef9c3"/>
        <stop offset="60%" stop-color="#facc15"/>
        <stop offset="100%" stop-color="#f97316"/>
      </linearGradient>
    </defs>

    <circle cx="32" cy="36" r="28" fill="url(#bonfireAuraGrad)" class="bonfire-ember-glow"/>

    <g class="bonfire-flame-outer">
      <path d="M32 5 C37 14, 47 20, 46 32 C45.5 38, 41 42, 32 42 C23 42, 18.5 38, 18 32 C17 22, 23 17, 25 11 C28 15, 29 17, 30 19 C30 13, 31 8, 32 5 Z" fill="url(#outerFlameGrad)" stroke="#7c2d12" stroke-width="1.2" stroke-linejoin="round"/>
    </g>

    <g class="bonfire-flame-inner">
      <path d="M32 16 C35.5 23, 40 27, 39.5 35 C39 39, 36 42, 32 42 C28 42, 25 39, 24.5 35 C24 29, 28 25, 32 16 Z" fill="url(#innerFlameGrad)"/>
    </g>

    <ellipse cx="32" cy="44" rx="15" ry="3.5" fill="#ea580c" opacity="0.7" class="bonfire-ember-glow"/>

    <g stroke="#29150a" stroke-width="1.4" stroke-linejoin="round">
      <path d="M12 45 L49 54 L47 59 L10 50 Z" fill="#5c2d16"/>
      <path d="M52 45 L15 54 L17 59 L54 50 Z" fill="#78350f"/>
      <path d="M17 42 L45 48 L43.5 52.5 L15.5 46.5 Z" fill="#451a03"/>
      <path d="M47 42 L19 48 L20.5 52.5 L48.5 46.5 Z" fill="#6b3416"/>
    </g>

    <g stroke="#fb923c" stroke-width="1.3" stroke-linecap="round" class="bonfire-ember-glow">
      <line x1="21" y1="48" x2="28" y2="49.5"/>
      <line x1="36" y1="49.5" x2="43" y2="48"/>
      <line x1="25" y1="53" x2="39" y2="53"/>
    </g>
  </svg>
`;

const SEASON_ORNAMENTS = {
  christmas: FROSTED_HOLLY_SVG,
  halloween: HALLOWEEN_PUMPKIN_SVG,
  bonfire: BONFIRE_PYRE_SVG,
  spring: SPRING_BLOSSOM_SVG,
  summer: SUMMER_SUN_SVG,
  autumn: OAK_LEAF_ACORN_SVG
};

const SEASON_DRIFT_PALETTES = {
  christmas: {
    backTop: "#dbeafe", backTopOp: "0.82", backBot: "#93c5fd", backBotOp: "0.65",
    frontTop: "#ffffff", frontTopOp: "0.98", frontMid: "#e0f2fe", frontMidOp: "0.95",
    frontBot: "#bae6fd", frontBotOp: "0.92", rimStroke: "#ffffff", rimOp: "0.95"
  },
  spring: {
    backTop: "#6ee7b7", backTopOp: "0.65", backBot: "#047857", backBotOp: "0.75",
    frontTop: "#fbcfe8", frontTopOp: "0.94", frontMid: "#34d399", frontMidOp: "0.90",
    frontBot: "#065f46", frontBotOp: "0.94", rimStroke: "#fce7f3", rimOp: "0.90"
  },
  summer: {
    backTop: "#fde047", backTopOp: "0.72", backBot: "#d97706", backBotOp: "0.78",
    frontTop: "#fef08a", frontTopOp: "0.95", frontMid: "#facc15", frontMidOp: "0.92",
    frontBot: "#b45309", frontBotOp: "0.94", rimStroke: "#fef9c3", rimOp: "0.94"
  },
  autumn: {
    backTop: "#fbbf24", backTopOp: "0.72", backBot: "#92400e", backBotOp: "0.82",
    frontTop: "#f59e0b", frontTopOp: "0.95", frontMid: "#d97706", frontMidOp: "0.92",
    frontBot: "#78350f", frontBotOp: "0.96", rimStroke: "#fcd34d", rimOp: "0.88"
  },
  halloween: {
    backTop: "#c084fc", backTopOp: "0.62", backBot: "#581c87", backBotOp: "0.78",
    frontTop: "#fb923c", frontTopOp: "0.92", frontMid: "#ea580c", frontMidOp: "0.90",
    frontBot: "#431407", frontBotOp: "0.95", rimStroke: "#fed7aa", rimOp: "0.85"
  },
  bonfire: {
    backTop: "#fb923c", backTopOp: "0.74", backBot: "#9a3412", backBotOp: "0.85",
    frontTop: "#facc15", frontTopOp: "0.95", frontMid: "#f97316", frontMidOp: "0.92",
    frontBot: "#7c2d12", frontBotOp: "0.96", rimStroke: "#fef08a", rimOp: "0.94"
  }
};

function renderSeasonalBottomPile(theme, variant = "card") {
  const pal = SEASON_DRIFT_PALETTES[theme];
  if (!pal) return "";
  const uid = `${theme}_${variant}_${Math.random().toString(36).slice(2, 7)}`;

  return `
    <svg viewBox="0 0 600 44" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="driftGrad_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.frontTop}" stop-opacity="${pal.frontTopOp}"/>
          <stop offset="50%" stop-color="${pal.frontMid}" stop-opacity="${pal.frontMidOp}"/>
          <stop offset="100%" stop-color="${pal.frontBot}" stop-opacity="${pal.frontBotOp}"/>
        </linearGradient>
        <linearGradient id="driftBack_${uid}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${pal.backTop}" stop-opacity="${pal.backTopOp}"/>
          <stop offset="100%" stop-color="${pal.backBot}" stop-opacity="${pal.backBotOp}"/>
        </linearGradient>
      </defs>
      <path d="M0,44 L0,16 Q38,2 82,16 Q132,32 185,15 Q240,0 298,17 Q358,34 415,15 Q472,-2 530,14 Q568,25 600,8 L600,44 Z" fill="url(#driftBack_${uid})"/>
      <path d="M0,44 L0,9 Q28,1 62,15 Q102,31 148,20 Q196,9 246,22 Q298,35 352,20 Q406,6 460,21 Q512,35 556,14 Q580,2 600,5 L600,44 Z" fill="url(#driftGrad_${uid})"/>
      <path d="M0,9 Q28,1 62,15 Q102,31 148,20 Q196,9 246,22 Q298,35 352,20 Q406,6 460,21 Q512,35 556,14 Q580,2 600,5" fill="none" stroke="${pal.rimStroke}" stroke-width="2" stroke-linecap="round" opacity="${pal.rimOp}"/>
    </svg>
  `;
}

function renderSeasonalTopRim(theme) {
  const pal = SEASON_DRIFT_PALETTES[theme];
  if (!pal) return "";
  return `
    <svg viewBox="0 0 600 18" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0,0 L600,0 L600,7 Q560,14 510,6 Q455,-1 395,7 Q335,14 275,6 Q215,-1 155,7 Q95,14 45,6 Q20,2 0,8 Z" fill="${pal.frontTop}" opacity="0.88"/>
    </svg>
  `;
}

const INITIAL_MODELS = [
  { code: "117", years: "2013–2019", name: "CLA-Class (C117 / X117)", category: "passenger", aliases: ["C117", "X117", "CLA", "Shooting Brake"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "118", years: "2019–Present", name: "CLA-Class (C118 / X118)", category: "passenger", aliases: ["C118", "X118", "CLA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "124", years: "1984–1997", name: "E-Class / Mid-Size (W124)", category: "passenger", aliases: ["W124", "S124", "C124", "A124", "300E", "500E"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "129", years: "1989–2001", name: "SL-Class Roadster (R129)", category: "amg", aliases: ["R129", "SL320", "SL500"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "140", years: "1991–1998", name: "S-Class Saloon (W140)", category: "passenger", aliases: ["W140", "V140", "C140", "S500", "S600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "156", years: "2013–2019", name: "GLA-Class (X156)", category: "suv", aliases: ["X156", "GLA", "GLA45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "163", years: "1997–2005", name: "M-Class / ML (W163)", category: "suv", aliases: ["W163", "ML", "M-Class"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "164", years: "2005–2012", name: "M-Class / GL (W164 / X164)", category: "suv", aliases: ["W164", "X164", "ML", "GL"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "166", years: "2011–2019", name: "M-Class / GLE / GLS (W166)", category: "suv", aliases: ["W166", "X166", "GLE", "GLS"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "167", years: "2018–Present", name: "GLE / GLS (V167 / X167)", category: "suv", aliases: ["V167", "X167", "C167", "GLE Coupe"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "168", years: "1997–2004", name: "A-Class (W168)", category: "passenger", aliases: ["W168", "V168", "A140", "A160"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "169", years: "2004–2012", name: "A-Class (W169)", category: "passenger", aliases: ["W169", "C169", "A150", "A180"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "130 Nm" }] },
  { code: "171", years: "2004–2011", name: "SLK-Class Roadster (R171)", category: "amg", aliases: ["R171", "SLK", "SLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "172", years: "2011–2020", name: "SLK / SLC Roadster (R172)", category: "amg", aliases: ["R172", "SLC", "SLC43"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "174", years: "2025–Present", name: "CLA-Class Electric (C174 / X174)", category: "eq", aliases: ["C174", "X174", "CLA", "EQ"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Aluminum Hub Cover to Alloy Wheel", alloy: "27 Nm", steel: "" }] },
  { code: "176", years: "2012–2018", name: "A-Class (W176)", category: "passenger", aliases: ["W176", "A200", "A45"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "177", years: "2018–Present", name: "A-Class / AMG A35 / A45 (W177 / V177)", category: "passenger", aliases: ["W177", "A35", "A45"], variants: [{ condition: "Alloy / Steel Wheel", alloy: "75 then 150 Nm", steel: "150 Nm" }, { condition: "Hub Cover / Trim Cap", alloy: "27 Nm", steel: "" }] },
  { code: "178", years: "2025–Present", name: "CLA-Class Hybrid (C178 / X178)", category: "passenger", aliases: ["C178", "X178", "CLA", "Hybrid"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "190", years: "2014–2023", name: "Mercedes-AMG GT (C190)", category: "amg", aliases: ["C190", "R190", "AMG GT", "GTR"], variants: [{ condition: "Standard Bolt", alloy: "110 Nm", steel: "" }, { condition: "19mm Wheel Bolt", alloy: "180 Nm", steel: "" }] },
  { code: "192", years: "2023–Present", name: "Mercedes-AMG GT Coupe (C192)", category: "amg", aliases: ["C192", "GT55", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },
  { code: "197", years: "2010–2014", name: "SLS AMG Gullwing (C197)", category: "amg", aliases: ["C197", "R197", "SLS", "Gullwing"], variants: [{ condition: "17mm Wheel Bolt", alloy: "130 Nm", steel: "" }, { condition: "19mm Wheel Bolt", alloy: "180 Nm", steel: "" }] },
  { code: "199", years: "2003–2010", name: "SLR McLaren (C199)", category: "amg", aliases: ["C199", "SLR", "722"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "202", years: "1993–2000", name: "C-Class (W202)", category: "passenger", aliases: ["W202", "S202", "C36", "C43"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "203", years: "2000–2007", name: "C-Class (W203)", category: "passenger", aliases: ["W203", "S203", "CL203", "C32", "C55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "204", years: "2007–2014", name: "C-Class (W204)", category: "passenger", aliases: ["W204", "C63", "Black Series"], variants: [{ condition: "Except code P98", alloy: "130 Nm", steel: "" }, { condition: "With code P98", alloy: "180 Nm", steel: "" }] },
  { code: "204.9", years: "2008–2015", name: "GLK-Class (X204)", category: "suv", aliases: ["X204", "GLK", "GLK350"], variants: [{ condition: "GLK-Class", alloy: "140 Nm", steel: "" }] },
  { code: "205", years: "2014–2021", name: "C-Class (W205)", category: "passenger", aliases: ["W205", "C43", "C63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "206", years: "2021–Present", name: "C-Class (W206)", category: "passenger", aliases: ["W206", "S206", "C43"], variants: [{ condition: "Engine 254 / 654", alloy: "65 then 130 Nm", steel: "" }, { condition: "Engine 139 / ME10", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "207", years: "2009–2017", name: "E-Class Coupe / Cabrio (C207)", category: "passenger", aliases: ["C207", "A207"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "208", years: "1997–2003", name: "CLK-Class (C208)", category: "passenger", aliases: ["W208", "C208", "CLK55"], variants: [{ condition: "Alloy Wheel", alloy: "110 Nm", steel: "" }] },
  { code: "209", years: "2002–2010", name: "CLK-Class (C209)", category: "passenger", aliases: ["C209", "A209", "CLK DTM"], variants: [{ condition: "Except code P98", alloy: "110 Nm", steel: "" }, { condition: "With code P98", alloy: "130 Nm", steel: "" }] },
  { code: "210", years: "1995–2002", name: "E-Class (W210)", category: "passenger", aliases: ["W210", "S210", "E55"], variants: [{ condition: "Code 979 (A)", alloy: "150 Nm", steel: "" }, { condition: "Standard / Code 979 (B/C)", alloy: "110 Nm", steel: "" }] },
  { code: "211", years: "2002–2009", name: "E-Class (W211)", category: "passenger", aliases: ["W211", "E55", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "212", years: "2009–2016", name: "E-Class (W212)", category: "passenger", aliases: ["W212", "S212", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "213", years: "2016–2023", name: "E-Class (W213)", category: "passenger", aliases: ["W213", "S213", "E63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 130 Nm" }] },
  { code: "214", years: "2023–Present", name: "E-Class (W214)", category: "passenger", aliases: ["W214", "All-Terrain"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "215", years: "1999–2006", name: "CL-Class Coupe (C215)", category: "passenger", aliases: ["C215", "CL55", "CL600"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "216", years: "2006–2013", name: "CL-Class Coupe (C216)", category: "passenger", aliases: ["C216", "CL63", "CL65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "217", years: "2014–2020", name: "S-Class Coupe / Cabrio (C217)", category: "passenger", aliases: ["C217", "A217", "S63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "218", years: "2011–2018", name: "CLS-Class (C218)", category: "passenger", aliases: ["C218", "X218", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "219", years: "2004–2010", name: "CLS-Class (C219)", category: "passenger", aliases: ["C219", "CLS55", "CLS63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "220", years: "1998–2005", name: "S-Class (W220)", category: "passenger", aliases: ["W220", "V220", "S55"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "221", years: "2005–2013", name: "S-Class (W221)", category: "passenger", aliases: ["W221", "S63", "S65"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "222", years: "2013–2020", name: "S-Class / Maybach (W222)", category: "passenger", aliases: ["W222", "V222", "Guard", "B7"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (B7)", alloy: "75 then 180 Nm", steel: "" }] },
  { code: "223", years: "2020–Present", name: "S-Class / Maybach (W223)", category: "passenger", aliases: ["W223", "Z223", "Guard", "Z07"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }, { condition: "Armoured (Z07)", alloy: "75 then 180 Nm", steel: "" }] },
  { code: "230", years: "2001–2011", name: "SL-Class Roadster (R230)", category: "amg", aliases: ["R230", "SL55", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "231", years: "2012–2020", name: "SL-Class Roadster (R231)", category: "amg", aliases: ["R231", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "232", years: "2022–Present", name: "Mercedes-AMG SL (R232)", category: "amg", aliases: ["R232", "SL43", "SL63"], variants: [{ condition: "Alloy Wheel", alloy: "90 then 180 Nm", steel: "" }] },
  { code: "236", years: "2023–Present", name: "CLE-Class Coupe / Cabrio (C236)", category: "passenger", aliases: ["C236", "A236", "CLE"], variants: [{ condition: "W/O ME10 + MO14", alloy: "65 then 130 Nm", steel: "" }, { condition: "With MO16 + 254", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "238", years: "2017–2023", name: "E-Class Coupe / Cabrio (C238)", category: "passenger", aliases: ["C238", "A238", "E53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "240", years: "2002–2012", name: "Maybach 57 / 62 (W240)", category: "passenger", aliases: ["W240", "V240", "Maybach"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "242", years: "2014–2017", name: "B-Class Electric Drive (W242)", category: "eq", aliases: ["W242", "B250e"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "243", years: "2021–Present", name: "EQA Electric SUV (H243)", category: "eq", aliases: ["H243", "EQA"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "244", years: "2026–Present", name: "GLB-Class / GLA (244)", category: "suv", aliases: ["244", "X244", "H244", "GLB", "GLA", "Electric"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub cover to light-alloy wheel", alloy: "27 Nm", steel: "" }] },
  { code: "245", years: "2005–2011", name: "B-Class (W245)", category: "passenger", aliases: ["W245"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "246", years: "2011–2018", name: "B-Class (W246)", category: "passenger", aliases: ["W246"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "" }] },
  { code: "247", years: "2019–Present", name: "GLA / GLB-Class (H247 / X247)", category: "suv", aliases: ["H247", "X247", "GLA", "GLB"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 130 Nm", steel: "" }] },
  { code: "248", years: "2026–Present", name: "GLB-Class / GLA (248)", category: "suv", aliases: ["248", "X248", "H248", "GLB", "GLA"], variants: [{ condition: "Wheel bolt to steel wheel/light-alloy", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "251", years: "2005–2017", name: "R-Class Grand Sports Tourer (W251)", category: "passenger", aliases: ["W251", "V251", "R350", "R63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "253", years: "2015–2022", name: "GLC-Class / Coupe (X253)", category: "suv", aliases: ["X253", "C253", "GLC", "GLC63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "254", years: "2022–Present", name: "GLC-Class / Coupe (X254)", category: "suv", aliases: ["X254", "C254", "GLC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "257", years: "2018–2023", name: "CLS-Class (C257)", category: "passenger", aliases: ["C257", "CLS53"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "290", years: "2018–Present", name: "AMG GT 4-Door Coupe (X290)", category: "amg", aliases: ["X290", "GT63"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "292", years: "2015–2019", name: "GLE Coupe (C292)", category: "suv", aliases: ["C292", "GLE63"], variants: [{ condition: "Alloy Wheel", alloy: "150 Nm", steel: "" }] },
  { code: "293", years: "2019–2023", name: "EQC Electric SUV (N293)", category: "eq", aliases: ["N293", "EQC"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "294", years: "2022–Present", name: "EQE SUV (X294)", category: "eq", aliases: ["X294", "EQE SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "295", years: "2022–Present", name: "EQE Saloon (V295)", category: "eq", aliases: ["V295", "EQE Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "296", years: "2022–Present", name: "EQS SUV (X296)", category: "eq", aliases: ["X296", "EQS SUV"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "297", years: "2021–Present", name: "EQS Saloon (V297)", category: "eq", aliases: ["V297", "EQS Saloon"], variants: [{ condition: "Alloy Wheel", alloy: "75 then 150 Nm", steel: "" }] },
  { code: "447", years: "2014–Present", name: "V-Class / EQV (W447)", category: "passenger", aliases: ["W447", "V-Class", "EQV", "V220d", "V250d", "V300d"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "200 Nm" }] },
  { code: "448", years: "2024–Present", name: "V-Class / EQV Facelift (W448)", category: "passenger", aliases: ["W448", "V-Class", "EQV"], variants: [{ condition: "Alloy Wheel", alloy: "140 Nm", steel: "140 Nm" }] },
  { code: "460", years: "1979–1992", name: "G-Class Classic (W460)", category: "suv", aliases: ["W460", "G-Wagen"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }] },
  { code: "461", years: "1992–2019", name: "G-Class Pur / Worker (W461)", category: "suv", aliases: ["W461", "G-Wagen", "Pur"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }] },
  { code: "463", years: "1990–Present", name: "G-Class / G63 AMG (W463)", category: "suv", aliases: ["W463", "G63", "G500"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "180 Nm" }, { condition: "As of 2019", alloy: "150 Nm", steel: "150 Nm" }] },
  { code: "464", years: "2022–Present", name: "G-Class Professional (W464)", category: "suv", aliases: ["W464", "Professional"], variants: [{ condition: "Wheel Bolt", alloy: "130 Nm", steel: "" }, { condition: "Wheel Nut", alloy: "150 Nm", steel: "" }] },
  { code: "638", years: "1996–2003", name: "Viano / V-Class Passenger (W638)", category: "passenger", aliases: ["W638", "Viano", "V-Class"], variants: [{ condition: "Alloy Wheel", alloy: "130 Nm", steel: "140 Nm" }] },
  { code: "447.EQV", years: "2020–Present", name: "EQV Electric MPV (W447)", category: "eq", aliases: ["EQV", "W447 EQV", "EQV 300"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "520", years: "2026–Present", name: "C-Class Electric (520)", category: "eq", aliases: ["520", "C-Class", "C-Class Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }] },
  { code: "540", years: "2026–Present", name: "GLC-Class Electric (540)", category: "eq", aliases: ["540", "GLC", "GLC-Class", "GLC Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Hub Cover to Light-Alloy Wheel", alloy: "27 Nm", steel: "" }] },
  { code: "590", years: "2026–Present", name: "Mercedes-AMG GT Electric (590)", category: "amg", aliases: ["590", "AMG GT", "GT 590", "AMG GT Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] },
  { code: "591", years: "2026–Present", name: "Mercedes-AMG EA Electric (591)", category: "amg", aliases: ["591", "AMG-EA", "AMG EA", "AMG EA Electric", "Electric"], variants: [{ condition: "Steel / Alloy Wheel", alloy: "75 then 150 Nm", steel: "75 then 150 Nm" }, { condition: "Wheel Hub Cover", alloy: "27 Nm", steel: "27 Nm" }] }
];

const INITIAL_SMART_MODELS = [
  { code: "450.3/4", years: "1998–2007", name: "fortwo / city-coupé / Cabrio", category: "micro", aliases: ["450", "450.3", "450.4", "fortwo", "city-coupe", "cabrio", "crossblade"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "451.3/4", years: "2007–2015", name: "fortwo / Cabrio / ED", category: "micro", aliases: ["451", "451.3", "451.4", "fortwo", "cabrio", "electric drive", "ed"], variants: [{ condition: "Wheel Bolt", alloy: "110 Nm", steel: "110 Nm" }] },
  { code: "452.3/4", years: "2003–2006", name: "Roadster / Roadster Coupé", category: "sport", aliases: ["452", "452.3", "452.4", "roadster", "coupe", "brabus"], variants: [{ condition: "Wheel Bolt", alloy: "120 Nm", steel: "" }] },
  { code: "453", years: "2014–2024", name: "fortwo / Cabrio / forfour / EQ", category: "micro", aliases: ["453", "fortwo", "forfour", "cabrio", "eq"], variants: [{ condition: "Wheel Bolt", alloy: "105 Nm", steel: "105 Nm" }] },
  { code: "454.0", years: "2004–2006", name: "forfour 1st Gen", category: "micro", aliases: ["454", "454.0", "W454", "forfour", "brabus"], variants: [{ condition: "Wheel Nut", alloy: "120 Nm", steel: "120 Nm" }] },
  { code: "HX11", years: "2022–Present", name: "#1", category: "hashtag", aliases: ["#1", "HX11", "hash 1", "number 1", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "HC11", years: "2023–Present", name: "#3", category: "hashtag", aliases: ["#3", "HC11", "hash 3", "number 3", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] },
  { code: "HY11", years: "2024–Present", name: "#5", category: "hashtag", aliases: ["#5", "HY11", "hash 5", "number 5", "ev", "brabus"], variants: [{ condition: "Alloy Wheel", alloy: "180 Nm", steel: "" }] }
];

const BRAND_CONFIG = {
  mb: {
    label: "Mercedes-Benz",
    titleHtml: `MERCEDES-BENZ <span class="text-petronas">WHEEL TORQUE</span>`,
    subtitle: "Passenger Vehicle Fastener Reference",
    badgeText: "WIS FASTENER REFERENCE • R.H VERIFIED",
    footerStamp: "WIS WHEEL TORQUE TABLE v6.4",
    storageKey: "mb_wheel_torque_dualwheel_v7",
    recentKey: "mb_wheel_torque_recent_v1",
    searchPlaceholder: "Type exact chassis code (e.g. 177, 205, 447, 638), model name, or year... (Press /)",
    quickChips: ["177", "205", "206", "213", "447", "463", "638"],
    categories: [
      { id: "all", label: "All Passenger Models" },
      { id: "passenger", label: "Saloon / Hatch / V-Class / EQV" },
      { id: "amg", label: "AMG / Roadster" },
      { id: "suv", label: "SUV / G-Class" },
      { id: "eq", label: "EQ Electric" }
    ]
  },
  smart: {
    label: "smart",
    titleHtml: `SMART <span class="text-petronas">WHEEL TORQUE</span>`,
    subtitle: "smart Passenger & Electric Reference (UK)",
    badgeText: "Just for you Dom 👍",
    footerStamp: "SMART WHEEL TORQUE TABLE v6.4",
    storageKey: "smart_wheel_torque_v4",
    recentKey: "smart_wheel_torque_recent_v1",
    searchPlaceholder: "Type smart model or chassis (e.g. HX11, HC11, HY11, #1, #3, #5, 450.3/4, 453)... (Press /)",
    quickChips: ["HX11", "HC11", "HY11", "450.3/4", "451.3/4", "452.3/4", "453", "454.0"],
    categories: [
      { id: "all", label: "All smart Models" },
      { id: "micro", label: "fortwo / forfour / EQ" },
      { id: "sport", label: "Roadster & Crossblade" },
      { id: "hashtag", label: "#1 / #3 / #5 Electric" }
    ]
  }
};

const BRAND_STORAGE_KEY = "vehicle_torque_active_brand_v1";
const UNIT_STORAGE_KEY = "mb_wheel_torque_unit_v1";
const SEASONAL_ENABLED_KEY = "mb_seasonal_enabled_v1";
const SEASONAL_CHOICE_KEY = "mb_seasonal_choice_v1";
const AUTO_SNAPSHOT_KEY = "wheel_torque_auto_snapshot_v5";

let activeBrand = "mb";
let modelsData = [];
let smartModelsData = [];
let activeCategory = "all";
let searchQuery = "";
let selectedSpotlightCode = null;
let lastRecordedSpotlightCode = null;
let torqueUnit = "nm";
let recentLookups = { mb: [], smart: [] };
let seasonalEnabled = false;
let seasonalChoice = "auto";

function getCurrentModels() {
  return activeBrand === "smart" ? smartModelsData : modelsData;
}

function buildCombinedBackupPayload() {
  return {
    backupType: "wheel_torque_combined_v1",
    savedAt: new Date().toISOString(),
    mercedesBenz: modelsData,
    smart: smartModelsData
  };
}

function writeAutoSnapshot() {
  try {
    localStorage.setItem(AUTO_SNAPSHOT_KEY, JSON.stringify(buildCombinedBackupPayload()));
  } catch (err) {
    console.error(err);
  }
}

// =========================================================================
// UK SEASONAL THEME, SVG ORNAMENTS & DETAILED VECTOR PARTICLE ENGINE
// =========================================================================
const SEASON_LABELS = {
  petronas: "PETRONAS F1",
  christmas: "Christmas",
  halloween: "Halloween",
  bonfire: "Bonfire Night",
  spring: "Spring",
  summer: "Summer",
  autumn: "Autumn"
};

function detectUKSeason(date = new Date()) {
  const m = date.getMonth() + 1;
  const d = date.getDate();

  if (m === 12 || (m === 1 && d <= 2)) return "christmas";
  if (m === 10 && d >= 20) return "halloween";
  if (m === 11 && d <= 7) return "bonfire";
  if ((m === 3 && d >= 20) || m === 4 || m === 5) return "spring";
  if (m >= 6 && m <= 8) return "summer";
  if (m >= 9 && m <= 11) return "autumn";
  return "christmas";
}

function getResolvedTheme() {
  if (!seasonalEnabled) return "petronas";
  if (seasonalChoice === "auto") return detectUKSeason();
  return seasonalChoice;
}

function applyBrandUI() {
  const cfg = BRAND_CONFIG[activeBrand];
  document.title = `${cfg.label} Wheel Torque Specification Lookup`;
  document.getElementById("headerTitle").innerHTML = cfg.titleHtml;
  document.getElementById("headerSubtitle").textContent = cfg.subtitle;
  document.getElementById("verifiedBadge").innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-petronas"></span><span>${escapeHtml(cfg.badgeText)}</span>`;
  document.getElementById("footerStamp").textContent = cfg.footerStamp;
  document.getElementById("searchInput").placeholder = cfg.searchPlaceholder;
  document.getElementById("brandHeaderEmblem").innerHTML = activeBrand === "smart" ? SMART_HEADER_EMBLEM : MB_HEADER_EMBLEM;

  const mbBtn = document.getElementById("brandMbBtn");
  const smartBtn = document.getElementById("brandSmartBtn");
  const activeCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition bg-petronas text-obsidian shadow-sm";
  const idleCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition text-slate-300 hover:text-white";
  mbBtn.className = activeBrand === "mb" ? activeCls : idleCls;
  smartBtn.className = activeBrand === "smart" ? activeCls : idleCls;

  renderCategoryPills();
  populateQuickChips();
}

function switchBrand(brand) {
  if (brand !== "mb" && brand !== "smart") return;
  activeBrand = brand;
  localStorage.setItem(BRAND_STORAGE_KEY, brand);
  activeCategory = "all";
  searchQuery = "";
  selectedSpotlightCode = null;
  lastRecordedSpotlightCode = null;
  document.getElementById("searchInput").value = "";
  applyBrandUI();
  renderApp();
}

function renderCategoryPills() {
  const cfg = BRAND_CONFIG[activeBrand];
  const container = document.getElementById("categoryFilters");
  container.innerHTML = cfg.categories.map(cat => {
    const isActive = cat.id === activeCategory;
    const cls = isActive
      ? "cat-pill active px-3.5 py-1.5 rounded-full text-xs font-semibold border transition whitespace-nowrap bg-petronas/15 text-petronas border-petronas/70 shadow-sm"
      : "cat-pill px-3.5 py-1.5 rounded-full text-xs font-semibold border transition whitespace-nowrap bg-slate-900/75 text-slate-300 border-slate-600/50 hover:border-slate-400";
    return `<button data-cat="${escapeHtml(cat.id)}" class="${cls}">${escapeHtml(cat.label)}</button>`;
  }).join("");

  container.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategoryPills();
      selectedSpotlightCode = null;
      renderApp();
    });
  });
}

function applySeasonalTheme() {
  const resolved = getResolvedTheme();
  document.documentElement.setAttribute("data-theme", resolved);

  const toggleLabel = document.getElementById("seasonalToggleLabel");
  const statusDot = document.getElementById("seasonalStatusDot");
  const searchOrnament = document.getElementById("searchDeckOrnament");
  const headerEdgeStrip = document.getElementById("headerEdgeStrip");
  const searchDeckBottomPile = document.getElementById("searchDeckBottomPile");
  const searchDeckTopFrost = document.getElementById("searchDeckTopFrost");
  const footerCredit = document.getElementById("themeFooterCredit");

  const headerEl = document.querySelector("header");
  if (headerEl) {
    headerEl.classList.remove("bg-white/95", "text-slate-900", "border-slate-200");
    headerEl.classList.add("bg-slate-950/90", "border-steelBorder");
  }

  if (seasonalEnabled) {
    toggleLabel.textContent = SEASON_LABELS[resolved].toUpperCase();
    statusDot.className = "w-2 h-2 rounded-full bg-petronas animate-pulse";
    footerCredit.textContent = `SEASONAL EDITION • ${SEASON_LABELS[resolved].toUpperCase()}`;

    const ornamentHtml = SEASON_ORNAMENTS[resolved] || "";
    if (ornamentHtml) {
      searchOrnament.innerHTML = ornamentHtml;
      searchOrnament.classList.remove("hidden");
    } else {
      searchOrnament.classList.add("hidden");
    }

    headerEdgeStrip.innerHTML = renderSeasonalBottomPile(resolved, "header");
    headerEdgeStrip.className = `seasonal-edge-strip ${resolved === "christmas" ? "h-4" : "h-3"}`;

    searchDeckBottomPile.innerHTML = renderSeasonalBottomPile(resolved, "search");
    searchDeckBottomPile.className = `seasonal-edge-strip ${resolved === "christmas" ? "h-7" : "h-5"}`;

    const topFrostHtml = renderSeasonalTopRim(resolved);
    if (topFrostHtml) {
      searchDeckTopFrost.innerHTML = topFrostHtml;
      searchDeckTopFrost.classList.remove("hidden");
    } else {
      searchDeckTopFrost.classList.add("hidden");
    }
  } else {
    toggleLabel.textContent = "PETRONAS F1";
    statusDot.className = "w-2 h-2 rounded-full bg-petronas";
    footerCredit.textContent = "MERCEDES-AMG PETRONAS FORMULA ONE TEAM THEME";
    searchOrnament.classList.add("hidden");
    headerEdgeStrip.classList.add("hidden");
    searchDeckBottomPile.classList.add("hidden");
    searchDeckTopFrost.classList.add("hidden");
  }

  document.querySelectorAll(".season-opt").forEach(btn => {
    const opt = btn.dataset.season;
    const isCurrent = (!seasonalEnabled && opt === "off") || (seasonalEnabled && seasonalChoice === opt);
    btn.classList.toggle("text-petronas", isCurrent);
    btn.classList.toggle("bg-slate-800/70", isCurrent);
  });

  startParticleEffect(resolved);
  renderApp();
}

function drawSnowflake(ctx, r, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.1, r * 0.16);
  ctx.lineCap = "round";
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * i);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);
    ctx.moveTo(0, -r * 0.45);
    ctx.lineTo(-r * 0.28, -r * 0.68);
    ctx.moveTo(0, -r * 0.45);
    ctx.lineTo(r * 0.28, -r * 0.68);
    ctx.moveTo(0, -r * 0.72);
    ctx.lineTo(-r * 0.2, -r * 0.88);
    ctx.moveTo(0, -r * 0.72);
    ctx.lineTo(r * 0.2, -r * 0.88);
    ctx.stroke();
    ctx.restore();
  }
}

function drawOakLeaf(ctx, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, r * 1.15);
  ctx.bezierCurveTo(-r * 0.22, r * 0.75, -r * 0.75, r * 0.65, -r * 0.68, r * 0.28);
  ctx.bezierCurveTo(-r * 0.42, r * 0.18, -r * 0.42, r * 0.02, -r * 0.78, -r * 0.12);
  ctx.bezierCurveTo(-r * 0.82, -r * 0.52, -r * 0.35, -r * 0.55, -r * 0.35, -r * 0.78);
  ctx.bezierCurveTo(-r * 0.2, -r * 0.98, 0, -r * 1.15, 0, -r * 1.15);
  ctx.bezierCurveTo(0, -r * 1.15, r * 0.2, -r * 0.98, r * 0.35, -r * 0.78);
  ctx.bezierCurveTo(r * 0.35, -r * 0.55, r * 0.82, -r * 0.52, r * 0.78, -r * 0.12);
  ctx.bezierCurveTo(r * 0.42, r * 0.02, r * 0.42, r * 0.18, r * 0.68, r * 0.28);
  ctx.bezierCurveTo(r * 0.75, r * 0.65, r * 0.22, r * 0.75, 0, r * 1.15);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "rgba(54, 24, 5, 0.42)";
  ctx.lineWidth = Math.max(1, r * 0.1);
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(0, r * 1.32);
  ctx.lineTo(0, -r * 0.85);
  ctx.moveTo(0, r * 0.35);
  ctx.lineTo(-r * 0.45, r * 0.32);
  ctx.moveTo(0, r * 0.35);
  ctx.lineTo(r * 0.45, r * 0.32);
  ctx.moveTo(0, -r * 0.15);
  ctx.lineTo(-r * 0.52, -r * 0.22);
  ctx.moveTo(0, -r * 0.15);
  ctx.lineTo(r * 0.52, -r * 0.22);
  ctx.moveTo(0, -r * 0.58);
  ctx.lineTo(-r * 0.25, -r * 0.68);
  ctx.moveTo(0, -r * 0.58);
  ctx.lineTo(r * 0.25, -r * 0.68);
  ctx.stroke();
}

function drawBlossom(ctx, r, color) {
  ctx.fillStyle = color;
  for (let i = 0; i < 5; i++) {
    ctx.save();
    ctx.rotate((Math.PI * 2 / 5) * i);
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.55, r * 0.32, r * 0.52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = "#fde047";
  ctx.beginPath();
  ctx.arc(0, 0, r * 0.22, 0, Math.PI * 2);
  ctx.fill();
}

function drawBat(ctx, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.3);
  ctx.quadraticCurveTo(r * 0.5, -r * 0.9, r * 1.3, -r * 0.2);
  ctx.quadraticCurveTo(r * 0.85, r * 0.1, r * 0.65, r * 0.35);
  ctx.quadraticCurveTo(r * 0.35, r * 0.1, 0, r * 0.45);
  ctx.quadraticCurveTo(-r * 0.35, r * 0.1, -r * 0.65, r * 0.35);
  ctx.quadraticCurveTo(-r * 0.85, r * 0.1, -r * 1.3, -r * 0.2);
  ctx.quadraticCurveTo(-r * 0.5, -r * 0.9, 0, -r * 0.3);
  ctx.closePath();
  ctx.fill();
}

let animFrameId = null;
let particles = [];

function startParticleEffect(theme) {
  if (animFrameId) {
    cancelAnimationFrame(animFrameId);
    animFrameId = null;
  }
  const canvas = document.getElementById("seasonalCanvas");
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || theme === "petronas" || theme === "summer") {
    particles = [];
    return;
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.onresize = resizeCanvas;

  const count = theme === "christmas" ? 42 : theme === "bonfire" ? 34 : 26;
  particles = Array.from({ length: count }, () => createParticle(canvas, theme, true));

  function loop() {
    if (document.hidden) {
      animFrameId = requestAnimationFrame(loop);
      return;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx + Math.sin(p.phase) * p.sway;
      p.y += p.vy;
      p.phase += p.spinSpeed;
      p.rot += p.rotSpeed;

      if (theme === "bonfire") {
        p.alpha -= 0.0024;
        if (p.y < -15 || p.alpha <= 0) particles[i] = createParticle(canvas, theme, false);
      } else {
        if (p.y > canvas.height + 24) particles[i] = createParticle(canvas, theme, false);
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, p.alpha);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);

      if (theme === "christmas") {
        drawSnowflake(ctx, p.r, p.color);
      } else if (theme === "autumn") {
        drawOakLeaf(ctx, p.r, p.color);
      } else if (theme === "spring") {
        drawBlossom(ctx, p.r, p.color);
      } else if (theme === "halloween") {
        drawBat(ctx, p.r, p.color);
      } else if (theme === "bonfire") {
        const grad = ctx.createLinearGradient(0, 0, 0, p.r * 4.5);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, "transparent");
        ctx.strokeStyle = grad;
        ctx.lineWidth = p.r * 0.95;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, p.r * 4);
        ctx.stroke();
      }
      ctx.restore();
    }
    animFrameId = requestAnimationFrame(loop);
  }
  animFrameId = requestAnimationFrame(loop);
}

function createParticle(canvas, theme, randomY) {
  const w = canvas.width || window.innerWidth;
  const h = canvas.height || window.innerHeight;
  const edgeBias = Math.random() < 0.7
    ? (Math.random() < 0.5 ? Math.random() * w * 0.2 : w - Math.random() * w * 0.2)
    : Math.random() * w;

  if (theme === "christmas") {
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : -15,
      r: 5.5 + Math.random() * 5.5,
      vx: (Math.random() - 0.5) * 0.3,
      vy: 0.45 + Math.random() * 0.65,
      sway: 0.35,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.015,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.015,
      alpha: 0.38 + Math.random() * 0.38,
      color: Math.random() < 0.25 ? "#bae6fd" : "#ffffff"
    };
  }
  if (theme === "autumn") {
    const oakColors = ["#d97706", "#b45309", "#c2410c", "#ca8a04", "#92400e"];
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -20,
      r: 7.5 + Math.random() * 6,
      vx: 0.15 + Math.random() * 0.3,
      vy: 0.5 + Math.random() * 0.65,
      sway: 0.75,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.024,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.028,
      alpha: 0.48 + Math.random() * 0.3,
      color: oakColors[Math.floor(Math.random() * oakColors.length)]
    };
  }
  if (theme === "spring") {
    const springColors = ["#f9a8d4", "#fbcfe8", "#6ee7b7", "#fef08a"];
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -15,
      r: 6 + Math.random() * 4.5,
      vx: 0.2 + Math.random() * 0.3,
      vy: 0.4 + Math.random() * 0.5,
      sway: 0.55,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.02,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.025,
      alpha: 0.42 + Math.random() * 0.28,
      color: springColors[Math.floor(Math.random() * springColors.length)]
    };
  }
  if (theme === "halloween") {
    return {
      x: edgeBias,
      y: randomY ? Math.random() * h : -15,
      r: 6.5 + Math.random() * 4.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: 0.35 + Math.random() * 0.45,
      sway: 0.6,
      phase: Math.random() * Math.PI * 2,
      spinSpeed: 0.03,
      rot: (Math.random() - 0.5) * 0.4,
      rotSpeed: (Math.random() - 0.5) * 0.01,
      alpha: 0.35 + Math.random() * 0.25,
      color: Math.random() < 0.6 ? "#f97316" : "#a855f7"
    };
  }
  const emberColors = ["#fef08a", "#facc15", "#fb923c", "#f97316"];
  return {
    x: edgeBias,
    y: randomY ? Math.random() * h : h + 12,
    r: 2 + Math.random() * 2.4,
    vx: (Math.random() - 0.5) * 0.45,
    vy: -(0.7 + Math.random() * 1.15),
    sway: 0.5,
    phase: Math.random() * Math.PI * 2,
    spinSpeed: 0.025,
    rot: (Math.random() - 0.5) * 0.28,
    rotSpeed: 0,
    alpha: 0.55 + Math.random() * 0.35,
    color: emberColors[Math.floor(Math.random() * emberColors.length)]
  };
}

// =========================================================================
// UNIT CONVERSION (Nm <-> lb-ft)
// =========================================================================
function nmToLbft(nmVal) {
  return Math.round(Number(nmVal) * 0.737562);
}

function formatTorqueText(torqueStr) {
  if (!torqueStr || !torqueStr.trim()) return "TBA";
  const clean = torqueStr.trim();
  if (torqueUnit === "nm") return clean;

  const twoStage = clean.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  if (twoStage) {
    return `${nmToLbft(twoStage[1])} then ${nmToLbft(twoStage[2])} lb-ft`;
  }
  const single = clean.match(/^(\d+)\s*Nm$/i);
  if (single) {
    return `${nmToLbft(single[1])} lb-ft`;
  }
  return clean;
}

function setTorqueUnit(unit) {
  torqueUnit = unit;
  localStorage.setItem(UNIT_STORAGE_KEY, unit);
  const nmBtn = document.getElementById("unitNmBtn");
  const lbBtn = document.getElementById("unitLbftBtn");
  const activeCls = "px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition bg-petronas text-obsidian shadow-sm";
  const idleCls = "px-2.5 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition text-slate-300 hover:text-white";
  nmBtn.className = unit === "nm" ? activeCls : idleCls;
  lbBtn.className = unit === "lbft" ? activeCls : idleCls;
  renderApp();
}

// =========================================================================
// RECENT LOOKUPS MANAGEMENT
// =========================================================================
function loadPreferences() {
  const savedBrand = localStorage.getItem(BRAND_STORAGE_KEY);
  if (savedBrand === "smart" || savedBrand === "mb") activeBrand = savedBrand;

  const savedUnit = localStorage.getItem(UNIT_STORAGE_KEY);
  if (savedUnit === "lbft" || savedUnit === "nm") torqueUnit = savedUnit;

  try {
    const mbRecent = JSON.parse(localStorage.getItem(BRAND_CONFIG.mb.recentKey) || "[]");
    if (Array.isArray(mbRecent)) recentLookups.mb = mbRecent.slice(0, 8);
  } catch (e) { recentLookups.mb = []; }

  try {
    const smartRecent = JSON.parse(localStorage.getItem(BRAND_CONFIG.smart.recentKey) || "[]");
    if (Array.isArray(smartRecent)) recentLookups.smart = smartRecent.slice(0, 8);
  } catch (e) { recentLookups.smart = []; }

  seasonalEnabled = localStorage.getItem(SEASONAL_ENABLED_KEY) === "true";
  const savedSeason = localStorage.getItem(SEASONAL_CHOICE_KEY);
  if (savedSeason) seasonalChoice = savedSeason;
}

function recordRecentLookup(code) {
  if (!code || code === lastRecordedSpotlightCode) return;
  lastRecordedSpotlightCode = code;
  const list = recentLookups[activeBrand] || [];
  recentLookups[activeBrand] = [code, ...list.filter(c => c !== code)].slice(0, 8);
  localStorage.setItem(BRAND_CONFIG[activeBrand].recentKey, JSON.stringify(recentLookups[activeBrand]));
  renderRecentLookups();
}

function renderRecentLookups() {
  const row = document.getElementById("recentLookupsRow");
  const container = document.getElementById("recentChips");
  const currentList = getCurrentModels();
  const validCodes = (recentLookups[activeBrand] || []).filter(c => currentList.some(m => m.code === c));

  if (validCodes.length === 0) {
    row.classList.add("hidden");
    container.innerHTML = "";
    return;
  }

  row.classList.remove("hidden");
  container.innerHTML = validCodes.map(c => {
    const m = currentList.find(item => item.code === c);
    return `
      <button onclick="jumpToCode('${escapeHtml(c)}')" title="${m ? escapeHtml(m.name) : escapeHtml(c)}" class="px-2.5 py-1 rounded-lg bg-petronas/10 text-petronas hover:bg-petronas/20 border border-petronas/35 font-mono text-xs font-semibold transition">
        ${escapeHtml(c)}
      </button>
    `;
  }).join("");
}

// =========================================================================
// CORE DATABASE & RENDERING
// =========================================================================
function loadDatabase() {
  let snap = null;
  try {
    snap = JSON.parse(localStorage.getItem(AUTO_SNAPSHOT_KEY) || "null");
  } catch (err) { snap = null; }

  try {
    const savedMb = localStorage.getItem(BRAND_CONFIG.mb.storageKey);
    if (savedMb) {
      const parsedMb = JSON.parse(savedMb);
      if (Array.isArray(parsedMb) && parsedMb.length > 0) modelsData = parsedMb;
    }
  } catch (err) { console.error(err); }
  if (!modelsData.length && snap && Array.isArray(snap.mercedesBenz) && snap.mercedesBenz.length > 0) {
    modelsData = snap.mercedesBenz;
  }
  if (!modelsData.length) modelsData = JSON.parse(JSON.stringify(INITIAL_MODELS));

  try {
    const savedSmart = localStorage.getItem(BRAND_CONFIG.smart.storageKey);
    if (savedSmart) {
      const parsedSmart = JSON.parse(savedSmart);
      if (Array.isArray(parsedSmart) && parsedSmart.length > 0) smartModelsData = parsedSmart;
    }
  } catch (err) { console.error(err); }
  if (!smartModelsData.length && snap && Array.isArray(snap.smart) && snap.smart.length > 0) {
    smartModelsData = snap.smart;
  }
  if (!smartModelsData.length) smartModelsData = JSON.parse(JSON.stringify(INITIAL_SMART_MODELS));

  writeAutoSnapshot();
}

function saveDatabase() {
  try {
    localStorage.setItem(BRAND_CONFIG.mb.storageKey, JSON.stringify(modelsData));
    localStorage.setItem(BRAND_CONFIG.smart.storageKey, JSON.stringify(smartModelsData));
    writeAutoSnapshot();
  } catch (err) { console.error(err); }
}

function showToast(msg) {
  const t = document.getElementById("toastBanner");
  document.getElementById("toastMessage").textContent = msg;
  t.classList.remove("hidden");
  t.classList.add("flex");
  setTimeout(() => { t.classList.remove("flex"); t.classList.add("hidden"); }, 3000);
}

function formatTorqueBadge(torqueStr, type = "alloy", isHero = false) {
  if (!torqueStr || !torqueStr.trim()) {
    return `<span class="px-2 py-0.5 rounded bg-slate-800/90 border border-slate-700 text-slate-400 font-mono text-xs">TBA</span>`;
  }
  const clean = torqueStr.trim();
  const twoStageMatch = clean.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  const unitLabel = torqueUnit === "lbft" ? "lb-ft" : "Nm";

  if (twoStageMatch) {
    const s1 = torqueUnit === "lbft" ? nmToLbft(twoStageMatch[1]) : twoStageMatch[1];
    const s2 = torqueUnit === "lbft" ? nmToLbft(twoStageMatch[2]) : twoStageMatch[2];
    if (isHero) {
      return `
        <div class="inline-flex flex-wrap items-center gap-2 tabular-nums">
          <span class="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold">${s1} ${unitLabel}</span>
          <span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold">${s2} ${unitLabel}</span>
          <span class="text-xs font-mono text-slate-300">1st: ${s1} ${unitLabel} → Final: ${s2} ${unitLabel}</span>
        </div>
      `;
    }
    return `
      <span class="px-2 py-0.5 rounded bg-petronas/15 border border-petronas/40 text-petronas font-mono text-xs font-semibold tabular-nums">
        Alloy: ${s1} then ${s2} ${unitLabel}
      </span>
    `;
  }

  const displayVal = formatTorqueText(clean);
  if (isHero) {
    return `<span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold tabular-nums">${escapeHtml(displayVal)}</span>`;
  }
  const prefix = type === "steel" ? "Steel: " : "Alloy: ";
  return `<span class="px-2 py-0.5 rounded bg-petronas/15 border border-petronas/40 text-petronas font-mono text-xs font-semibold tabular-nums">${prefix}${escapeHtml(displayVal)}</span>`;
}

function escapeHtml(str) {
  return String(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getFilteredModels() {
  const sourceList = getCurrentModels();
  const q = searchQuery.trim().toLowerCase();
  return sourceList.filter(m => {
    if (activeCategory !== "all" && m.category !== activeCategory) return false;
    if (!q) return true;
    if (/^#?\d+(\.\d+)?$/.test(q)) {
      const normalizedCode = m.code.toLowerCase();
      return normalizedCode === q || normalizedCode === q.replace(/^#/, "") || normalizedCode.startsWith(q);
    }
    const haystack = [m.code, `w${m.code}`, m.name, m.years || "", ...(m.aliases || [])].join(" ").toLowerCase();
    return q.split(/\s+/).every(term => haystack.includes(term));
  });
}

function printActiveSpec() {
  window.print();
}

function renderSpotlight(model) {
  const spotlightEl = document.getElementById("spotlightSection");
  if (!model) {
    spotlightEl.classList.add("hidden");
    spotlightEl.innerHTML = "";
    lastRecordedSpotlightCode = null;
    return;
  }

  recordRecentLookup(model.code);
  const hasAnySteel = model.variants.some(v => v.steel && v.steel.trim() !== "");
  const primaryVariant = model.variants[0] || { condition: "Wheel bolt", alloy: "", steel: "" };
  const hubCoverVariant = model.variants.find(v => /hub\s*cover|trim\s*cap/i.test(v.condition));
  const twoStageMatch = (primaryVariant.alloy || "").trim().match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
  const unitLabel = torqueUnit === "lbft" ? "lb-ft" : "Nm";

  const stage1Html = twoStageMatch
    ? `<span class="px-2.5 py-0.5 rounded bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-xs font-bold tabular-nums">${torqueUnit === "lbft" ? nmToLbft(twoStageMatch[1]) : twoStageMatch[1]} ${unitLabel}</span>`
    : formatTorqueBadge(primaryVariant.alloy, "alloy", true);

  const stage2Val = twoStageMatch
    ? `${torqueUnit === "lbft" ? nmToLbft(twoStageMatch[2]) : twoStageMatch[2]} ${unitLabel}`
    : formatTorqueText(primaryVariant.steel || primaryVariant.alloy);

  const stage2Html = `<span class="px-2.5 py-0.5 rounded bg-petronas/15 border border-petronas/50 text-petronas font-mono text-xs font-bold tabular-nums">${escapeHtml(stage2Val)}</span>`;

  const hubCoverHtml = hubCoverVariant
    ? `<span class="font-mono text-xs text-slate-200">${escapeHtml(formatTorqueText(hubCoverVariant.alloy))}</span>`
    : `<span class="font-mono text-xs text-slate-400">Standard OEM cap / bolt spec</span>`;

  const resolvedTheme = getResolvedTheme();
  const ornamentHtml = seasonalEnabled && SEASON_ORNAMENTS[resolvedTheme] ? SEASON_ORNAMENTS[resolvedTheme] : "";
  const bottomPileHtml = seasonalEnabled ? renderSeasonalBottomPile(resolvedTheme, "spotlight") : "";
  const topFrostHtml = seasonalEnabled ? renderSeasonalTopRim(resolvedTheme) : "";
  const spotlightPileHeight = resolvedTheme === "christmas" ? "h-8" : "h-5";
  const spotlightBottomPad = seasonalEnabled ? (resolvedTheme === "christmas" ? "pb-11" : "pb-8") : "pb-5";
  const brandUpper = BRAND_CONFIG[activeBrand].label.toUpperCase();

  spotlightEl.classList.remove("hidden");
  spotlightEl.innerHTML = `
    <div id="spotlightCard" class="seasonal-surface carbon-spotlight border-2 border-slate-200/80 ring-1 ring-slate-100/35 rounded-2xl overflow-visible shadow-2xl transition-all duration-300">
      ${topFrostHtml ? `<div class="seasonal-top-frost h-3.5">${topFrostHtml}</div>` : ""}
      ${ornamentHtml ? `<div class="seasonal-ornament pointer-events-none absolute -top-4 -left-3 w-12 h-12 drop-shadow-lg z-20">${ornamentHtml}</div>` : ""}
      ${bottomPileHtml ? `<div class="seasonal-edge-strip ${spotlightPileHeight}">${bottomPileHtml}</div>` : ""}

      <div id="printHeaderStamp" class="hidden items-center justify-between px-5 py-2 border-b border-gray-400 text-xs font-mono">
        <span>${brandUpper} WHEEL TORQUE REFERENCE</span>
        <span>Printed: ${new Date().toLocaleDateString("en-GB")}</span>
      </div>

      <div class="px-5 py-2.5 bg-slate-900/75 border-b border-slate-700/70 rounded-t-2xl flex items-center justify-center">
        <span class="px-3 py-0.5 rounded-full bg-petronas/15 border border-petronas/45 text-petronas font-mono text-[11px] font-bold uppercase tracking-wider">
          ACTIVE SPEC SHEET — CURRENT MODEL: ${escapeHtml(model.code)} (${escapeHtml(model.name.split(" ")[0])})
        </span>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 sm:p-6 ${spotlightBottomPad} items-center">
        <div class="lg:col-span-4 flex items-center justify-center">
          ${renderSpotlightWheelArtwork(hasAnySteel)}
        </div>

        <div class="lg:col-span-8 space-y-3">
          <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Chassis ${escapeHtml(model.code)} — ${escapeHtml(model.name)} (${escapeHtml(model.years)})
          </h2>

          <div class="rounded-xl border border-slate-700/80 bg-slate-950/60 divide-y divide-slate-800/90 text-xs sm:text-sm">
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Stage 1 (Initial Torque)</span>
              <div class="col-span-7 sm:col-span-8">${stage1Html}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Stage 2 (Final Torque)</span>
              <div class="col-span-7 sm:col-span-8">${stage2Html}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Hub Cover / Trim Cap</span>
              <div class="col-span-7 sm:col-span-8">${hubCoverHtml}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">• Notes</span>
              <span class="col-span-7 sm:col-span-8 text-slate-200 text-xs">Tighten crosswise in star sequence. Clean threads only. Do not oil.</span>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1 no-print">
            <button onclick="printActiveSpec()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-600/80 text-xs font-semibold transition">
              <span>Print Spec Sheet</span>
            </button>
            <button onclick="closeSpotlight()" class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-red-500/15 text-slate-300 hover:text-red-300 border border-slate-700 hover:border-red-500/40 text-xs font-semibold transition">
              <span>Close Spec</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderApp() {
  const currentList = getCurrentModels();
  const filtered = getFilteredModels();
  const gridEl = document.getElementById("modelsGrid");
  const emptyEl = document.getElementById("emptyState");
  document.getElementById("resultCount").textContent = filtered.length;
  document.getElementById("clearSearchBtn").classList.toggle("hidden", !searchQuery);
  document.getElementById("shortcutHint").classList.toggle("hidden", Boolean(searchQuery));

  let spotlightModel = selectedSpotlightCode
    ? currentList.find(m => m.code === selectedSpotlightCode)
    : (filtered.length === 1 ? filtered[0] : null);
  renderSpotlight(spotlightModel);
  renderRecentLookups();

  if (filtered.length === 0) {
    gridEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    document.getElementById("emptyQueryText").textContent = searchQuery;
    return;
  }
  emptyEl.classList.add("hidden");

  const wheelAssets = getWheelAssets();
  const resolvedTheme = getResolvedTheme();
  const cardBottomPileHtml = seasonalEnabled ? renderSeasonalBottomPile(resolvedTheme, "card") : "";
  const cardTopFrostHtml = seasonalEnabled ? renderSeasonalTopRim(resolvedTheme) : "";
  const cardPileHeight = resolvedTheme === "christmas" ? "h-6" : "h-4";
  const cardBottomPad = seasonalEnabled ? (resolvedTheme === "christmas" ? "pb-8" : "pb-6") : "pb-4";

  gridEl.innerHTML = filtered.map(model => {
    const isSelected = spotlightModel?.code === model.code;
    const primary = model.variants[0] || { alloy: "", steel: "" };
    const alloyBadge = formatTorqueBadge(primary.alloy, "alloy", false);
    const steelBadge = primary.steel
      ? `<span class="px-2 py-0.5 rounded bg-slate-800/95 border border-slate-600/70 text-slate-200 font-mono text-xs font-semibold tabular-nums">Steel: ${escapeHtml(formatTorqueText(primary.steel))}</span>`
      : "";

    return `
      <article onclick="selectSpotlight('${escapeHtml(model.code)}')" class="seasonal-surface carbon-panel group cursor-pointer hover:border-petronas/75 border ${isSelected ? 'border-petronas ring-1 ring-petronas/40' : 'border-steelBorder'} rounded-2xl p-4 ${cardBottomPad} flex items-center justify-between gap-3 transition-all duration-200 shadow-lg">
        ${cardTopFrostHtml ? `<div class="seasonal-top-frost h-2.5">${cardTopFrostHtml}</div>` : ""}
        ${cardBottomPileHtml ? `<div class="seasonal-edge-strip ${cardPileHeight}">${cardBottomPileHtml}</div>` : ""}

        <div class="min-w-0 space-y-2">
          <div>
            <h3 class="font-extrabold text-white text-base group-hover:text-petronas transition truncate">Chassis ${escapeHtml(model.code)}</h3>
            <p class="text-xs text-slate-300 truncate">${escapeHtml(model.name)} (${escapeHtml(model.years)})</p>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            ${alloyBadge}
            ${steelBadge}
          </div>
        </div>

        ${renderCardWheelBadge(model, wheelAssets)}
      </article>
    `;
  }).join("");
}

function selectSpotlight(code) {
  selectedSpotlightCode = code;
  renderApp();
  document.getElementById("spotlightSection")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function closeSpotlight() { selectedSpotlightCode = null; renderApp(); }

function populateQuickChips() {
  const chips = BRAND_CONFIG[activeBrand].quickChips;
  document.getElementById("quickChips").innerHTML = chips.map(c => `
    <button onclick="jumpToCode('${escapeHtml(c)}')" class="px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-200 hover:text-petronas border border-slate-700/90 hover:border-petronas/50 font-mono text-xs transition inline-flex items-center gap-1.5">
      <span>${escapeHtml(c)}</span>
      <span class="text-[9px] px-1 rounded bg-slate-800 text-slate-400">WIS</span>
    </button>
  `).join("");
}

function jumpToCode(code) {
  document.getElementById("searchInput").value = code;
  searchQuery = code;
  activeCategory = "all";
  renderCategoryPills();
  selectedSpotlightCode = code;
  renderApp();
}

window.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  loadDatabase();
  applyBrandUI();
  applySeasonalTheme();
  setTorqueUnit(torqueUnit);

  document.getElementById("brandMbBtn").addEventListener("click", () => switchBrand("mb"));
  document.getElementById("brandSmartBtn").addEventListener("click", () => switchBrand("smart"));

  const focusSearch = () => {
    const sInput = document.getElementById("searchInput");
    sInput.focus();
    sInput.select();
  };
  document.getElementById("focusSearchBtn")?.addEventListener("click", focusSearch);

  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === "/" && activeTag !== "INPUT" && activeTag !== "TEXTAREA" && activeTag !== "SELECT") {
      e.preventDefault();
      focusSearch();
    } else if (e.key === "Escape") {
      document.getElementById("settingsDropdown").classList.add("hidden");
      document.getElementById("seasonalDropdown").classList.add("hidden");
    }
  });

  document.getElementById("unitNmBtn").addEventListener("click", () => setTorqueUnit("nm"));
  document.getElementById("unitLbftBtn").addEventListener("click", () => setTorqueUnit("lbft"));

  const seasonalDropdown = document.getElementById("seasonalDropdown");
  document.getElementById("seasonalToggleBtn").addEventListener("click", () => {
    seasonalEnabled = !seasonalEnabled;
    localStorage.setItem(SEASONAL_ENABLED_KEY, String(seasonalEnabled));
    applySeasonalTheme();
    showToast(seasonalEnabled ? `Theme: ${SEASON_LABELS[getResolvedTheme()]}` : "Theme: Petronas Carbon F1");
  });

  document.getElementById("seasonalPickerBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    document.getElementById("settingsDropdown").classList.add("hidden");
    seasonalDropdown.classList.toggle("hidden");
  });

  document.querySelectorAll(".season-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.season;
      if (val === "off") {
        seasonalEnabled = false;
      } else {
        seasonalEnabled = true;
        seasonalChoice = val;
        localStorage.setItem(SEASONAL_CHOICE_KEY, seasonalChoice);
      }
      localStorage.setItem(SEASONAL_ENABLED_KEY, String(seasonalEnabled));
      applySeasonalTheme();
      seasonalDropdown.classList.add("hidden");
    });
  });

  document.getElementById("clearRecentBtn").addEventListener("click", () => {
    recentLookups[activeBrand] = [];
    lastRecordedSpotlightCode = null;
    localStorage.removeItem(BRAND_CONFIG[activeBrand].recentKey);
    renderRecentLookups();
  });

  const cogBtn = document.getElementById("settingsCogBtn");
  const dropdown = document.getElementById("settingsDropdown");
  cogBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    seasonalDropdown.classList.add("hidden");
    dropdown.classList.toggle("hidden");
  });
  window.addEventListener("click", () => {
    dropdown.classList.add("hidden");
    seasonalDropdown.classList.add("hidden");
  });

  document.getElementById("menuExportBtn").addEventListener("click", () => {
    const payload = buildCombinedBackupPayload();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(payload, null, 2));
    const dl = document.createElement("a");
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", "wheel_torque_combined_backup.json");
    document.body.appendChild(dl);
    dl.click();
    dl.remove();
    showToast("Combined Mercedes-Benz & smart backup exported");
  });

  document.getElementById("importFileJson").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = function(evt) {
      try {
        const imported = JSON.parse(evt.target.result);
        if (imported && typeof imported === "object" && !Array.isArray(imported)) {
          const mbList = Array.isArray(imported.mercedesBenz) ? imported.mercedesBenz : (Array.isArray(imported.mb) ? imported.mb : null);
          const smartList = Array.isArray(imported.smart) ? imported.smart : null;
          if (mbList && mbList.length > 0) modelsData = mbList;
          if (smartList && smartList.length > 0) smartModelsData = smartList;
          if ((mbList && mbList.length > 0) || (smartList && smartList.length > 0)) {
            saveDatabase();
            renderApp();
            showToast("Combined backup imported");
          } else {
            alert("Invalid combined JSON structure.");
          }
        } else if (Array.isArray(imported) && imported.length > 0) {
          if (activeBrand === "smart") {
            smartModelsData = imported;
          } else {
            modelsData = imported;
          }
          saveDatabase();
          renderApp();
          showToast(`${BRAND_CONFIG[activeBrand].label} list imported`);
        } else {
          alert("Invalid JSON format.");
        }
      } catch (err) {
        alert("Error parsing JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("menuResetBtn").addEventListener("click", () => {
    if (confirm(`Reset stored ${BRAND_CONFIG[activeBrand].label} database to defaults?`)) {
      localStorage.removeItem(BRAND_CONFIG[activeBrand].storageKey);
      if (activeBrand === "smart") {
        smartModelsData = JSON.parse(JSON.stringify(INITIAL_SMART_MODELS));
      } else {
        modelsData = JSON.parse(JSON.stringify(INITIAL_MODELS));
      }
      saveDatabase();
      renderApp();
      showToast("Reset to defaults");
    }
  });

  document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value; selectedSpotlightCode = null; renderApp(); });
  document.getElementById("clearSearchBtn").addEventListener("click", () => { document.getElementById("searchInput").value = ""; searchQuery = ""; renderApp(); });
  document.getElementById("emptyResetBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    searchQuery = "";
    activeCategory = "all";
    renderCategoryPills();
    renderApp();
  });
});
