// =========================================================================
// IMAGE FOLDERS & ASSET PATHS (CASE-SENSITIVE ON GITHUB PAGES)
// =========================================================================
const ASSET_FOLDERS = {
  wheels: "Images/wheels",
  logos: "Images/logos",
  cars: "Images/vehicles"
};
// Vehicle photos: Images/vehicles/<code>-alloy.<ext> and Images/vehicles/<code>-steel.<ext>
// (code in lower case, "/" and "#" turned into "-" or removed, e.g. 450.3/4 -> 450.3-4-alloy.webp)
// The steel photo is only needed for models that have a steel torque value.
const CAR_IMAGE_EXT = "webp";
const CAR_FOCUS_Y = "57%";   // how far down a tall photo to centre the crop (0% top, 100% bottom)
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
// BRAND EMBLEMS, GHOST WATERMARKS & WHEEL ARTWORK CONFIGURATION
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
function renderGhostBrandWatermark(variant = "card") {
  if (activeBrand === "smart") {
    if (variant === "spotlight") {
      return `
        <div class="pointer-events-none absolute inset-y-0 right-4 flex items-center opacity-[0.06] select-none z-0" aria-hidden="true">
          <span class="font-mono text-7xl sm:text-8xl font-black tracking-tighter text-white">smart</span>
        </div>
      `;
    }
    return `
      <div class="pointer-events-none absolute -right-1 -bottom-2 opacity-[0.06] select-none z-0" aria-hidden="true">
        <span class="font-mono text-4xl font-black tracking-tighter text-white">smart</span>
      </div>
    `;
  }
  const starSvg = `
    <svg viewBox="0 0 64 64" class="w-full h-full text-slate-200" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="32" cy="32" r="28" />
      <circle cx="32" cy="32" r="25.5" stroke-width="0.8" opacity="0.6" />
      <path d="M32 4.5 L35.2 28.5 L55.8 45.8 L32 34.8 L8.2 45.8 L28.8 28.5 Z" fill="currentColor" fill-opacity="0.22" stroke-linejoin="round" />
    </svg>
  `;
  if (variant === "spotlight") {
    return `
      <div class="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-0" aria-hidden="true">
        <div class="absolute -left-6 top-1/2 -translate-y-1/2 w-44 h-44 sm:w-52 sm:h-52 opacity-[0.07]">
          ${starSvg}
        </div>
        <div class="absolute -right-6 top-1/2 -translate-y-1/2 w-44 h-44 sm:w-52 sm:h-52 opacity-[0.07]">
          ${starSvg}
        </div>
      </div>
    `;
  }
  return `
    <div class="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl z-0" aria-hidden="true">
      <div class="absolute -right-4 -bottom-4 w-24 h-24 opacity-[0.07]">
        ${starSvg}
      </div>
    </div>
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
function carImageBase(code) {
  return String(code).toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-+|-+$/g, "");
}

function carImageSrc(code, wheel) {
  return `${ASSET_FOLDERS.cars}/${carImageBase(code)}-${wheel}.${CAR_IMAGE_EXT}`;
}

let spotWheel = "alloy";

// Photos a model needs: one set (alloy + optional steel) normally, or one set per
// variant that has a `photo` tag (e.g. 463 gen1 / gen2 -> 463-gen1-alloy.webp ...).
function vehiclePhotoSets(model) {
  const hub = v => /hub\s*cover|trim\s*cap/i.test(v.condition);
  const vs = model.variants.filter(v => !hub(v));
  const tagged = vs.filter(v => v.photo);
  if (!tagged.length) return [{ photo: "", label: "", steel: vs.some(v => (v.steel || "").trim()) }];
  const seen = new Set(), sets = [];
  tagged.forEach(v => {
    if (seen.has(v.photo)) return;
    seen.add(v.photo);
    sets.push({ photo: v.photo, label: v.condition.replace(/\s*\(.*\)\s*$/, ""), steel: !!(v.steel || "").trim() });
  });
  return sets;
}

function renderVehicleStage(model, hasSteel) {
  const alt = escapeHtml(model.name);
  const sets = vehiclePhotoSets(model);
  const multi = sets.length > 1 || sets[0].photo;
  const anySteel = sets.some(s => s.steel);
  let imgs = "";
  sets.forEach((s, i) => {
    const lab = escapeHtml(s.label);
    ["alloy", "steel"].forEach(w => {
      if (w === "steel" && !s.steel) return;
      const key = s.photo ? `${s.photo}-${w}` : w;
      const first = i === 0 && w === "alloy";
      imgs += `<img class="vehicle-img${first ? " is-on" : ""}" data-key="${key}" data-wheel="${w}" data-photo="${s.photo}" data-label="${lab}" src="${carImageSrc(model.code, key)}" alt="${alt}${lab ? " " + lab : ""} with ${w} wheels" decoding="async" fetchpriority="${first ? "high" : "low"}" onerror="vehicleImgFailed(this)" />`;
    });
  });
  const showTag = anySteel || multi;
  return `
    <div class="vehicle-stage" data-has-steel="${anySteel ? "1" : "0"}">
      <div class="vehicle-frame" style="--car-focus:${CAR_FOCUS_Y}">
        ${imgs}
        ${showTag ? `<span class="vehicle-tag print-tag" aria-live="polite">Alloy wheels</span>` : ""}
      </div>
      ${showTag ? `<p class="vehicle-hint no-print">${multi ? "Hover or tap a generation or wheel row to preview the vehicle" : "Hover or tap the Alloy / Steel rows to preview the wheels"}</p>` : ""}
    </div>
    <div class="legacy-wheels hidden">${renderSpotlightWheelArtwork(hasSteel)}</div>`;
}

function vehicleImgFailed(img) {
  const col = img.closest(".vehicle-col");
  if (!col) return;
  const card = document.getElementById("spotlightCard");
  const key = img.dataset.key;
  const isPrimary = img.dataset.wheel === "alloy" && !col.querySelector(".vehicle-img[data-wheel=\"alloy\"]:not([data-key=\"" + key + "\"])") ;
  const dropRows = () => card && card.querySelectorAll(".wheel-row").forEach(r => {
    if (r.dataset.wheel === img.dataset.wheel && (r.dataset.photo || "") === (img.dataset.photo || "")) r.classList.remove("wheel-row", "active");
  });
  if (img.dataset.wheel === "steel" || !isPrimary) {
    img.remove();
    dropRows();
    if (!col.querySelector(".vehicle-img[data-wheel=\"steel\"]") && !img.dataset.photo) {
      col.querySelector(".vehicle-tag")?.remove();
      col.querySelector(".vehicle-hint")?.remove();
      card && card.querySelectorAll(".wheel-row").forEach(r => r.classList.remove("wheel-row", "active"));
    }
    return;
  }
  col.querySelector(".vehicle-stage")?.classList.add("hidden");
  col.querySelector(".legacy-wheels")?.classList.remove("hidden");
  card && card.querySelectorAll(".wheel-row").forEach(r => r.classList.remove("wheel-row", "active"));
}

let vehicleWanted = "alloy";
let spotPhoto = "";
let vehicleWantedPhoto = "";

function showVehicleWheel(wheel, sticky, photo) {
  const card = document.getElementById("spotlightCard");
  if (!card) return;
  if (photo === undefined) photo = spotPhoto;
  const find = (w, p) => card.querySelector(`.vehicle-img[data-wheel="${w}"][data-photo="${p}"]`);
  let img = find(wheel, photo);
  if (!img && wheel === "steel") { wheel = "alloy"; img = find(wheel, photo); }
  if (!img) return;
  if (sticky) { spotWheel = wheel; spotPhoto = photo; }
  vehicleWanted = wheel;
  vehicleWantedPhoto = photo;
  card.querySelectorAll(".wheel-row").forEach(r => r.classList.toggle("active", r.dataset.wheel === spotWheel && (r.dataset.photo || "") === spotPhoto));
  const tag = card.querySelector(".vehicle-tag");
  const name = (img.dataset.label ? img.dataset.label + " \u00b7 " : "") + (wheel === "steel" ? "Steel wheels" : "Alloy wheels");
  const stage = card.querySelector(".vehicle-stage");
  if (!img.complete || !img.naturalWidth) {
    // photo still downloading: keep the current photo on screen instead of fading to black
    if (tag) tag.textContent = name + " \u2013 loading\u2026";
    stage?.classList.add("is-loading");
    img.addEventListener("load", () => { if (vehicleWanted === wheel && vehicleWantedPhoto === photo) showVehicleWheel(wheel, false, photo); }, { once: true });
    return;
  }
  stage?.classList.remove("is-loading");
  card.querySelectorAll(".vehicle-img").forEach(i => i.classList.toggle("is-on", i === img));
  if (tag) tag.textContent = name;
}

function renderSpotlightWheelArtwork(hasSteel) {
  const w = getWheelAssets();
  if (hasSteel) {
    return `
      <div class="flex items-center justify-center gap-3 py-2 px-1 min-h-[155px]">
        <div class="legacy-steel relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
          <img
            src="${w.steelSrc}"
            alt="${w.steelAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
        </div>
        <div class="relative w-32 h-32 sm:w-36 sm:h-36 shrink-0">
          <img
            src="${w.alloySrc}"
            alt="${w.alloyAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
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
      </div>
    </div>
  `;
}
function renderCardWheelBadge(model, wheelAssets) {
  const hasSteel = Array.isArray(model.variants) && model.variants.some(v => v.steel && v.steel.trim() !== "");
  if (hasSteel) {
    return `
      <div class="relative z-10 flex items-center gap-1.5 shrink-0">
        <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
          <img
            src="${wheelAssets.steelSrc}"
            alt="${wheelAssets.steelAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
        </div>
        <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0">
          <img
            src="${wheelAssets.alloySrc}"
            alt="${wheelAssets.alloyAlt}"
            class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
            onerror="this.style.display='none'"
          />
        </div>
      </div>
    `;
  }
  return `
    <div class="relative z-10 w-12 h-12 sm:w-14 sm:h-14 shrink-0">
      <img
        src="${wheelAssets.alloySrc}"
        alt="${wheelAssets.alloyAlt}"
        class="w-full h-full object-contain rounded-full border border-petronas/40 bg-slate-900/80"
        onerror="this.style.display='none'"
      />
    </div>
  `;
}
const BRAND_CONFIG = {
  mb: {
    label: "Mercedes-Benz",
    titleHtml: `MERCEDES-BENZ <span class="text-petronas">WHEEL TORQUE</span>`,
    subtitle: "Passenger Vehicle Fastener Reference",
    badgeText: "WIS FASTENER REFERENCE • R.H VERIFIED",
    footerStamp: "WIS WHEEL TORQUE TABLE v6.6",
    storageKey: "mb_wheel_torque_dualwheel_v7",
    recentKey: "mb_wheel_torque_recent_v1",
    searchPlaceholder: "Type exact model code (e.g. 177, 205, 447, 638), model name, or year…",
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
    footerStamp: "SMART WHEEL TORQUE TABLE v6.6",
    storageKey: "smart_wheel_torque_v4",
    recentKey: "smart_wheel_torque_recent_v1",
    searchPlaceholder: "Type smart model code (e.g. HX11, HC11, HY11, #1, #3, #5, 450.3/4, 453)…",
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
const AUTO_SNAPSHOT_KEY = "wheel_torque_auto_snapshot_v5";
let activeBrand = "mb";
let modelsData = [];
let smartModelsData = [];
let activeBody = null;
let activeSeries = null;
let showAll = false;
let navRestoring = false;
let navCurKey = "";
let activeGroup = null;
let searchQuery = "";
let selectedSpotlightCode = null;
let lastRecordedSpotlightCode = null;
let torqueUnit = "nm";
let recentLookups = { mb: [], smart: [] };
function getCurrentModels() {
  const list = activeBrand === "smart" ? smartModelsData : modelsData;
  return typeof HIDDEN_CODES !== "undefined" ? list.filter(m => !HIDDEN_CODES.includes(m.code)) : list;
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
function updateSearchPlaceholder() {
  const input = document.getElementById("searchInput");
  if (!input) return;
  const small = window.matchMedia("(max-width: 640px)").matches;
  input.placeholder = small
    ? (activeBrand === "smart" ? "Search smart model…" : "Search model or code…")
    : BRAND_CONFIG[activeBrand].searchPlaceholder;
}
window.matchMedia("(max-width: 640px)").addEventListener("change", updateSearchPlaceholder);
function applyBrandUI() {
  const cfg = BRAND_CONFIG[activeBrand];
  document.title = `${cfg.label} Wheel Torque Specification Lookup`;
  document.getElementById("headerTitle").innerHTML = cfg.titleHtml;
  document.getElementById("headerSubtitle").textContent = cfg.subtitle;
  document.getElementById("verifiedBadge").innerHTML = `<span class="w-1.5 h-1.5 rounded-full bg-petronas"></span><span>${escapeHtml(cfg.badgeText)}</span>`;
  document.getElementById("footerStamp").textContent = cfg.footerStamp;
  updateSearchPlaceholder();
  document.getElementById("brandHeaderEmblem").innerHTML = activeBrand === "smart" ? SMART_HEADER_EMBLEM : MB_HEADER_EMBLEM;
  const mbBtn = document.getElementById("brandMbBtn");
  const smartBtn = document.getElementById("brandSmartBtn");
  const activeCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition bg-petronas text-obsidian shadow-sm";
  const idleCls = "px-3 py-1 rounded-full font-mono text-[11px] sm:text-xs font-bold transition text-slate-300 hover:text-white";
  mbBtn.className = activeBrand === "mb" ? activeCls : idleCls;
  smartBtn.className = activeBrand === "smart" ? activeCls : idleCls;
  renderBrowsePills();
  populateQuickChips();
}

// =========================================================================
// BACK BUTTON SUPPORT  (browser history keeps each step of the browser)
// =========================================================================
function navSnap() {
  return { b: activeBrand, body: activeBody, series: activeSeries, all: showAll, group: activeGroup, spot: selectedSpotlightCode, q: searchQuery };
}
function navPush() {
  if (navRestoring) return;
  const snap = navSnap();
  const key = JSON.stringify(snap);
  if (key === navCurKey) return;
  try { history.pushState(snap, ""); navCurKey = key; } catch (err) { /* history not available */ }
}
function navRemember() {
  if (navRestoring) return;
  const snap = navSnap();
  try { history.replaceState(snap, ""); navCurKey = JSON.stringify(snap); } catch (err) { /* ignore */ }
}
function navRestore(s) {
  if (!s || typeof s !== "object") return;
  navRestoring = true;
  try {
    if (s.b && s.b !== activeBrand) switchBrand(s.b);
    activeBody = s.body || null;
    activeSeries = s.series || null;
    showAll = !!s.all;
    activeGroup = s.group || null;
    searchQuery = s.q || "";
    selectedSpotlightCode = s.spot || null;
    document.getElementById("searchInput").value = searchQuery;
    renderApp();
    navCurKey = JSON.stringify(navSnap());
  } finally { navRestoring = false; }
}
window.addEventListener("popstate", e => navRestore(e.state));
function switchBrand(brand) {
  if (brand !== "mb" && brand !== "smart") return;
  activeBrand = brand;
  localStorage.setItem(BRAND_STORAGE_KEY, brand);
  activeBody = null;
  activeSeries = null;
  showAll = false;
  activeGroup = null;
  searchQuery = "";
  selectedSpotlightCode = null;
  lastRecordedSpotlightCode = null;
  document.getElementById("searchInput").value = "";
  applyBrandUI();
  renderApp();
  navPush();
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
      <button type="button" onclick="jumpToCode('${escapeHtml(c)}')" title="${m ? escapeHtml(m.name) : escapeHtml(c)}" class="px-2.5 py-1 rounded-lg bg-petronas/10 text-petronas hover:bg-petronas/20 border border-petronas/35 font-mono text-xs font-semibold transition">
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
        Alloy: <span class="text-amber-300">${s1}</span> then ${s2} ${unitLabel}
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
function printActiveSpec() {
  showVehicleWheel(spotWheel, false);
  window.print();
}
window.addEventListener("beforeprint", () => showVehicleWheel(spotWheel, false));
function renderSpotlight(model) {
  if (model && renderSpotlight.lastCode !== model.code) { spotWheel = "alloy"; spotPhoto = (vehiclePhotoSets(model)[0] || {}).photo || ""; renderSpotlight.lastCode = model.code; }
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
  const unitLabel = torqueUnit === "lbft" ? "lb-ft" : "Nm";
  const hubCoverHtml = hubCoverVariant
    ? `<span class="font-mono text-base sm:text-lg font-bold text-slate-100">${escapeHtml(formatTorqueText(hubCoverVariant.alloy))}</span>`
    : `<span class="font-mono text-xs sm:text-sm text-slate-400">Standard OEM cap / bolt spec</span>`;
  const tRow = (label, html, wheel, photo) => `
            <div class="grid grid-cols-12 items-center px-3.5 py-3 gap-2${wheel ? " wheel-row" : ""}"${wheel ? ` data-wheel="${wheel}" data-photo="${photo || ""}"` : ""}>
              <span class="col-span-5 sm:col-span-4 text-slate-300 font-mono text-xs sm:text-sm leading-snug">${label}</span>
              <div class="col-span-7 sm:col-span-8">${html}</div>
            </div>`;
  const conv = n => (torqueUnit === "lbft" ? nmToLbft(n) : n);
  const chipAmber = n => `<span class="torque-chip inline-block px-3.5 py-1 rounded-lg bg-amber-500/15 border border-amber-400/50 text-amber-300 font-mono text-xl sm:text-3xl font-extrabold tabular-nums leading-tight">${conv(n)} ${unitLabel}</span>`;
  const chipTeal = txt => `<span class="torque-chip inline-block px-3.5 py-1 rounded-lg bg-petronas/15 border border-petronas/55 text-petronas font-mono text-xl sm:text-3xl font-extrabold tabular-nums leading-tight">${escapeHtml(txt)}</span>`;
  const wheelRows = (label, raw, photo) => {
    const t = (raw || "").trim();
    const two = t.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
    const w = label.startsWith("Steel") ? "steel" : "alloy";
    if (two && two[1] !== two[2]) return tRow(`${label} \u2013 Stage 1 (Initial)`, chipAmber(two[1]), w, photo) + tRow(`${label} \u2013 Stage 2 (Final)`, chipTeal(`${conv(two[2])} ${unitLabel}`), w, photo);
    if (two) return tRow(label, chipTeal(`${conv(two[2])} ${unitLabel}`), w, photo);
    return tRow(label, t ? chipTeal(formatTorqueText(t)) : formatTorqueBadge("", "alloy", false), w, photo);
  };
  const plainRows = v => {
    const t = (v.alloy || "").trim();
    const two = t.match(/^(\d+)\s*then\s*(\d+)\s*Nm$/i);
    const pw = v.photo ? "alloy" : undefined;
    if (two && two[1] !== two[2]) return tRow("Stage 1 (Initial Torque)", chipAmber(two[1]), pw, v.photo) + tRow("Stage 2 (Final Torque)", chipTeal(`${conv(two[2])} ${unitLabel}`), pw, v.photo);
    // single torque (or both stages the same): show one row only
    if (two) return tRow("Torque", chipTeal(`${conv(two[2])} ${unitLabel}`), pw, v.photo);
    return tRow("Torque", t ? chipTeal(formatTorqueText(t)) : formatTorqueBadge("", "alloy", false), pw, v.photo);
  };
  const rowsFor = v => (v.steel || "").trim()
    ? wheelRows("Alloy wheel", v.alloy, v.photo) + wheelRows("Steel wheel", v.steel, v.photo)
    : plainRows(v);
  const condVariants = model.variants.filter(v => v !== hubCoverVariant);
  const showConditions = (model.showVariants || SHOWVAR_BY_CODE[model.code]) && condVariants.length > 1;
  const torqueRowsHtml = showConditions
    ? condVariants.map(v => `
            <div class="px-3.5 py-2.5 bg-petronas/10 text-petronas font-mono text-xs sm:text-sm font-bold${v.photo ? " gen-head" : ""}"${v.photo ? ` data-photo="${v.photo}"` : ""}>When: ${escapeHtml(v.condition)}</div>` + rowsFor(v)).join("")
    : rowsFor(primaryVariant);
  const brandUpper = BRAND_CONFIG[activeBrand].label.toUpperCase();
  spotlightEl.classList.remove("hidden");
  spotlightEl.innerHTML = `
    <div id="spotlightCard" class="carbon-spotlight border-2 border-petronas/70 ring-1 ring-petronas/25 rounded-2xl overflow-visible shadow-2xl transition-all duration-300">
      ${renderGhostBrandWatermark("spotlight")}
      <div id="printHeaderStamp" class="relative z-10 hidden items-center justify-between px-5 py-2 border-b border-gray-400 text-xs font-mono">
        <span>${brandUpper} WHEEL TORQUE REFERENCE</span>
        <span>Printed: ${new Date().toLocaleDateString("en-GB")}</span>
      </div>
      <div class="spec-label-wrap absolute left-1/2 -translate-x-1/2 -top-3 z-30 no-print">
        <span class="px-3.5 py-0.5 rounded-full bg-obsidian border border-petronas/70 text-petronas font-mono text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shadow-lg">
          ACTIVE SPEC SHEET — CURRENT MODEL: ${escapeHtml(model.code)} (${escapeHtml(model.name.split(" ")[0])})
        </span>
      </div>
      <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 p-5 sm:p-6 pt-8 sm:pt-9 pb-5 items-center">
        <div class="vehicle-col lg:col-span-5 flex flex-col items-center justify-center">
          ${renderVehicleStage(model, hasAnySteel)}
        </div>
        <div class="lg:col-span-7 space-y-3">
          <h2 class="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
            Model ${escapeHtml(model.code)} — ${escapeHtml(model.name)} (${escapeHtml(model.years)}) ${fuelBadge(model, true)}
          </h2>
          <div class="rounded-xl border border-slate-700/80 bg-slate-950/60 divide-y divide-slate-800/90 text-xs sm:text-sm">
            ${torqueRowsHtml}
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">Hub Cover / Trim Cap</span>
              <div class="col-span-7 sm:col-span-8">${hubCoverHtml}</div>
            </div>
            <div class="grid grid-cols-12 items-center px-3.5 py-2 gap-2">
              <span class="col-span-5 sm:col-span-4 text-slate-400 font-mono text-xs">Notes</span>
              <span class="col-span-7 sm:col-span-8 text-slate-200 text-xs">Tighten crosswise in star sequence. Clean threads only. Do not oil.</span>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-2.5 pt-1 no-print">
            <button type="button" onclick="printActiveSpec()" class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 border border-slate-600/80 text-xs font-semibold transition">
              <span>Print Spec Sheet</span>
            </button>
            <button type="button" onclick="closeSpotlight()" class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-slate-900/90 hover:bg-red-500/15 text-slate-300 hover:text-red-300 border border-slate-700 hover:border-red-500/40 text-xs font-semibold transition">
              <span>Close Spec</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  `;
  showVehicleWheel(spotWheel, false);
}
// =========================================================================
// BROWSER  (body type pills -> series pills -> generations)
// =========================================================================
const SERIES_BY_CODE = {};
const BODIES_BY_CODE = {};
const FUEL_BY_CODE = {};
const SHOWVAR_BY_CODE = {};
[...INITIAL_MODELS, ...INITIAL_SMART_MODELS].forEach(m => {
  if (m.series) SERIES_BY_CODE[m.code] = m.series;
  if (m.bodies) BODIES_BY_CODE[m.code] = m.bodies;
  if (m.fuel) FUEL_BY_CODE[m.code] = m.fuel;
  if (m.showVariants) SHOWVAR_BY_CODE[m.code] = true;
});

function getSeries(model) {
  return model.series || SERIES_BY_CODE[model.code] || "Other";
}

function getBodies(model) {
  const b = model.bodies || BODIES_BY_CODE[model.code];
  return Array.isArray(b) && b.length ? b : ["Other"];
}

const FUEL_LABELS = { "ev": "EV", "hybrid": "Hybrid", "ev-option": "EV version" };

function getFuel(model) {
  return model.fuel || FUEL_BY_CODE[model.code] || "";
}

function fuelBadge(model, large) {
  const f = getFuel(model);
  if (!FUEL_LABELS[f]) return "";
  const bolt = f === "hybrid" ? "" : "\u26A1 ";
  return `<span class="fuel-badge fuel-${f}${large ? " lg" : ""}" title="${f === "ev-option" ? "This model also covers an electric version" : f === "ev" ? "Fully electric" : "Hybrid"}">${bolt}${FUEL_LABELS[f]}</span>`;
}

function startYear(model) {
  const hit = /\d{4}/.exec(model.years || "");
  return hit ? Number(hit[0]) : 9999;
}

function orderIndex(list, name) {
  const i = list.indexOf(name);
  return i < 0 ? 999 : i;
}

function tally(models, pick) {
  const counts = new Map();
  models.forEach(m => [].concat(pick(m)).forEach(k => counts.set(k, (counts.get(k) || 0) + 1)));
  return counts;
}

function getBodyList() {
  const counts = tally(getCurrentModels(), getBodies);
  return [...counts.keys()]
    .sort((x, y) => orderIndex(BODY_ORDER, x) - orderIndex(BODY_ORDER, y) || x.localeCompare(y))
    .map(name => ({ name, count: counts.get(name) }));
}

function getSeriesList(body) {
  const order = activeBrand === "smart" ? SERIES_ORDER_SMART : SERIES_ORDER_MB;
  const counts = tally(getCurrentModels().filter(m => getBodies(m).includes(body)), getSeries);
  return [...counts.keys()]
    .sort((x, y) => orderIndex(order, x) - orderIndex(order, y) || x.localeCompare(y))
    .map(name => ({ name, count: counts.get(name) }));
}

const GROUP_BY_SERIES = {};
SERIES_GROUPS.forEach(g => g.series.forEach(s => { GROUP_BY_SERIES[s] = g.name; }));

function getGroupName(model) {
  const s = getSeries(model);
  return activeBrand === "smart" ? s : (GROUP_BY_SERIES[s] || "Other");
}

function getGroupOrder() {
  return activeBrand === "smart" ? SERIES_ORDER_SMART : SERIES_GROUPS.map(g => g.name);
}

function getGroupList() {
  const counts = tally(getCurrentModels(), getGroupName);
  const order = getGroupOrder();
  return [...counts.keys()]
    .sort((x, y) => orderIndex(order, x) - orderIndex(order, y) || x.localeCompare(y))
    .map(name => ({ name, count: counts.get(name) }));
}

function getPopularModels() {
  const codes = BRAND_CONFIG[activeBrand].quickChips || [];
  const cur = getCurrentModels();
  return codes.map(c => cur.find(m => m.code === c)).filter(Boolean);
}

function getAllModels() {
  const gOrder = getGroupOrder();
  const sOrder = activeBrand === "smart" ? SERIES_ORDER_SMART : SERIES_ORDER_MB;
  return [...getCurrentModels()].sort((x, y) =>
    orderIndex(gOrder, getGroupName(x)) - orderIndex(gOrder, getGroupName(y)) ||
    orderIndex(sOrder, getSeries(x)) - orderIndex(sOrder, getSeries(y)) ||
    startYear(x) - startYear(y) ||
    String(x.code).localeCompare(String(y.code), undefined, { numeric: true }));
}

function getSeriesModels(series, body) {
  return getCurrentModels()
    .filter(m => getSeries(m) === series && (!body || getBodies(m).includes(body)))
    .sort((x, y) => startYear(x) - startYear(y) || String(x.code).localeCompare(String(y.code), undefined, { numeric: true }));
}

function pillHtml(kind, name, count, on, extra = "") {
  return `<button type="button" data-${kind}="${escapeHtml(name)}" aria-pressed="${on}" class="series-pill ${extra}${on ? " active" : ""}"><span>${escapeHtml(name)}</span><span class="series-count">${count}</span></button>`;
}

function renderBrowsePills() {
  const bodyEl = document.getElementById("bodyPills");
  const rowEl = document.getElementById("seriesRow");
  const seriesEl = document.getElementById("seriesPills");
  if (!bodyEl) return;
  const searching = Boolean(searchQuery.trim());
  const allPill = `<button type="button" data-all="1" aria-pressed="${!searching && showAll}" class="series-pill body-pill all-pill${!searching && showAll ? " active" : ""}"><span>Show all</span><span class="series-count">${getCurrentModels().length}</span></button>`;
  bodyEl.innerHTML = allPill + getBodyList().map(b => pillHtml("body", b.name, b.count, !searching && !showAll && b.name === activeBody, "body-pill")).join("");
  const labelEl = document.getElementById("seriesRowLabel");
  if (showAll && !searching) {
    rowEl.classList.remove("hidden");
    labelEl.textContent = "Jump to";
    seriesEl.innerHTML = getGroupList().map(g => pillHtml("group", g.name, g.count, g.name === activeGroup, "sub")).join("");
  } else if (activeBody && !searching) {
    rowEl.classList.remove("hidden");
    labelEl.textContent = "Series";
    seriesEl.innerHTML = getSeriesList(activeBody).map(s => pillHtml("series", s.name, s.count, s.name === activeSeries, "sub")).join("");
  } else {
    rowEl.classList.add("hidden");
    seriesEl.innerHTML = "";
  }
}

function selectGroup(name) {
  activeGroup = activeGroup === name ? null : name;
  selectedSpotlightCode = null;
  renderApp();
  document.getElementById("browseHeader")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  navPush();
}

function toggleShowAll() {
  showAll = !showAll;
  activeGroup = null;
  activeBody = null;
  activeSeries = null;
  searchQuery = "";
  document.getElementById("searchInput").value = "";
  selectedSpotlightCode = null;
  renderApp();
  if (showAll) document.getElementById("browseHeader")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  navPush();
}

function selectBody(name) {
  showAll = false;
  activeGroup = null;
  activeBody = activeBody === name ? null : name;
  activeSeries = null;
  searchQuery = "";
  document.getElementById("searchInput").value = "";
  selectedSpotlightCode = null;
  renderApp();
  if (activeBody) document.getElementById("seriesRow")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  navPush();
}

function selectSeries(name) {
  showAll = false;
  activeGroup = null;
  activeSeries = activeSeries === name ? null : name;
  searchQuery = "";
  document.getElementById("searchInput").value = "";
  selectedSpotlightCode = null;
  renderApp();
  if (activeSeries) document.getElementById("browseHeader")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  navPush();
}

const SEARCH_TOKEN_RE = /[^a-z0-9.]+/;

function searchTokens(m) {
  const fuel = getFuel(m);
  const fuelWords = fuel === "ev" ? ["ev", "electric"] : fuel === "ev-option" ? ["ev"] : fuel === "hybrid" ? ["hybrid"] : [];
  return [m.code, `w${m.code}`, m.name, getSeries(m), ...getBodies(m), ...(m.aliases || []), ...fuelWords]
    .join(" ").toLowerCase().split(SEARCH_TOKEN_RE).filter(Boolean);
}

function yearInRange(m, yr) {
  const nums = String(m.years || "").match(/\d{4}|present/gi) || [];
  if (!nums.length) return false;
  const from = Number(nums[0]);
  const last = nums[nums.length - 1];
  const to = /present/i.test(last) ? new Date().getFullYear() : Number(last);
  return yr >= from && yr <= to;
}

// score one search term against one model (0 = no match)
function nearMatch(a, b) {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++; else if (a.length < b.length) j++; else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

function termScore(m, term, tokens, loose) {
  const code = String(m.code).toLowerCase();
  const bare = term.replace(/^#/, "");
  if (/^(19|20)\d\d$/.test(bare)) return yearInRange(m, Number(bare)) ? 60 : (code.startsWith(bare) ? 40 : 0);
  if (code === bare) return 300;
  if (/^\d+(\.\d+)?$/.test(bare)) return code.startsWith(bare) ? 150 : 0;
  if (tokens.includes(bare)) return 100;
  if (bare.length >= 4 && tokens.some(t => t.startsWith(bare))) return 50;
  if (bare.length >= 4 && tokens.join(" ").includes(bare)) return 10;
  if (loose) {
    const parts = bare.split(/[^a-z0-9.]+/).filter(Boolean);
    let sum = 0;
    for (const p of parts) {
      if (p.length === 1) { if (tokens.includes(p)) sum += 3; }
      else if (tokens.some(t => t.startsWith(p))) sum += 8;
      else if (p.length >= 3 && tokens.some(t => nearMatch(p, t))) sum += 4;
    }
    return sum;
  }
  return 0;
}

function scoreModel(m, q, loose) {
  const terms = q.split(SEARCH_TOKEN_RE).filter(Boolean);
  const tokens = searchTokens(m);
  let total = 0;
  for (const term of terms) {
    const sc = termScore(m, term, tokens, loose);
    if (!sc) { if (loose) continue; return 0; }
    total += sc;
  }
  return total;
}

function getFilteredModels() {
  const q = searchQuery.trim().toLowerCase();
  const list = getCurrentModels();
  if (!q) return list;
  return list.map(m => ({ m, s: scoreModel(m, q, false) })).filter(x => x.s > 0)
    .sort((x, y) => y.s - x.s).map(x => x.m);
}

function getSuggestions(q) {
  return getCurrentModels().map(m => ({ m, s: scoreModel(m, q.trim().toLowerCase(), true) })).filter(x => x.s > 0)
    .sort((x, y) => y.s - x.s).slice(0, 5).map(x => x.m);
}

function renderApp() {
  const currentList = getCurrentModels();
  const q = searchQuery.trim();
  const mode = q ? "search" : (showAll ? "all" : (activeBody && activeSeries ? "series" : (activeBody ? "body" : "home")));
  const list = mode === "home" ? getPopularModels() : mode === "search" ? getFilteredModels() : (mode === "all" ? (activeGroup ? getAllModels().filter(m => getGroupName(m) === activeGroup) : getAllModels()) : (mode === "series" ? getSeriesModels(activeSeries, activeBody) : []));
  const gridEl = document.getElementById("modelsGrid");
  const emptyEl = document.getElementById("emptyState");
  const headEl = document.getElementById("browseHeader");
  const total = currentList.length;
  const summaryEl = document.getElementById("resultSummary");
  if (mode === "home") {
    summaryEl.innerHTML = `<span class="font-semibold text-petronas">${total}</span> models in database`;
  } else if (mode === "all") {
    summaryEl.innerHTML = activeGroup
      ? `<span class="font-semibold text-petronas">${list.length}</span> models in ${escapeHtml(activeGroup)}`
      : `Showing all <span class="font-semibold text-petronas">${total}</span> models`;
  } else if (mode === "body") {
    const n = currentList.filter(m => getBodies(m).includes(activeBody)).length;
    summaryEl.innerHTML = `<span class="font-semibold text-petronas">${n}</span> models in ${escapeHtml(activeBody)}`;
  } else {
    summaryEl.innerHTML = `Showing <span class="font-semibold text-petronas">${list.length}</span> of ${total} models`;
  }
  document.getElementById("clearSearchBtn").classList.toggle("hidden", !searchQuery);
  const spotlightModel = selectedSpotlightCode
    ? currentList.find(m => m.code === selectedSpotlightCode)
    : (mode === "search" && list.length === 1 ? list[0] : null);
  renderSpotlight(spotlightModel);
  renderRecentLookups();
  renderBrowsePills();
  if (mode === "all") {
    headEl.classList.remove("hidden");
    headEl.innerHTML = `<p class="browse-crumb">${activeGroup ? "Show all" : "Full list"}</p><h2 class="browse-title">${activeGroup ? escapeHtml(activeGroup) : "All models"}</h2><p class="browse-sub">${activeGroup ? "Select a generation to open its spec sheet." : "Grouped by letter, oldest to newest. Use Jump to above to show just one group."}</p>`;
  } else if (mode === "series") {
    headEl.classList.remove("hidden");
    headEl.innerHTML = `<p class="browse-crumb">${escapeHtml(activeBody)}</p><h2 class="browse-title">${escapeHtml(activeSeries)}</h2><p class="browse-sub">Select a generation to open its spec sheet</p>`;
  } else if (mode === "body") {
    headEl.classList.remove("hidden");
    headEl.innerHTML = `<div class="browse-prompt"><p class="browse-prompt-title">Now choose a series</p><p class="browse-sub">These are the series that include ${escapeHtml(activeBody)} models.</p></div>`;
  } else if (mode === "home") {
    headEl.classList.remove("hidden");
    headEl.innerHTML = `
      <div class="home-hero">
        ${renderGhostBrandWatermark("spotlight")}
        <div class="home-hero-body">
          <p class="browse-crumb">Wheel torque reference</p>
          <h2 class="home-title">What are you working on?</h2>
          <p class="browse-sub">Pick a body type above, tap <strong>Show all</strong> to see every model, or search by model code, name or year.</p>
          <div class="home-reminders">
            <span class="reminder-chip">Clean threads only</span>
            <span class="reminder-chip">Do not oil</span>
            <span class="reminder-chip">Tighten crosswise in star sequence</span>
            <span class="reminder-chip">Use a calibrated torque wrench</span>
          </div>
        </div>
      </div>`;
  } else {
    headEl.classList.add("hidden");
    headEl.innerHTML = "";
  }
  if (mode === "search" && list.length === 0) {
    gridEl.innerHTML = "";
    emptyEl.classList.remove("hidden");
    document.getElementById("emptyQueryText").textContent = searchQuery;
    const sugg = getSuggestions(searchQuery);
    const suggEl = document.getElementById("emptySuggestions");
    suggEl.innerHTML = sugg.length
      ? `<p class="text-xs text-slate-400 mb-2">Closest matches</p><div class="flex flex-wrap justify-center gap-2">` + sugg.map(m => `<button type="button" onclick="selectSpotlight('${escapeHtml(m.code)}')" class="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-slate-700 hover:border-petronas/60 text-slate-200 text-xs font-semibold transition">${escapeHtml(m.code)} <span class="text-slate-400 font-normal">${escapeHtml(m.name)}</span></button>`).join("") + `</div>`
      : "";
    return;
  }
  emptyEl.classList.add("hidden");
  const wheelAssets = getWheelAssets();
  const groupCounts = tally(list, getGroupName);
  gridEl.innerHTML = list.map((model, i) => {
    const head = mode === "home" && i === 0
      ? `<div class="group-head"><span class="group-name">Popular models</span></div>`
      : mode === "all" && !activeGroup && (i === 0 || getGroupName(list[i - 1]) !== getGroupName(model))
      ? `<div class="group-head"><span class="group-name">${escapeHtml(getGroupName(model))}</span><span class="series-count">${groupCounts.get(getGroupName(model))}</span></div>` : "";
    const isSelected = spotlightModel?.code === model.code;
    const primary = model.variants[0] || { alloy: "", steel: "" };
    const variesFlag = (model.showVariants || SHOWVAR_BY_CODE[model.code]) && model.variants.filter(v => !/hub\s*cover|trim\s*cap/i.test(v.condition)).length > 1;
    const alloyBadge = variesFlag
      ? `<span class="px-2 py-0.5 rounded bg-amber-500/15 border border-amber-400/45 text-amber-300 font-mono text-xs font-semibold">Varies \u2013 see conditions</span>`
      : formatTorqueBadge(primary.alloy, "alloy", false);
    const steelBadge = variesFlag ? "" : primary.steel
      ? `<span class="px-2 py-0.5 rounded bg-slate-800/95 border border-slate-600/70 text-slate-200 font-mono text-xs font-semibold tabular-nums">Steel: ${escapeHtml(formatTorqueText(primary.steel))}</span>`
      : "";
    return head + `
      <article onclick="selectSpotlight('${escapeHtml(model.code)}')" class="carbon-panel group cursor-pointer hover:border-petronas/75 border ${isSelected ? 'border-petronas ring-1 ring-petronas/40' : 'border-steelBorder'} rounded-2xl p-4 pb-4 flex items-center justify-between gap-3 transition-all duration-200 shadow-lg relative overflow-hidden">
        ${renderGhostBrandWatermark("card")}
        <div class="relative z-10 min-w-0 space-y-2">
          <div>
            <h3 class="font-extrabold text-white text-base group-hover:text-petronas transition truncate">Model ${escapeHtml(model.code)}</h3>
            <p class="text-xs text-slate-300 truncate">${escapeHtml(model.name)}</p>
          </div>
          <div class="flex items-center gap-1.5 flex-wrap">
            <span class="years-chip">${escapeHtml(model.years)}</span>
            ${fuelBadge(model)}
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
  const model = getCurrentModels().find(m => m.code === code);
  if (model) {
    const bodies = getBodies(model);
    if (!showAll) {
      activeSeries = getSeries(model);
      activeBody = activeBody && bodies.includes(activeBody) ? activeBody : bodies[0];
    }
    searchQuery = "";
    document.getElementById("searchInput").value = "";
  }
  selectedSpotlightCode = code;
  renderApp();
  document.getElementById("spotlightSection")?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  navPush();
}

function closeSpotlight() { selectedSpotlightCode = null; renderApp(); navPush(); }

function populateQuickChips() {
  const chips = BRAND_CONFIG[activeBrand].quickChips;
  document.getElementById("quickChips").innerHTML = chips.map(c => `
    <button type="button" onclick="jumpToCode('${escapeHtml(c)}')" class="px-2.5 py-1 rounded-md bg-slate-900/90 text-slate-200 hover:text-petronas border border-slate-700/90 hover:border-petronas/50 font-mono text-xs transition inline-flex items-center gap-1.5">
      <span>${escapeHtml(c)}</span>
      <span class="text-[9px] px-1 rounded bg-slate-800 text-slate-400">WIS</span>
    </button>
  `).join("");
}

function jumpToCode(code) {
  selectSpotlight(code);
}

window.addEventListener("DOMContentLoaded", () => {
  loadPreferences();
  loadDatabase();
  applyBrandUI();
  setTorqueUnit(torqueUnit);
  navRemember();
  const spotEl = document.getElementById("spotlightSection");
  const rowOf = e => e.target.closest(".wheel-row, .gen-head");
  const rowView = row => row.classList.contains("gen-head")
    ? [spotWheel, row.dataset.photo || ""]
    : [row.dataset.wheel, row.dataset.photo || ""];
  spotEl.addEventListener("mouseover", e => {
    const row = rowOf(e);
    if (row) showVehicleWheel(...rowView(row).slice(0, 1), false, rowView(row)[1]);
  });
  spotEl.addEventListener("mouseout", e => {
    const row = rowOf(e);
    if (row && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(".wheel-row, .gen-head"))) showVehicleWheel(spotWheel, false, spotPhoto);
  });
  spotEl.addEventListener("click", e => {
    const row = rowOf(e);
    if (row) showVehicleWheel(...rowView(row).slice(0, 1), true, rowView(row)[1]);
  });
  document.getElementById("brandMbBtn").addEventListener("click", () => switchBrand("mb"));
  document.getElementById("brandSmartBtn").addEventListener("click", () => switchBrand("smart"));
  const focusSearch = () => {
    const sInput = document.getElementById("searchInput");
    sInput.focus();
    sInput.select();
  };
  document.getElementById("focusSearchBtn")?.addEventListener("click", focusSearch);
  document.getElementById("headerSearchBtn")?.addEventListener("click", focusSearch);
  window.addEventListener("keydown", (e) => {
    const activeTag = document.activeElement?.tagName;
    if (e.key === "/" && activeTag !== "INPUT" && activeTag !== "TEXTAREA" && activeTag !== "SELECT") {
      e.preventDefault();
      focusSearch();
    } else if (e.key === "Escape") {
      document.getElementById("settingsDropdown").classList.add("hidden");
    }
  });
  document.getElementById("unitNmBtn").addEventListener("click", () => setTorqueUnit("nm"));
  document.getElementById("unitLbftBtn").addEventListener("click", () => setTorqueUnit("lbft"));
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
    dropdown.classList.toggle("hidden");
  });
  window.addEventListener("click", () => {
    dropdown.classList.add("hidden");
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
  document.getElementById("bodyPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".series-pill");
    if (!btn) return;
    if (btn.dataset.all) toggleShowAll(); else selectBody(btn.dataset.body);
  });
  document.getElementById("seriesPills").addEventListener("click", (e) => {
    const btn = e.target.closest(".series-pill");
    if (!btn) return;
    if (btn.dataset.group) selectGroup(btn.dataset.group); else selectSeries(btn.dataset.series);
  });
  document.getElementById("searchInput").addEventListener("input", e => { searchQuery = e.target.value; selectedSpotlightCode = null; renderApp(); navRemember(); });
  document.getElementById("clearSearchBtn").addEventListener("click", () => { document.getElementById("searchInput").value = ""; searchQuery = ""; renderApp(); });
  document.getElementById("emptyResetBtn").addEventListener("click", () => {
    document.getElementById("searchInput").value = "";
    searchQuery = "";
    renderApp();
  });
});
