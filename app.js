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
  <svg style="display:none" viewBox="0 0 64 64" class="w-8 h-8 text-petronas" fill="none" stroke="currentColor" stroke-width="2.6">
    <circle cx="32" cy="32" r="27" />
    <path d="M32 7 L32 32 L53.6 44.5 M32 32 L10.4 44.5" stroke-linecap="round" stroke-linejoin="round" />
  </svg>
`;

const SMART_HEADER_EMBLEM = `
  <img src="${IMAGE_ASSETS.logos.smart}" alt="smart Logo" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'" />
  <span style="display:none" class="font-mono text-xs font-extrabold text-petronas tracking-tight">smart</span>
`;

function renderCornerBrandBadge(size = "sm") {
  const isSmart = activeBrand === "smart";
  const boxCls = size === "lg"
    ? "w-7 h-7 rounded-full bg-slate-950 border border-petronas/70 flex items-center justify-center shadow-md"
    : "w-5 h-5 rounded-full bg-slate-950 border border-petronas/70 flex items-center justify-center shadow-sm";

  if (isSmart) {
    return `
      <span class="pointer-events-none absolute -bottom-1 -right-1 ${boxCls}" aria-hidden="true">
        <img src="${IMAGE_ASSETS.logos.smart}" alt="" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='inline'" />
        <span style="display:none" class="font-mono text-[8px] font-black text-petronas leading-none">s</span>
      </span>
    `;
  }

  return `
    <span class="pointer-events-none absolute -bottom-1 -right-1 ${boxCls}" aria-hidden="true">
      <img src="${IMAGE_ASSETS.logos.mb}" alt="" class="w-full h-full object-contain rounded-full" onerror="this.style.display='none';this.nextElementSibling.style.display='block'" />
      <svg style="display:none" viewBox="0 0 64 64" class="w-3.5 h-3.5 text-petronas" fill="none" stroke="currentColor" stroke-width="3">
        <circle cx="32" cy="32" r="27" />
        <path d="M32 7 L32 32 L53.6 44.5 M32 32 L10.4 44.5" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </span>
  `;
}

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
  const badge = renderCornerBrandBadge("lg");

  if (hasSteel) {
    return `
      <div class="flex items-center justify-center gap-3 py-2 px-1 min-h-[155px]">
        <div class="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
          <img
            src="${w.steelSrc}"
            alt="${w.steelAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
          ${badge}
        </div>
        <div class="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
          <img
            src="${w.alloySrc}"
            alt="${w.alloyAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
          ${badge}
        </div>
      </div>
    `;
  }

  return `
    <div class="flex items-center justify-center py-2 px-1 min-h-[155px]">
      <div class="relative w-36 h-36 sm:w-40 sm:h-40 shrink-0">
        <img
          src="${w.alloySrc}"
          alt="${w.alloyAlt}"
          class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
          onerror="this.style.display='none'"
        />
        ${badge}
      </div>
    </div>
  `;
}

function renderCardWheelBadge(model, wheelAssets) {
  const hasSteel = Array.isArray(model.variants) && model.variants.some(v => v.steel && v.steel.trim() !== "");
  const badge = renderCornerBrandBadge("sm");

  if (hasSteel) {
    return `
      <div class="flex items-center gap-1.5 shrink-0">
        <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
          <img
            src="${wheelAssets.steelSrc}"
            alt="${wheelAssets.steelAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
          ${badge}
        </div>
        <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
          <img
            src="${wheelAssets.alloySrc}"
            alt="${wheelAssets.alloyAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
          ${badge}
        </div>
      </div>
    `;
  }

  return `
    <div class="relative w-12 h-12 sm:w-14 sm:h-14 shrink-0">
      <img
        src="${wheelAssets.alloySrc}"
        alt="${wheelAssets.alloyAlt}"
        class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
        onerror="this.style.display='none'"
      />
      ${badge}
    </div>
  `;
}
