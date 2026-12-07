/* ==========================================================================
   BIG T FITNESS — MUMIAS ROAD, NAIROBI
   Configuration, Persistence, Dynamic WhatsApp Links, Interactive Decks & Admin
   ========================================================================== */

const CONFIG = {
  whatsapp: "254723033381",
  mapsUrl: "https://maps.app.goo.gl/mdrgoo5vBsFRdgJA8",
  coordinates: { lat: -1.271859, lng: 36.8800751 },
  gymName: "Big T Fitness",
  branchName: "Mumias Road",
  showYearlyToggle: false, // Hidden until confirmed with management
  apiEndpoint: "/api/config"
};

const CACHE_STORAGE_KEY = "bigt_fitness_cache_v1";
const ADMIN_SESSION_TOKEN_KEY = "bigt_fitness_admin_token";
const DAY_LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const FULL_DAY_LABELS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

/* ==========================================================================
   DEFAULT DATA: COACHES, FACILITIES, SCHEDULE, PRICING & MEDIA
   ========================================================================== */

const DEFAULT_COACHES = [
  {
    name: "Coach Brian",
    specialty: "Strength & Hypertrophy",
    image: "/src/assets/images/coach_brian.webp",
    slotLabel: "COACH BRIAN • 520×680 PORTRAIT"
  },
  {
    name: "Coach Faith",
    specialty: "HIIT & Conditioning",
    image: "/src/assets/images/coach_faith.webp",
    slotLabel: "COACH FAITH • 520×680 PORTRAIT"
  },
  {
    name: "Coach Dennis",
    specialty: "Mobility & Athletic Prep",
    image: "/src/assets/images/coach_dennis.webp",
    slotLabel: "COACH DENNIS • 520×680 PORTRAIT"
  }
];

const FACILITIES_META = [
  {
    title: "Free-Weight & Squat Zone",
    description: "Olympic barbells, calibrated plates, dumbbell racks, and lifting platforms.",
    slotLabel: "FREE-WEIGHT ZONE • 456×578",
    theme: "dark"
  },
  {
    title: "Machine & Cable Floor",
    description: "Plate-loaded strength machines, dual cable stacks, and isolation stations.",
    slotLabel: "MACHINE FLOOR • 456×578",
    theme: "dark"
  },
  {
    title: "Cardio & Conditioning",
    description: "Treadmills, assault bikes, rowers, and open turf for metabolic conditioning.",
    slotLabel: "CARDIO & TURF • 456×578",
    theme: "dark"
  },
  {
    title: "Stretching & Recovery Area",
    description: "Dedicated mobility mats, foam rollers, and cool-down space.",
    slotLabel: "RECOVERY AREA • 456×578",
    theme: "light"
  }
];

// Mon (0) through Sun (6)
const DEFAULT_SCHEDULE = [
  // Monday
  [
    { time: "06:00", name: "Barbell Foundations", meta: "Strength • 50 min", coach: "Coach Brian" },
    { time: "07:30", name: "Morning Engine HIIT", meta: "Conditioning • 45 min", coach: "Coach Faith" },
    { time: "17:30", name: "Upper Body Hypertrophy", meta: "Strength • 55 min", coach: "Coach Brian" },
    { time: "18:45", name: "Metabolic Turf Burn", meta: "Conditioning • 45 min", coach: "Coach Faith" }
  ],
  // Tuesday
  [
    { time: "06:00", name: "Lower Body Power", meta: "Strength • 50 min", coach: "Coach Brian" },
    { time: "12:30", name: "Midday Core & Mobility", meta: "Athletic Prep • 40 min", coach: "Coach Dennis" },
    { time: "17:30", name: "Kettlebell & Conditioning", meta: "HIIT • 45 min", coach: "Coach Faith" },
    { time: "18:45", name: "Joint Prep & Flexibility", meta: "Mobility • 45 min", coach: "Coach Dennis" }
  ],
  // Wednesday
  [
    { time: "06:00", name: "Full-Body Strength Circuit", meta: "Strength • 50 min", coach: "Coach Brian" },
    { time: "07:30", name: "Assault Bike & Row Intervals", meta: "Conditioning • 45 min", coach: "Coach Faith" },
    { time: "17:30", name: "Pull & Posterior Chain", meta: "Hypertrophy • 55 min", coach: "Coach Brian" },
    { time: "18:45", name: "Athletic Speed & Agility", meta: "Athletic Prep • 50 min", coach: "Coach Dennis" }
  ],
  // Thursday
  [
    { time: "06:00", name: "Push & Press Mechanics", meta: "Strength • 50 min", coach: "Coach Brian" },
    { time: "12:30", name: "Express Sweat 40", meta: "HIIT • 40 min", coach: "Coach Faith" },
    { time: "17:30", name: "Squat & Glute Strength", meta: "Hypertrophy • 55 min", coach: "Coach Brian" },
    { time: "18:45", name: "Mobility & Deep Stretch", meta: "Recovery • 45 min", coach: "Coach Dennis" }
  ],
  // Friday
  [
    { time: "06:00", name: "Friday Barbell Club", meta: "Strength • 55 min", coach: "Coach Brian" },
    { time: "07:30", name: "Team Conditioning Relay", meta: "HIIT • 45 min", coach: "Coach Faith" },
    { time: "17:30", name: "Upper Pump & Conditioning", meta: "Hybrid • 50 min", coach: "Coach Faith" },
    { time: "18:45", name: "End-of-Week Decompression", meta: "Mobility • 45 min", coach: "Coach Dennis" }
  ],
  // Saturday
  [
    { time: "07:30", name: "Saturday Sweat Crew", meta: "Full-Body HIIT • 60 min", coach: "Coach Faith" },
    { time: "09:00", name: "Olympic & Squat Clinic", meta: "Strength • 60 min", coach: "Coach Brian" },
    { time: "10:30", name: "Mobility & Core Reset", meta: "Recovery • 45 min", coach: "Coach Dennis" }
  ],
  // Sunday
  []
];

const DEFAULT_PRICING = [
  {
    eyebrow: "DAILY / DROP-IN",
    price: "500",
    yearlyPrice: "500",
    period: "/day",
    yearlyPeriod: "/day",
    subtitle: "Pay as you train, no commitment",
    features: [
      "Full-day gym floor access",
      "Drop into any single group class",
      "Locker & hot shower access",
      "Coach floor guidance included"
    ],
    ctaLabel: "Book Day Pass",
    featured: false
  },
  {
    eyebrow: "MONTHLY PRO",
    price: "4,500",
    yearlyPrice: "45,000",
    period: "/mo",
    yearlyPeriod: "/yr",
    subtitle: "Full access, cancel anytime",
    features: [
      "Unlimited gym floor access",
      "All coached group classes",
      "Initial fitness & body assessment",
      "Locker & shower access",
      "Trainer floor support"
    ],
    ctaLabel: "Choose Monthly Pro",
    featured: true
  },
  {
    eyebrow: "QUARTERLY / 3-MONTH",
    price: "11,500",
    yearlyPrice: "11,500",
    period: "/3 mo",
    yearlyPeriod: "/3 mo",
    subtitle: "Best value for consistent training",
    features: [
      "90 days unlimited floor & classes",
      "Mid-block progress check-ins",
      "Locker & shower access",
      "Priority coached session booking"
    ],
    ctaLabel: "Choose Quarterly",
    featured: false
  }
];

const DEFAULT_MEDIA = {
  heroSubject: "/src/assets/images/hero_athlete.webp",
  heroStatMember: "/src/assets/images/hero_stat_member.webp",
  aboutClub: "/src/assets/images/about_coaching.webp",
  facilities: [
    "/src/assets/images/facility_freeweights.webp",
    "/src/assets/images/facility_machines.webp",
    "/src/assets/images/facility_cardio.webp",
    "/src/assets/images/facility_recovery.webp"
  ]
};

/* ==========================================================================
   STATE MANAGEMENT, REMOTE KV HYDRATION & LOCALSTORAGE FALLBACK CACHE
   ========================================================================== */

function sanitizeMediaUrl(value, fallback = "") {
  const raw = String(value ?? "").trim();
  if (!raw) return fallback;
  if (/^(https?:\/\/|\/(?!\/)|\.\/)/i.test(raw)) return raw;
  if (/^data:image\/(png|jpe?g|webp|gif|svg\+xml);/i.test(raw)) return raw;
  return fallback;
}

function cloneDefaultData() {
  return {
    coaches: JSON.parse(JSON.stringify(DEFAULT_COACHES)),
    schedule: JSON.parse(JSON.stringify(DEFAULT_SCHEDULE)),
    pricing: JSON.parse(JSON.stringify(DEFAULT_PRICING)),
    media: JSON.parse(JSON.stringify(DEFAULT_MEDIA))
  };
}

function extractConfigPayload(raw) {
  if (!raw || typeof raw !== "object") return null;
  if (Object.prototype.hasOwnProperty.call(raw, "data")) {
    return raw.data && typeof raw.data === "object" ? raw.data : null;
  }
  return raw;
}

function mergeSiteData(baseData, payload) {
  const base = baseData || cloneDefaultData();
  const source = extractConfigPayload(payload);
  if (!source) return base;

  if (Array.isArray(source.coaches) && source.coaches.length > 0) {
    base.coaches = source.coaches.map((c, idx) => ({
      name: String(c?.name ?? DEFAULT_COACHES[idx % DEFAULT_COACHES.length].name),
      specialty: String(c?.specialty ?? DEFAULT_COACHES[idx % DEFAULT_COACHES.length].specialty),
      image: sanitizeMediaUrl(c?.image, DEFAULT_COACHES[idx % DEFAULT_COACHES.length].image),
      slotLabel: String(c?.slotLabel ?? `COACH ${idx + 1} • 520×680 PORTRAIT`)
    }));
  }

  if (Array.isArray(source.schedule) && source.schedule.length === 7) {
    base.schedule = source.schedule.map((dayRows) =>
      Array.isArray(dayRows)
        ? dayRows.map((row) => ({
            time: String(row?.time ?? ""),
            name: String(row?.name ?? ""),
            meta: String(row?.meta ?? ""),
            coach: String(row?.coach ?? "")
          }))
        : []
    );
  }

  if (Array.isArray(source.pricing) && source.pricing.length > 0) {
    base.pricing = source.pricing.map((plan, idx) => {
      const def = DEFAULT_PRICING[idx % DEFAULT_PRICING.length];
      return {
        eyebrow: String(plan?.eyebrow ?? def.eyebrow),
        price: String(plan?.price ?? def.price),
        yearlyPrice: String(plan?.yearlyPrice ?? plan?.price ?? def.yearlyPrice),
        period: String(plan?.period ?? def.period),
        yearlyPeriod: String(plan?.yearlyPeriod ?? plan?.period ?? def.yearlyPeriod),
        subtitle: String(plan?.subtitle ?? def.subtitle),
        features: Array.isArray(plan?.features) ? plan.features.map((f) => String(f ?? "")) : def.features.slice(),
        ctaLabel: String(plan?.ctaLabel ?? def.ctaLabel),
        featured: Boolean(plan?.featured)
      };
    });
  }

  const remotePhotos = source.photos && typeof source.photos === "object" ? source.photos : source.media;
  if (remotePhotos && typeof remotePhotos === "object") {
    base.media = {
      heroSubject: sanitizeMediaUrl(remotePhotos.heroSubject, base.media.heroSubject),
      heroStatMember: sanitizeMediaUrl(remotePhotos.heroStatMember, base.media.heroStatMember),
      aboutClub: sanitizeMediaUrl(remotePhotos.aboutClub, base.media.aboutClub),
      facilities: Array.isArray(remotePhotos.facilities)
        ? base.media.facilities.map((fallback, idx) => sanitizeMediaUrl(remotePhotos.facilities[idx], fallback))
        : base.media.facilities
    };
  }

  return base;
}

function serializeSiteData() {
  return {
    pricing: siteData.pricing,
    schedule: siteData.schedule,
    coaches: siteData.coaches,
    photos: siteData.media
  };
}

function loadSiteData() {
  const base = cloneDefaultData();
  try {
    const raw = window.localStorage.getItem(CACHE_STORAGE_KEY);
    if (!raw) return base;
    return mergeSiteData(base, JSON.parse(raw));
  } catch {
    return base;
  }
}

let siteData = loadSiteData();
let activeBillingCycle = "monthly";
let refreshCoachesDeck = () => {};
let refreshFacilitiesSlider = () => {};
let refreshScheduleView = () => {};
let refreshAdminView = () => {};

function applySiteDataToDom() {
  renderMediaSlots();
  renderPricingSection();
  refreshScheduleView();
  refreshCoachesDeck(0);
  refreshFacilitiesSlider();
  refreshAdminView();
}

function persistSiteData(statusTarget) {
  try {
    window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(serializeSiteData()));
    if (statusTarget) statusTarget("Saved locally to browser cache. Click \"Publish Live to Cloudflare\" to publish.");
  } catch {
    if (statusTarget) {
      statusTarget("Updated live preview, but browser storage quota was exceeded (try a smaller image).", "error");
    }
  }
}

async function hydrateRemoteConfig() {
  try {
    const response = await fetch(CONFIG.apiEndpoint, {
      method: "GET",
      headers: { Accept: "application/json" },
      cache: "no-store"
    });
    if (!response.ok) return;

    const json = await response.json();
    const payload = extractConfigPayload(json);
    if (!payload) return;

    const hasKeys =
      (Array.isArray(payload.pricing) && payload.pricing.length > 0) ||
      (Array.isArray(payload.schedule) && payload.schedule.length === 7) ||
      (Array.isArray(payload.coaches) && payload.coaches.length > 0) ||
      Boolean(payload.photos || payload.media);

    if (!hasKeys) return;

    siteData = mergeSiteData(cloneDefaultData(), payload);
    try {
      window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(serializeSiteData()));
    } catch {
      // Ignore storage quota issues when caching remote payload
    }
    applySiteDataToDom();
  } catch {
    // Silent fallback to localStorage cache and built-in defaults
  }
}

/* ==========================================================================
   HELPERS: ESCAPING, WHATSAPP LINK BUILDER & FALLBACK SVG
   ========================================================================== */

function escapeHtml(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function buildWhatsAppUrl(message) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(message)}`;
}

function formatTime12h(timeStr) {
  const match = /^(\d{1,2}):(\d{2})$/.exec(String(timeStr || "").trim());
  if (!match) return String(timeStr || "");
  let hours = Number(match[1]);
  const minutes = match[2];
  const suffix = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return minutes === "00" ? `${hours}${suffix}` : `${hours}:${minutes} ${suffix}`;
}

function formatCurrentDateTime() {
  return new Date().toLocaleString("en-KE", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true
  });
}

function buildBookingMessage({ section, label, dayLabel, dateLabel, timeLabel, note }) {
  const timestamp = formatCurrentDateTime();
  if (section === "Classes") {
    const slotPart = [dayLabel, dateLabel, timeLabel].filter(Boolean).join(" ");
    const prefix = `Booked: Classes - ${label}${slotPart ? ` (${slotPart})` : ""}`;
    return `${prefix} | Sent: ${timestamp} | ${CONFIG.gymName} — ${CONFIG.branchName}`;
  }
  const base = note || `Booked: ${section} - ${label}`;
  return `${base} | Sent: ${timestamp} | ${CONFIG.gymName} — ${CONFIG.branchName}`;
}

function refreshBookingLinkElement(el) {
  if (!el) return;
  if (el.hasAttribute("data-book-section")) {
    const msg = buildBookingMessage({
      section: el.getAttribute("data-book-section") || "Booking",
      label: el.getAttribute("data-book-label") || "",
      dayLabel: el.getAttribute("data-book-day") || "",
      dateLabel: el.getAttribute("data-book-date") || "",
      timeLabel: el.getAttribute("data-book-time") || "",
      note: el.getAttribute("data-book-note") || ""
    });
    el.setAttribute("href", buildWhatsAppUrl(msg));
    return;
  }

  if (el.hasAttribute("data-wa-message")) {
    const baseMsg = el.getAttribute("data-wa-message") || `Hi ${CONFIG.gymName}!`;
    const context = el.getAttribute("data-wa-context");
    const stamp = formatCurrentDateTime();
    const fullMsg = context
      ? `${baseMsg} (${context} • ${stamp})`
      : `${baseMsg} (Sent: ${stamp})`;
    el.setAttribute("href", buildWhatsAppUrl(fullMsg));
  }
}

function createSvgPlaceholder({ width, height, label, theme = "dark" }) {
  const isLight = theme === "light";
  const bg = isLight ? "#D6D7DC" : "#232428";
  const stroke = isLight ? "#0B0B0C" : "#FFFFFF";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <rect width="100%" height="100%" fill="${bg}"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="${stroke}" fill-opacity="0.65" font-family="Inter, system-ui, sans-serif" font-size="12" font-weight="600">${label || "BIG T FITNESS"}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

/* ==========================================================================
   INITIALIZATION
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initPlaceholderMode();
  initConfigLinks();
  renderMediaSlots();
  initWordReveals();
  initDrawer();
  initCoachesDeck();
  initFacilitiesSlider();
  initClassSchedule();
  renderPricingSection();
  initPricingToggle();
  initLegalModal();
  initLocationMapToggle();
  initAdminEditor();
  hydrateRemoteConfig();
});

function initPlaceholderMode() {
  const params = new URLSearchParams(window.location.search);
  if (params.get("ph") === "1") {
    document.body.classList.add("show-ph");
  }
}

function setPlaceholderMode(enabled) {
  document.body.classList.toggle("show-ph", enabled);
  try {
    const url = new URL(window.location.href);
    if (enabled) {
      url.searchParams.set("ph", "1");
    } else {
      url.searchParams.delete("ph");
    }
    window.history.replaceState({}, "", url.toString());
  } catch {
    // Ignore history errors in restricted origins
  }
}

function initConfigLinks() {
  document.querySelectorAll("[data-wa-message], [data-book-section]").forEach((el) => {
    refreshBookingLinkElement(el);
  });

  document.querySelectorAll("[data-maps-link]").forEach((el) => {
    el.setAttribute("href", CONFIG.mapsUrl);
  });

  // Dynamically refresh live date/time on every Book / WhatsApp CTA interaction
  const syncLiveLink = (event) => {
    if (!(event.target instanceof Element)) return;
    const target = event.target.closest("a[data-wa-message], a[data-book-section]");
    if (target) {
      refreshBookingLinkElement(target);
    }
  };
  document.addEventListener("pointerenter", syncLiveLink, true);
  document.addEventListener("focusin", syncLiveLink, true);
  document.addEventListener("click", syncLiveLink, true);
}

function renderMediaSlots() {
  const heroImg = document.getElementById("hero-subject-img");
  const statImg = document.getElementById("hero-stat-img");
  const aboutImg = document.getElementById("about-club-img");

  if (heroImg && siteData.media.heroSubject) {
    heroImg.src = siteData.media.heroSubject;
  }
  if (statImg && siteData.media.heroStatMember) {
    statImg.src = siteData.media.heroStatMember;
  }
  if (aboutImg && siteData.media.aboutClub) {
    aboutImg.src = siteData.media.aboutClub;
  }
}

function initWordReveals() {
  document.querySelectorAll("[data-word-reveal]").forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words
      .map((word, index) => `<span class="word" style="--wi:${index}">${escapeHtml(word)}</span>`)
      .join(" ");
  });
}

/* ==========================================================================
   FULL-SCREEN NAVIGATION DRAWER
   ========================================================================== */

function initDrawer() {
  const drawer = document.getElementById("nav-drawer");
  const openBtn = document.getElementById("drawer-open-btn");
  const closeBtn = document.getElementById("drawer-close-btn");
  if (!drawer || !openBtn || !closeBtn) return;

  const openDrawer = () => {
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    openBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  };

  const closeDrawer = () => {
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    openBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    openBtn.focus();
  };

  openBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);

  drawer.querySelectorAll("[data-drawer-close]").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.hidden = true;
      drawer.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
    }
  });
}

/* ==========================================================================
   COACHES STAGE DECK (480ms TRANSITION, SWIPE, KEYBOARD, DOTS)
   ========================================================================== */

function initCoachesDeck() {
  const card = document.getElementById("coach-card-active");
  const img = document.getElementById("coach-card-img");
  const nameEl = document.getElementById("coach-name");
  const specEl = document.getElementById("coach-specialty");
  const dotsWrap = document.getElementById("coach-dots");
  const prevBtn = document.getElementById("coach-prev-btn");
  const nextBtn = document.getElementById("coach-next-btn");
  const deckSlot = document.getElementById("coach-deck");
  const controlsWrap = document.querySelector(".coaches-deck-controls");
  const announcer = document.getElementById("coach-announcer");

  if (!card || !img || !nameEl || !specEl || !dotsWrap || !prevBtn || !nextBtn) return;

  let activeIndex = 0;
  let isTransitioning = false;

  img.setAttribute("referrerpolicy", "no-referrer");
  img.setAttribute("decoding", "async");
  img.addEventListener("error", () => {
    const coach = siteData.coaches[activeIndex];
    img.src = createSvgPlaceholder({
      width: 520,
      height: 680,
      label: coach?.slotLabel || "COACH PORTRAIT",
      theme: "dark"
    });
  });

  const renderDots = () => {
    dotsWrap.innerHTML = siteData.coaches
      .map(
        (coach, i) =>
          `<button type="button" class="coach-dot" role="tab" aria-selected="${i === activeIndex ? "true" : "false"}" aria-label="${escapeHtml(coach.name)} — ${escapeHtml(coach.specialty)}" data-coach-index="${i}"></button>`
      )
      .join("");
  };

  const renderCoachContent = (index) => {
    const coaches = siteData.coaches;
    if (!coaches.length) return;
    activeIndex = Math.max(0, Math.min(index, coaches.length - 1));
    const coach = coaches[activeIndex];

    const preload = new Image();
    preload.src = coach.image;

    img.src = coach.image || "";
    img.alt = `${coach.name} — ${coach.specialty}`;
    nameEl.textContent = coach.name;
    specEl.textContent = coach.specialty;

    dotsWrap.querySelectorAll(".coach-dot").forEach((dot, i) => {
      dot.setAttribute("aria-selected", i === activeIndex ? "true" : "false");
    });

    if (announcer) {
      announcer.textContent = `Showing ${coach.name}, ${coach.specialty} (${activeIndex + 1} of ${coaches.length})`;
    }
  };

  const goToCoach = (nextIndex) => {
    const count = siteData.coaches.length;
    if (count <= 1) return;
    const normalized = (nextIndex + count) % count;
    if (normalized === activeIndex || isTransitioning) return;

    isTransitioning = true;
    activeIndex = normalized;

    card.classList.add("is-leaving");

    window.setTimeout(() => {
      renderCoachContent(activeIndex);
      card.classList.remove("is-leaving");
      card.classList.add("is-entering");

      void card.offsetWidth;
      card.classList.remove("is-entering");

      window.setTimeout(() => {
        isTransitioning = false;
      }, 240);
    }, 240);
  };

  refreshCoachesDeck = (focusIndex) => {
    if (typeof focusIndex === "number") {
      activeIndex = focusIndex;
    }
    if (activeIndex >= siteData.coaches.length) {
      activeIndex = Math.max(0, siteData.coaches.length - 1);
    }
    siteData.coaches.forEach((coach) => {
      if (coach.image) {
        const preload = new Image();
        preload.src = coach.image;
      }
    });
    renderDots();
    renderCoachContent(activeIndex);
  };

  refreshCoachesDeck(0);

  prevBtn.addEventListener("click", () => goToCoach(activeIndex - 1));
  nextBtn.addEventListener("click", () => goToCoach(activeIndex + 1));

  dotsWrap.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const btn = event.target.closest("[data-coach-index]");
    if (!btn) return;
    goToCoach(Number(btn.getAttribute("data-coach-index")));
  });

  if (controlsWrap) {
    controlsWrap.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goToCoach(activeIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goToCoach(activeIndex + 1);
      }
    });
  }

  if (deckSlot) {
    let startX = 0;
    let tracking = false;

    deckSlot.addEventListener("pointerdown", (event) => {
      if (event.target instanceof Element && event.target.closest("button")) return;
      startX = event.clientX;
      tracking = true;
    });

    deckSlot.addEventListener("pointerup", (event) => {
      if (!tracking) return;
      tracking = false;
      const delta = event.clientX - startX;
      if (Math.abs(delta) > 40) {
        goToCoach(delta < 0 ? activeIndex + 1 : activeIndex - 1);
      }
    });

    deckSlot.addEventListener("pointercancel", () => {
      tracking = false;
    });
  }
}

/* ==========================================================================
   FACILITIES SLIDER (SNAP TRACK, DRAG-TO-SCROLL, EDGE DISABLE)
   ========================================================================== */

function initFacilitiesSlider() {
  const track = document.getElementById("facilities-track");
  const prevBtn = document.getElementById("facility-prev-btn");
  const nextBtn = document.getElementById("facility-next-btn");
  if (!track || !prevBtn || !nextBtn) return;

  const updateButtons = () => {
    const maxScroll = track.scrollWidth - track.clientWidth;
    const atStart = track.scrollLeft <= 4;
    const atEnd = track.scrollLeft >= maxScroll - 4;

    prevBtn.disabled = atStart;
    prevBtn.setAttribute("aria-disabled", String(atStart));

    nextBtn.disabled = atEnd;
    nextBtn.setAttribute("aria-disabled", String(atEnd));
  };

  refreshFacilitiesSlider = () => {
    track.innerHTML = FACILITIES_META.map((zone, index) => {
      const imageUrl = siteData.media.facilities[index] || "";
      return `
        <article class="facility-card notch-tr" data-ph="image">
          <img
            class="facility-card-img"
            src="${escapeHtml(imageUrl)}"
            width="540"
            height="684"
            alt="${escapeHtml(zone.title)}"
            loading="lazy"
            decoding="async"
            referrerpolicy="no-referrer"
          />
          <div class="facility-caption">
            <h3>${escapeHtml(zone.title)}</h3>
            <p>${escapeHtml(zone.description)}</p>
          </div>
        </article>
      `;
    }).join("");

    track.querySelectorAll(".facility-card-img").forEach((imgEl, index) => {
      imgEl.addEventListener("error", () => {
        const zone = FACILITIES_META[index];
        imgEl.src = createSvgPlaceholder({
          width: 456,
          height: 578,
          label: zone?.slotLabel || "FACILITY ZONE",
          theme: zone?.theme || "dark"
        });
      });
    });

    updateButtons();
  };

  refreshFacilitiesSlider();

  const getStepSize = () => {
    const firstCard = track.querySelector(".facility-card");
    if (!firstCard) return 480;
    const styles = window.getComputedStyle(track);
    const gap = parseFloat(styles.columnGap || styles.gap || "24");
    return firstCard.getBoundingClientRect().width + gap;
  };

  prevBtn.addEventListener("click", () => {
    track.scrollBy({ left: -getStepSize(), behavior: "smooth" });
  });

  nextBtn.addEventListener("click", () => {
    track.scrollBy({ left: getStepSize(), behavior: "smooth" });
  });

  track.addEventListener("scroll", updateButtons, { passive: true });
  window.addEventListener("resize", updateButtons);

  // Desktop drag-to-scroll
  let isDown = false;
  let startX = 0;
  let scrollStart = 0;

  track.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    isDown = true;
    startX = event.clientX;
    scrollStart = track.scrollLeft;
    track.classList.add("is-dragging");
  });

  window.addEventListener("pointermove", (event) => {
    if (!isDown) return;
    const dx = event.clientX - startX;
    track.scrollLeft = scrollStart - dx;
  });

  const endDrag = () => {
    if (!isDown) return;
    isDown = false;
    track.classList.remove("is-dragging");
    updateButtons();
  };

  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
}

/* ==========================================================================
   CLASS SCHEDULE (DYNAMIC CURRENT WEEK DATES & WHATSAPP BOOKING)
   ========================================================================== */

function initClassSchedule() {
  const tabsWrap = document.getElementById("schedule-tabs");
  const panel = document.getElementById("schedule-panel");
  if (!tabsWrap || !panel) return;

  const now = new Date();
  const todayIdx = (now.getDay() + 6) % 7;

  const monday = new Date(now);
  monday.setHours(0, 0, 0, 0);
  monday.setDate(now.getDate() - todayIdx);

  const weekDates = DAY_LABELS.map((label, offset) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + offset);
    const formattedDate = d.toLocaleDateString("en-KE", { month: "short", day: "numeric" });
    return { label, fullLabel: FULL_DAY_LABELS[offset], formattedDate };
  });

  let activeDayIdx = todayIdx;

  const renderTabs = () => {
    tabsWrap.innerHTML = weekDates
      .map(
        (day, idx) => `
          <button
            type="button"
            class="schedule-tab"
            role="tab"
            id="tab-day-${idx}"
            aria-selected="${idx === activeDayIdx ? "true" : "false"}"
            aria-controls="schedule-panel"
            tabindex="${idx === activeDayIdx ? "0" : "-1"}"
            data-day-index="${idx}"
          >
            <span class="schedule-tab-day">${day.label}</span>
            <span class="schedule-tab-date">${day.formattedDate}</span>
          </button>
        `
      )
      .join("");
  };

  const renderSchedulePanel = (idx) => {
    const day = weekDates[idx];
    const classes = siteData.schedule[idx] || [];
    panel.setAttribute("aria-labelledby", `tab-day-${idx}`);

    if (classes.length === 0) {
      const sundayMsg = buildBookingMessage({
        section: "Classes",
        label: "Open Gym Floor",
        dayLabel: day.fullLabel,
        dateLabel: day.formattedDate,
        timeLabel: "8AM–4PM"
      });
      panel.innerHTML = `
        <div class="schedule-empty">
          <h3>Open Gym Floor — No Scheduled Group Classes Today</h3>
          <p>Drop in between 8:00 AM and 4:00 PM for open floor lifting, cardio, and mobility recovery at our ${CONFIG.branchName} club.</p>
          <a
            href="${buildWhatsAppUrl(sundayMsg)}"
            class="btn-pill btn-pill--outline"
            data-book-section="Classes"
            data-book-label="Open Gym Floor"
            data-book-day="${escapeHtml(day.fullLabel)}"
            data-book-date="${escapeHtml(day.formattedDate)}"
            data-book-time="8AM–4PM"
            target="_blank"
            rel="noopener noreferrer"
          >
            Book Open Gym Session
          </a>
        </div>
      `;
      return;
    }

    panel.innerHTML = classes
      .map((item) => {
        const time12 = formatTime12h(item.time);
        const message = buildBookingMessage({
          section: "Classes",
          label: item.name,
          dayLabel: day.fullLabel,
          dateLabel: day.formattedDate,
          timeLabel: time12
        });
        return `
          <div class="schedule-row">
            <div class="schedule-time tabular-nums">${escapeHtml(item.time)}</div>
            <div>
              <div class="schedule-class-title">${escapeHtml(item.name)}</div>
              <div class="schedule-class-meta">${escapeHtml(item.meta)}</div>
            </div>
            <div class="schedule-coach"><span data-ph="coach">${escapeHtml(item.coach)}</span></div>
            <a
              href="${buildWhatsAppUrl(message)}"
              class="btn-pill btn-pill--outline schedule-book-btn"
              data-book-section="Classes"
              data-book-label="${escapeHtml(item.name)}"
              data-book-day="${escapeHtml(day.fullLabel)}"
              data-book-date="${escapeHtml(day.formattedDate)}"
              data-book-time="${escapeHtml(time12)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Book
            </a>
          </div>
        `;
      })
      .join("");
  };

  const selectDay = (idx) => {
    activeDayIdx = (idx + 7) % 7;
    renderTabs();
    renderSchedulePanel(activeDayIdx);
  };

  refreshScheduleView = (dayIdxToShow) => {
    if (typeof dayIdxToShow === "number") {
      selectDay(dayIdxToShow);
    } else {
      renderTabs();
      renderSchedulePanel(activeDayIdx);
    }
  };

  tabsWrap.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const tab = event.target.closest("[data-day-index]");
    if (!tab) return;
    selectDay(Number(tab.getAttribute("data-day-index")));
  });

  tabsWrap.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      selectDay(activeDayIdx + 1);
      document.getElementById(`tab-day-${activeDayIdx}`)?.focus();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      selectDay(activeDayIdx - 1);
      document.getElementById(`tab-day-${activeDayIdx}`)?.focus();
    }
  });

  selectDay(activeDayIdx);
}

/* ==========================================================================
   MEMBERSHIP / PRICING RENDERER & YEARLY TOGGLE
   ========================================================================== */

function renderPricingSection() {
  const grid = document.getElementById("pricing-grid");
  if (!grid) return;

  grid.innerHTML = siteData.pricing
    .map((plan) => {
      const displayPrice =
        activeBillingCycle === "yearly" && plan.yearlyPrice ? plan.yearlyPrice : plan.price;
      const displayPeriod =
        activeBillingCycle === "yearly" && plan.yearlyPeriod ? plan.yearlyPeriod : plan.period;
      const waMessage = buildBookingMessage({
        section: "Membership",
        label: `${plan.eyebrow} (KES ${displayPrice}${displayPeriod})`
      });
      const featuresHtml = (plan.features || [])
        .filter((f) => f.trim().length > 0)
        .map((feat) => `<li>${escapeHtml(feat)}</li>`)
        .join("");
      const ctaLabel = plan.ctaLabel || `Choose ${plan.eyebrow}`;
      const bookNote = `Booked: Membership - ${plan.eyebrow} (KES ${displayPrice}${displayPeriod})`;

      if (plan.featured) {
        return `
          <article class="pricing-card pricing-card--featured scroll-reveal">
            <div class="pricing-card-bg notch-tr" aria-hidden="true"></div>
            <span class="popular-pill">MOST POPULAR</span>
            <div class="pricing-card-content">
              <div class="pricing-card-head">
                <span class="eyebrow eyebrow--light">${escapeHtml(plan.eyebrow)}</span>
                <div class="pricing-price-row">
                  <span class="pricing-currency">KES</span>
                  <span class="pricing-amount tabular-nums" data-ph="price">${escapeHtml(displayPrice)}</span>
                  <span class="pricing-period">${escapeHtml(displayPeriod)}</span>
                </div>
                <p class="pricing-sub">${escapeHtml(plan.subtitle)}</p>
              </div>
              <ul class="pricing-features">${featuresHtml}</ul>
              <a
                href="${buildWhatsAppUrl(waMessage)}"
                class="btn-pill btn-pill--white pricing-cta"
                data-book-section="Membership"
                data-book-label="${escapeHtml(plan.eyebrow)}"
                data-book-note="${escapeHtml(bookNote)}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${escapeHtml(ctaLabel)}
              </a>
            </div>
          </article>
        `;
      }

      return `
        <article class="pricing-card scroll-reveal">
          <div class="pricing-card-head">
            <span class="eyebrow">${escapeHtml(plan.eyebrow)}</span>
            <div class="pricing-price-row">
              <span class="pricing-currency">KES</span>
              <span class="pricing-amount tabular-nums" data-ph="price">${escapeHtml(displayPrice)}</span>
              <span class="pricing-period">${escapeHtml(displayPeriod)}</span>
            </div>
            <p class="pricing-sub">${escapeHtml(plan.subtitle)}</p>
          </div>
          <ul class="pricing-features">${featuresHtml}</ul>
          <a
            href="${buildWhatsAppUrl(waMessage)}"
            class="btn-pill btn-pill--outline pricing-cta"
            data-book-section="Membership"
            data-book-label="${escapeHtml(plan.eyebrow)}"
            data-book-note="${escapeHtml(bookNote)}"
            target="_blank"
            rel="noopener noreferrer"
          >
            ${escapeHtml(ctaLabel)}
          </a>
        </article>
      `;
    })
    .join("");
}

function initPricingToggle() {
  const toggleWrap = document.getElementById("billing-toggle");
  if (!toggleWrap) return;

  toggleWrap.hidden = !CONFIG.showYearlyToggle;
  if (!CONFIG.showYearlyToggle) return;

  const buttons = toggleWrap.querySelectorAll("[data-billing]");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeBillingCycle = btn.getAttribute("data-billing") || "monthly";
      buttons.forEach((b) => b.classList.toggle("is-active", b === btn));
      renderPricingSection();
    });
  });
}

/* ==========================================================================
   PRIVACY & TERMS MODAL
   ========================================================================== */

function initLegalModal() {
  const modal = document.getElementById("legal-modal");
  const openBtn = document.getElementById("open-legal-btn");
  const closeBtn = document.getElementById("close-legal-btn");
  if (!modal || !openBtn || !closeBtn) return;

  const closeModal = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    openBtn.focus();
  };

  openBtn.addEventListener("click", () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeModal();
    }
  });
}

function initLocationMapToggle() {
  const toggleBtn = document.getElementById("map-mode-toggle");
  const svgMap = document.getElementById("location-map-svg");
  const iframeMap = document.getElementById("location-map-iframe");
  const pin = document.getElementById("location-map-pin");
  const coordsBadge = document.getElementById("map-coords-badge");
  if (!toggleBtn || !svgMap || !iframeMap) return;

  toggleBtn.addEventListener("click", () => {
    const showingLive = toggleBtn.getAttribute("aria-pressed") === "true";
    const nextLive = !showingLive;

    if (nextLive && !iframeMap.getAttribute("src")) {
      const embedUrl = iframeMap.getAttribute("data-src");
      if (embedUrl) {
        iframeMap.setAttribute("src", embedUrl);
      }
    }

    iframeMap.hidden = !nextLive;
    svgMap.hidden = nextLive;
    if (pin) pin.hidden = nextLive;
    if (coordsBadge) coordsBadge.hidden = nextLive;
    toggleBtn.setAttribute("aria-pressed", String(nextLive));
    toggleBtn.textContent = nextLive ? "Vector Map" : "Live Map";
  });
}

/* ==========================================================================
   INTERACTIVE ADMIN EDITOR DRAWER / MODAL
   ========================================================================== */

function initAdminEditor() {
  const modal = document.getElementById("admin-modal");
  const openBtn = document.getElementById("open-admin-btn");
  const closeBtn = document.getElementById("close-admin-btn");
  const lockForm = document.getElementById("admin-lock-screen");
  const tokenInput = document.getElementById("admin-token-input");
  const tokenError = document.getElementById("admin-token-error");
  const editorBody = document.getElementById("admin-editor-body");
  const publishBtn = document.getElementById("admin-publish-btn");
  const copyJsBtn = document.getElementById("admin-copy-js-btn");
  const resetBtn = document.getElementById("admin-reset-btn");
  const lockBtn = document.getElementById("admin-lock-btn");
  const statusBar = document.getElementById("admin-status-bar");
  const tabButtons = document.querySelectorAll("[data-admin-tab]");

  if (!modal || !openBtn || !closeBtn || !lockForm || !editorBody) return;

  const getSessionToken = () => {
    try {
      return (window.sessionStorage.getItem(ADMIN_SESSION_TOKEN_KEY) || "").trim();
    } catch {
      return "";
    }
  };

  let isUnlocked = Boolean(getSessionToken());
  let activeAdminTab = "pricing";
  let activeScheduleDay = 0;
  let statusTimer = null;

  const showStatus = (message, tone = "info") => {
    if (!statusBar) return;
    statusBar.textContent = message;
    statusBar.classList.remove("is-error", "is-success");
    if (tone === "error") statusBar.classList.add("is-error");
    if (tone === "success") statusBar.classList.add("is-success");
    statusBar.hidden = false;
    if (statusTimer) window.clearTimeout(statusTimer);
    if (tone !== "error" && tone !== "saving") {
      statusTimer = window.setTimeout(() => {
        statusBar.hidden = true;
      }, 4200);
    }
  };

  const syncLockState = () => {
    isUnlocked = Boolean(getSessionToken());
    lockForm.hidden = isUnlocked;
    editorBody.hidden = !isUnlocked;
    if (publishBtn) publishBtn.hidden = !isUnlocked;
    if (copyJsBtn) copyJsBtn.hidden = !isUnlocked;
    if (resetBtn) resetBtn.hidden = !isUnlocked;
    if (lockBtn) lockBtn.hidden = !isUnlocked;
    if (isUnlocked) {
      renderActiveAdminTab();
    }
  };

  const openAdmin = () => {
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    syncLockState();
    if (!isUnlocked && tokenInput) {
      tokenInput.value = "";
      if (tokenError) tokenError.hidden = true;
      tokenInput.focus();
    } else {
      closeBtn.focus();
    }
  };

  const closeAdmin = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (window.location.hash === "#admin") {
      try {
        window.history.replaceState({}, "", window.location.pathname + window.location.search);
      } catch {
        // Ignore history restrictions
      }
    }
    openBtn.focus();
  };

  // --- Helper for local FileReader image uploads ---
  const readImageFile = (file, onLoaded) => {
    if (!file || !file.type.startsWith("image/")) {
      showStatus("Please select a valid image file.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onLoaded(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  // --- Tab 1: Pricing (KES) ---
  const renderPricingTab = () => {
    const panel = document.getElementById("admin-panel-pricing");
    if (!panel) return;

    panel.innerHTML = `
      <div class="admin-stack">
        <div class="admin-section-bar">
          <p>Edit membership titles, KES pricing, billing notes, features (one per line), and the featured card.</p>
          <button type="button" class="admin-btn admin-btn--accent admin-btn--sm" id="admin-add-plan-btn">+ Add Plan</button>
        </div>
        ${siteData.pricing
          .map(
            (plan, idx) => `
          <div class="admin-card" data-plan-index="${idx}">
            <div class="admin-card-head">
              <strong class="admin-card-title">${escapeHtml(plan.eyebrow || `Plan ${idx + 1}`)}</strong>
              <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" data-delete-plan="${idx}">Delete</button>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span>Plan Title</span>
                <input type="text" class="admin-input" data-plan-field="eyebrow" value="${escapeHtml(plan.eyebrow)}" />
              </label>
              <label class="admin-field">
                <span>KES Price</span>
                <input type="text" class="admin-input" data-plan-field="price" value="${escapeHtml(plan.price)}" />
              </label>
              <label class="admin-field">
                <span>Period Label</span>
                <input type="text" class="admin-input" data-plan-field="period" value="${escapeHtml(plan.period)}" />
              </label>
              <label class="admin-field">
                <span>CTA Button Label</span>
                <input type="text" class="admin-input" data-plan-field="ctaLabel" value="${escapeHtml(plan.ctaLabel || "")}" />
              </label>
            </div>
            <label class="admin-field">
              <span>Billing Note</span>
              <input type="text" class="admin-input" data-plan-field="subtitle" value="${escapeHtml(plan.subtitle)}" />
            </label>
            <label class="admin-field">
              <span>Features (one per line)</span>
              <textarea class="admin-textarea" data-plan-field="features">${escapeHtml((plan.features || []).join("\n"))}</textarea>
            </label>
            <label class="admin-checkbox-row">
              <input type="checkbox" data-plan-field="featured" ${plan.featured ? "checked" : ""} />
              <span>Featured ("MOST POPULAR" dark card with notch)</span>
            </label>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    panel.querySelector("#admin-add-plan-btn")?.addEventListener("click", () => {
      siteData.pricing.push({
        eyebrow: "NEW PLAN",
        price: "3,000",
        yearlyPrice: "30,000",
        period: "/mo",
        yearlyPeriod: "/yr",
        subtitle: "Flexible training access",
        features: ["Full gym floor access", "Locker & shower access"],
        ctaLabel: "Choose Plan",
        featured: false
      });
      persistSiteData(showStatus);
      renderPricingSection();
      renderPricingTab();
    });

    panel.querySelectorAll("[data-delete-plan]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-delete-plan"));
        siteData.pricing.splice(idx, 1);
        persistSiteData(showStatus);
        renderPricingSection();
        renderPricingTab();
      });
    });

    panel.querySelectorAll(".admin-card[data-plan-index]").forEach((cardEl) => {
      const idx = Number(cardEl.getAttribute("data-plan-index"));
      cardEl.querySelectorAll("[data-plan-field]").forEach((input) => {
        const field = input.getAttribute("data-plan-field");
        const eventName = input.type === "checkbox" ? "change" : "input";

        input.addEventListener(eventName, () => {
          const plan = siteData.pricing[idx];
          if (!plan) return;
          if (field === "featured") {
            plan.featured = input.checked;
          } else if (field === "features") {
            plan.features = input.value.split("\n");
          } else {
            plan[field] = input.value;
          }
          if (field === "eyebrow") {
            const titleEl = cardEl.querySelector(".admin-card-title");
            if (titleEl) titleEl.textContent = input.value || `Plan ${idx + 1}`;
          }
          persistSiteData(showStatus);
          renderPricingSection();
        });
      });
    });
  };

  // --- Tab 2: Training Schedule ---
  const renderScheduleTab = () => {
    const panel = document.getElementById("admin-panel-schedule");
    if (!panel) return;
    const rows = siteData.schedule[activeScheduleDay] || [];

    panel.innerHTML = `
      <div class="admin-stack">
        <div class="admin-section-bar">
          <div class="admin-day-pills" role="group" aria-label="Select weekday">
            ${DAY_LABELS.map(
              (label, idx) =>
                `<button type="button" class="admin-day-pill ${idx === activeScheduleDay ? "is-active" : ""}" data-admin-day="${idx}">${label}</button>`
            ).join("")}
          </div>
          <button type="button" class="admin-btn admin-btn--accent admin-btn--sm" id="admin-add-class-btn">+ Add Class Row</button>
        </div>

        ${
          rows.length === 0
            ? `<div class="admin-card"><p class="admin-lock-hint">No group classes scheduled for ${DAY_LABELS[activeScheduleDay]} (displays Open Gym Floor empty state on the live site).</p></div>`
            : rows
                .map(
                  (row, rIdx) => `
              <div class="admin-card" data-class-index="${rIdx}">
                <div class="admin-card-head">
                  <strong class="admin-card-title">${escapeHtml(row.time)} — ${escapeHtml(row.name)}</strong>
                  <button type="button" class="admin-btn admin-btn--danger admin-btn--sm" data-delete-class="${rIdx}">Delete</button>
                </div>
                <div class="admin-grid-2">
                  <label class="admin-field">
                    <span>Time</span>
                    <input type="text" class="admin-input" data-class-field="time" value="${escapeHtml(row.time)}" />
                  </label>
                  <label class="admin-field">
                    <span>Class Name</span>
                    <input type="text" class="admin-input" data-class-field="name" value="${escapeHtml(row.name)}" />
                  </label>
                  <label class="admin-field">
                    <span>Focus / Duration</span>
                    <input type="text" class="admin-input" data-class-field="meta" value="${escapeHtml(row.meta)}" />
                  </label>
                  <label class="admin-field">
                    <span>Coach</span>
                    <input type="text" class="admin-input" data-class-field="coach" value="${escapeHtml(row.coach)}" />
                  </label>
                </div>
              </div>
            `
                )
                .join("")
        }
      </div>
    `;

    panel.querySelectorAll("[data-admin-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeScheduleDay = Number(btn.getAttribute("data-admin-day"));
        refreshScheduleView(activeScheduleDay);
        renderScheduleTab();
      });
    });

    panel.querySelector("#admin-add-class-btn")?.addEventListener("click", () => {
      siteData.schedule[activeScheduleDay].push({
        time: "17:30",
        name: "Strength & Conditioning",
        meta: "Full-Body • 50 min",
        coach: "Coach Brian"
      });
      persistSiteData(showStatus);
      refreshScheduleView(activeScheduleDay);
      renderScheduleTab();
    });

    panel.querySelectorAll("[data-delete-class]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const rIdx = Number(btn.getAttribute("data-delete-class"));
        siteData.schedule[activeScheduleDay].splice(rIdx, 1);
        persistSiteData(showStatus);
        refreshScheduleView(activeScheduleDay);
        renderScheduleTab();
      });
    });

    panel.querySelectorAll(".admin-card[data-class-index]").forEach((cardEl) => {
      const rIdx = Number(cardEl.getAttribute("data-class-index"));
      cardEl.querySelectorAll("[data-class-field]").forEach((input) => {
        const field = input.getAttribute("data-class-field");
        input.addEventListener("input", () => {
          const item = siteData.schedule[activeScheduleDay]?.[rIdx];
          if (!item) return;
          item[field] = input.value;
          const titleEl = cardEl.querySelector(".admin-card-title");
          if (titleEl) titleEl.textContent = `${item.time} — ${item.name}`;
          persistSiteData(showStatus);
          refreshScheduleView(activeScheduleDay);
        });
      });
    });
  };

  // --- Tab 3: Coaches ---
  const renderCoachesTab = () => {
    const panel = document.getElementById("admin-panel-coaches");
    if (!panel) return;

    panel.innerHTML = `
      <div class="admin-stack">
        <div class="admin-section-bar">
          <p>Update coach profiles or add/remove slides in the live Coaches carousel.</p>
          <button type="button" class="admin-btn admin-btn--accent admin-btn--sm" id="admin-add-coach-btn">+ Add Coach Slide</button>
        </div>
        ${siteData.coaches
          .map(
            (coach, idx) => `
          <div class="admin-card" data-coach-card="${idx}">
            <div class="admin-card-head">
              <strong class="admin-card-title">${escapeHtml(coach.name || `Coach ${idx + 1}`)}</strong>
              <button
                type="button"
                class="admin-btn admin-btn--danger admin-btn--sm"
                data-delete-coach="${idx}"
                ${siteData.coaches.length <= 1 ? "disabled" : ""}
              >
                Remove
              </button>
            </div>
            <div class="admin-grid-2">
              <label class="admin-field">
                <span>Name</span>
                <input type="text" class="admin-input" data-coach-field="name" value="${escapeHtml(coach.name)}" />
              </label>
              <label class="admin-field">
                <span>Specialty</span>
                <input type="text" class="admin-input" data-coach-field="specialty" value="${escapeHtml(coach.specialty)}" />
              </label>
            </div>
            <div class="admin-media-row">
              <img class="admin-thumb" src="${escapeHtml(coach.image)}" alt="" />
              <div class="admin-media-controls">
                <label class="admin-field">
                  <span>Photo URL or Data URI</span>
                  <input type="text" class="admin-input" data-coach-field="image" value="${escapeHtml(coach.image)}" />
                </label>
                <div class="admin-file-row">
                  <label class="admin-btn admin-btn--ghost admin-btn--sm admin-file-label">
                    Upload Image
                    <input type="file" accept="image/*" data-coach-file="${idx}" />
                  </label>
                </div>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    panel.querySelector("#admin-add-coach-btn")?.addEventListener("click", () => {
      const nextIdx = siteData.coaches.length;
      siteData.coaches.push({
        name: `Coach ${nextIdx + 1}`,
        specialty: "Strength & Conditioning",
        image: DEFAULT_COACHES[0].image,
        slotLabel: `COACH ${nextIdx + 1} • 520×680 PORTRAIT`
      });
      persistSiteData(showStatus);
      refreshCoachesDeck(nextIdx);
      renderCoachesTab();
    });

    panel.querySelectorAll("[data-delete-coach]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (siteData.coaches.length <= 1) return;
        const idx = Number(btn.getAttribute("data-delete-coach"));
        siteData.coaches.splice(idx, 1);
        persistSiteData(showStatus);
        refreshCoachesDeck(Math.max(0, idx - 1));
        renderCoachesTab();
      });
    });

    panel.querySelectorAll(".admin-card[data-coach-card]").forEach((cardEl) => {
      const idx = Number(cardEl.getAttribute("data-coach-card"));
      const thumb = cardEl.querySelector(".admin-thumb");

      cardEl.querySelectorAll("[data-coach-field]").forEach((input) => {
        const field = input.getAttribute("data-coach-field");
        input.addEventListener("input", () => {
          const coach = siteData.coaches[idx];
          if (!coach) return;
          coach[field] = input.value;
          if (field === "name") {
            const titleEl = cardEl.querySelector(".admin-card-title");
            if (titleEl) titleEl.textContent = input.value || `Coach ${idx + 1}`;
          }
          if (field === "image" && thumb) {
            thumb.src = input.value;
          }
          persistSiteData(showStatus);
          refreshCoachesDeck(idx);
        });
      });

      const fileInput = cardEl.querySelector("[data-coach-file]");
      fileInput?.addEventListener("change", () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        readImageFile(file, (dataUrl) => {
          const coach = siteData.coaches[idx];
          if (!coach) return;
          coach.image = dataUrl;
          const urlInput = cardEl.querySelector('[data-coach-field="image"]');
          if (urlInput) urlInput.value = dataUrl;
          if (thumb) thumb.src = dataUrl;
          persistSiteData(showStatus);
          refreshCoachesDeck(idx);
        });
      });
    });
  };

  // --- Tab 4: Photos & Placeholders ---
  const renderMediaTab = () => {
    const panel = document.getElementById("admin-panel-media");
    if (!panel) return;
    const phActive = document.body.classList.contains("show-ph");

    const mediaSlots = [
      { key: "heroSubject", label: "Hero Subject Image", value: siteData.media.heroSubject },
      { key: "heroStatMember", label: "Hero Stat Portrait (166×192)", value: siteData.media.heroStatMember },
      { key: "aboutClub", label: "About Island Portrait (580×760)", value: siteData.media.aboutClub },
      ...FACILITIES_META.map((fac, idx) => ({
        key: `facility:${idx}`,
        label: `Facility ${idx + 1}: ${fac.title}`,
        value: siteData.media.facilities[idx] || ""
      }))
    ];

    panel.innerHTML = `
      <div class="admin-stack">
        <div class="admin-switch-card">
          <div>
            <strong>Show Placeholder Audit Outlines (?ph=1)</strong>
            <p>Highlights unconfirmed prices, hours, coach names, and image slots with dashed red outlines.</p>
          </div>
          <button
            type="button"
            class="admin-switch"
            id="admin-ph-switch"
            role="switch"
            aria-checked="${phActive ? "true" : "false"}"
            aria-label="Toggle placeholder audit outlines"
          ></button>
        </div>

        ${mediaSlots
          .map(
            (slot) => `
          <div class="admin-card" data-media-slot="${slot.key}">
            <div class="admin-card-head">
              <strong class="admin-card-title">${escapeHtml(slot.label)}</strong>
            </div>
            <div class="admin-media-row">
              <img class="admin-thumb" src="${escapeHtml(slot.value)}" alt="" />
              <div class="admin-media-controls">
                <label class="admin-field">
                  <span>Image URL or Data URI</span>
                  <input type="text" class="admin-input" data-media-url value="${escapeHtml(slot.value)}" />
                </label>
                <div class="admin-file-row">
                  <label class="admin-btn admin-btn--ghost admin-btn--sm admin-file-label">
                    Upload Local Image
                    <input type="file" accept="image/*" data-media-file />
                  </label>
                </div>
              </div>
            </div>
          </div>
        `
          )
          .join("")}
      </div>
    `;

    const phSwitch = panel.querySelector("#admin-ph-switch");
    phSwitch?.addEventListener("click", () => {
      const next = !document.body.classList.contains("show-ph");
      setPlaceholderMode(next);
      phSwitch.setAttribute("aria-checked", String(next));
      showStatus(next ? "Placeholder audit mode enabled (?ph=1)." : "Placeholder audit mode hidden.");
    });

    const applyMediaValue = (key, value) => {
      if (key.startsWith("facility:")) {
        const idx = Number(key.split(":")[1]);
        siteData.media.facilities[idx] = value;
        refreshFacilitiesSlider();
      } else {
        siteData.media[key] = value;
        renderMediaSlots();
      }
      persistSiteData(showStatus);
    };

    panel.querySelectorAll(".admin-card[data-media-slot]").forEach((cardEl) => {
      const key = cardEl.getAttribute("data-media-slot");
      const thumb = cardEl.querySelector(".admin-thumb");
      const urlInput = cardEl.querySelector("[data-media-url]");
      const fileInput = cardEl.querySelector("[data-media-file]");

      urlInput?.addEventListener("input", () => {
        if (thumb) thumb.src = urlInput.value;
        applyMediaValue(key, urlInput.value);
      });

      fileInput?.addEventListener("change", () => {
        const file = fileInput.files?.[0];
        if (!file) return;
        readImageFile(file, (dataUrl) => {
          if (urlInput) urlInput.value = dataUrl;
          if (thumb) thumb.src = dataUrl;
          applyMediaValue(key, dataUrl);
        });
      });
    });
  };

  const renderActiveAdminTab = () => {
    const panels = {
      pricing: document.getElementById("admin-panel-pricing"),
      schedule: document.getElementById("admin-panel-schedule"),
      coaches: document.getElementById("admin-panel-coaches"),
      media: document.getElementById("admin-panel-media")
    };

    Object.entries(panels).forEach(([key, el]) => {
      if (el) el.hidden = key !== activeAdminTab;
    });

    tabButtons.forEach((btn) => {
      const isSelected = btn.getAttribute("data-admin-tab") === activeAdminTab;
      btn.classList.toggle("is-active", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });

    if (activeAdminTab === "pricing") renderPricingTab();
    else if (activeAdminTab === "schedule") renderScheduleTab();
    else if (activeAdminTab === "coaches") renderCoachesTab();
    else if (activeAdminTab === "media") renderMediaTab();
  };

  refreshAdminView = () => {
    if (isUnlocked && !modal.hidden) {
      renderActiveAdminTab();
    }
  };

  // --- Wire Admin Triggers & Controls ---
  openBtn.addEventListener("click", (event) => {
    event.preventDefault();
    openAdmin();
  });

  closeBtn.addEventListener("click", closeAdmin);

  modal.addEventListener("click", (event) => {
    if (event.target === modal) closeAdmin();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      closeAdmin();
    }
  });

  window.addEventListener("hashchange", () => {
    if (window.location.hash === "#admin" && modal.hidden) {
      openAdmin();
    }
  });

  if (window.location.hash === "#admin") {
    openAdmin();
  }

  lockForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const enteredToken = (tokenInput?.value || "").trim();
    if (!enteredToken) {
      if (tokenError) {
        tokenError.textContent = "Please enter your Admin Token.";
        tokenError.hidden = false;
      }
      tokenInput?.focus();
      return;
    }

    try {
      window.sessionStorage.setItem(ADMIN_SESSION_TOKEN_KEY, enteredToken);
    } catch {
      if (tokenError) {
        tokenError.textContent = "Unable to store session token in this browser tab.";
        tokenError.hidden = false;
      }
      return;
    }

    if (tokenError) tokenError.hidden = true;
    if (tokenInput) tokenInput.value = "";
    syncLockState();
    showStatus("Admin editor unlocked for this browser tab.", "success");
  });

  lockBtn?.addEventListener("click", () => {
    try {
      window.sessionStorage.removeItem(ADMIN_SESSION_TOKEN_KEY);
    } catch {
      // Ignore storage restrictions
    }
    syncLockState();
    if (statusBar) statusBar.hidden = true;
    tokenInput?.focus();
  });

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeAdminTab = btn.getAttribute("data-admin-tab") || "pricing";
      renderActiveAdminTab();
    });
  });

  publishBtn?.addEventListener("click", async () => {
    const token = getSessionToken();
    if (!token) {
      syncLockState();
      if (tokenError) {
        tokenError.textContent = "Enter your Admin Token to publish live updates.";
        tokenError.hidden = false;
      }
      tokenInput?.focus();
      return;
    }

    publishBtn.disabled = true;
    const prevLabel = publishBtn.textContent;
    publishBtn.textContent = "Publishing…";
    showStatus("Publishing live updates to Cloudflare…", "saving");

    try {
      const response = await fetch(CONFIG.apiEndpoint, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(serializeSiteData())
      });

      if (response.status === 401 || response.status === 403) {
        try {
          window.sessionStorage.removeItem(ADMIN_SESSION_TOKEN_KEY);
        } catch {
          // Ignore storage restrictions
        }
        syncLockState();
        if (statusBar) statusBar.hidden = true;
        if (tokenError) {
          tokenError.textContent = "Invalid or unauthorized Admin Token. Please re-enter and try again.";
          tokenError.hidden = false;
        }
        tokenInput?.focus();
        return;
      }

      if (!response.ok) {
        let errDetail = `HTTP ${response.status}`;
        try {
          const errJson = await response.json();
          errDetail = errJson?.error || errJson?.message || errDetail;
        } catch {
          // Non-JSON error body
        }
        throw new Error(errDetail);
      }

      try {
        const resJson = await response.json();
        const returnedPayload = extractConfigPayload(resJson);
        if (returnedPayload && (returnedPayload.pricing || returnedPayload.schedule || returnedPayload.coaches || returnedPayload.photos || returnedPayload.media)) {
          siteData = mergeSiteData(cloneDefaultData(), returnedPayload);
        }
      } catch {
        // Empty/non-JSON 200/204 response is fine; keep current siteData
      }

      try {
        window.localStorage.setItem(CACHE_STORAGE_KEY, JSON.stringify(serializeSiteData()));
      } catch {
        // Ignore storage quota issues
      }

      applySiteDataToDom();
      showStatus("Published live to Cloudflare and cached locally.", "success");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Network error";
      showStatus(
        `Publish failed (${message}). Edits remain cached locally — retry or use "Copy JS Snippet".`,
        "error"
      );
    } finally {
      publishBtn.disabled = false;
      publishBtn.textContent = prevLabel || "Publish Live to Cloudflare";
    }
  });

  resetBtn?.addEventListener("click", () => {
    try {
      window.localStorage.removeItem(CACHE_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    siteData = cloneDefaultData();
    applySiteDataToDom();
    showStatus("Reset to default content locally. Publish to update live site.", "info");
  });

  copyJsBtn?.addEventListener("click", async () => {
    const jsBlock = [
      "// Confirmed Big T Fitness data block — paste into app.js",
      `const DEFAULT_COACHES = ${JSON.stringify(siteData.coaches, null, 2)};`,
      "",
      `const DEFAULT_SCHEDULE = ${JSON.stringify(siteData.schedule, null, 2)};`,
      "",
      `const DEFAULT_PRICING = ${JSON.stringify(siteData.pricing, null, 2)};`,
      "",
      `const DEFAULT_MEDIA = ${JSON.stringify(siteData.media, null, 2)};`
    ].join("\n");

    try {
      await navigator.clipboard.writeText(jsBlock);
      showStatus("JS snippet copied to clipboard.", "success");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = jsBlock;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showStatus("JS snippet copied to clipboard.", "success");
    }
  });
}
