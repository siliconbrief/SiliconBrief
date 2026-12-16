const socials = [
  { label: "Email", href: "mailto:leonsmedia@iflytalent.com", icon: "mail" },
  { label: "TikTok", href: "https://www.tiktok.com/@siliconbrief", icon: "tiktok" },
  { label: "Instagram", href: "https://www.instagram.com/siliconbrief/", icon: "instagram" },
  { label: "X", href: "https://x.com/siliconbrief", icon: "x" },
  { label: "YouTube", href: "https://www.youtube.com/@siliconbrief", icon: "youtube" },
];

const links = [
  { title: "Inquiries", href: "mailto:leonsmedia@iflytalent.com", icon: "mail", initials: "IN", pinned: true },
  { title: "CapCut", href: "https://www.capcut.com/tools/seed-audio-1-5?utm_medium=social&utm_source=tiktok&utm_campaign=siliconbrief_&utm_content=websocialunique", image: "logos/tiles/CapCut.webp?v=dce5e96d", initials: "CC" },
  { title: "Flashforge Creator 5 Pro", href: "https://flashforge.sjv.io/6kY7nK", image: "logos/tiles/Flashforge Creator 5 Pro.webp?v=f63909e0", initials: "FF" },
  { title: "DJI Mic Mini 2", href: "https://www.amazon.es/dp/B0G39C97WQ?maas=maas_adg_A6726963C0EDFB646BC7CBE8518B35CF_afap_abs&ref_=aa_maas&tag=maas", image: "logos/tiles/DJI Mic Mini 2.webp?v=b15fbe13", imageFit: "trim-padding", initials: "DJ" },
  { title: "PixVerse", href: "https://pixverse.onelink.me/0gRx/siliconbrief", image: "logos/tiles/PixVerse.webp?v=90fcba83", initials: "PV" },
  { title: "RayNeo iO Smart Glasses", href: "https://dada.link/zWtQhg", image: "logos/tiles/RayNeo iO.webp?v=7f3cf503", imageFit: "product-only", initials: "RN" },
  { title: "Hollyland: Lark A2", href: "https://amzn.to/3Saelhk", image: "logos/tiles/Hollyland Lark A2.webp?v=a1ea3f82", imageFit: "trim-padding", initials: "HL" },
  { title: "DJI Mic 3", href: "https://www.amazon.es/dp/B0F995J8FR?maas=maas_adg_1EF40E594BC225D0410F85911A37CAE6_afap_abs&ref_=aa_maas&tag=maas", image: "logos/tiles/DJI Mic 3.webp?v=06959621", imageFit: "trim-padding", initials: "DJ" },
  { title: "DJI Mic Mini 2", href: "https://www.amazon.co.uk/dp/B0DDL8WGH5?maas=maas_adg_290279E6BAAC432EDA7787C903910BE3_afap_abs&ref_=aa_maas&tag=maas", image: "logos/tiles/DJI Mic Mini 2.webp?v=b15fbe13", imageFit: "trim-padding", initials: "DJ" },
  { title: "Dreamina", href: "https://dreamina.capcut.com/ai-tool/home/?need_login=true&utm_medium=social&utm_source=tiktok&utm_campaign=siliconbrief", image: "logos/tiles/Dreamina.webp?v=a4cd313c", initials: "DR" },
  { title: "RayNeo Air 4 Pro", href: "https://bit.ly/4wO77xQ", image: "logos/tiles/RayNeo Air 4.webp?v=ee522f44", imageFit: "cover", initials: "RN" },
  { title: "Vmake Labs", href: "https://vmake.ai/creative-templates/brainrot-marketing?utm_source=tt&utm_medium=kocl&utm_campaign=VM_Web_tt_EN_bt_d4_siliconbrief", image: "logos/tiles/VMake.webp?v=44bcb1b0", initials: "VM" },
  { title: "Dola", href: "https://www.dola.com/", image: "logos/tiles/Dola.webp?v=68bfe120", initials: "DO" },
  { title: "Halliday", href: "https://bit.ly/siliconbriefhallidayg2", image: "logos/tiles/Halliday.webp?v=f818ddc0", imageFit: "cover", initials: "HA" },
  { title: "TIMO", href: "https://yilink.ai/products/timo-ai-social?utm_source=tiktok&utm_medium=social&utm_campaign=about_the_dialogue&utm_content=siliconbrief_v01_product_demo", image: "logos/tiles/TIMO Robot.webp?v=d9b78fb4", initials: "TI" },
  { title: "Fotor", href: "https://fotor.me/4nGjQ2K", image: "logos/tiles/Fotor.webp?v=fc93709f", initials: "FT" },
  { title: "AliExpress: Smart Glasses", href: "https://s.click.aliexpress.com/e/_c3SwB4yZ", image: "logos/tiles/AliExpress Smart Glasses.webp?v=ecee2a71", initials: "PL" },
  { title: "AliExpress: Team Link", href: "https://s.click.aliexpress.com/e/_c43JGvEv?af=SiliconBrief", image: "logos/tiles/AliExpress.webp?v=fad8f455", initials: "TL" },
  { title: "CrePal", href: "https://crepal.ai/main", image: "logos/tiles/CrePal.webp?v=36fb3c61", initials: "CP" },
  { title: "Verdent", href: "https://www.verdent.ai/?id=700917", image: "logos/tiles/Verdent.webp?v=3bf44238", initials: "VE" },
  { title: "Hollyland: Lark A1", href: "https://amzn.to/4bzbjJv", image: "logos/tiles/Hollyland.webp?v=52f279e4", initials: "HL" },
  { title: "Typeless", href: "https://www.typeless.com/?via=leon-sweeting", image: "logos/tiles/Typeless.webp?v=f5f0f6f7", initials: "TY" },
  { title: "Trip.com", href: "https://www.trip.com/t/8ebm0xr7mT2", image: "logos/tiles/Trip.webp?v=5b07faf2", initials: "TR" },
];

const orderedLinks = [...links].sort((a, b) => Number(Boolean(b.pinned)) - Number(Boolean(a.pinned)));

const icons = {
  mail: `
    <svg class="icon-line" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-10 6L2 7"></path>
    </svg>
  `,
  tiktok: `
    <svg class="icon-brand" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path>
    </svg>
  `,
  youtube: `
    <svg class="icon-brand" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"></path>
    </svg>
  `,
  instagram: `
    <svg class="icon-brand" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"></path>
    </svg>
  `,
  x: `
    <svg class="icon-brand" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"></path>
    </svg>
  `,
  pin: `
    <svg class="icon-solid" viewBox="0 0 384 512" aria-hidden="true">
      <path d="M32 32C32 14.3 46.3 0 64 0H320c17.7 0 32 14.3 32 32s-14.3 32-32 32H290.5l11.4 148.2c36.7 19.9 65.7 53.2 79.5 94.7l1 3c3.3 9.8 1.6 20.5-4.4 28.8s-15.7 13.3-26 13.3H32c-10.3 0-19.9-4.9-26-13.3s-7.7-19.1-4.4-28.8l1-3c13.8-41.5 42.8-74.8 79.5-94.7L93.5 64H64C46.3 64 32 49.7 32 32zM160 384h64v96c0 17.7-14.3 32-32 32s-32-14.3-32-32V384z"></path>
    </svg>
  `,
  share: `
    <svg class="icon-line" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"></path>
      <path d="m16 6-4-4-4 4"></path>
      <path d="M12 2v13"></path>
    </svg>
  `,
};

const socialsContainer = document.querySelector("[data-socials]");
const linksContainer = document.querySelector("[data-links]");
const toast = document.querySelector("[data-toast]");

socialsContainer.innerHTML = socials
  .map((item) => {
    const content = icons[item.icon] || `<span aria-hidden="true">${item.text}</span>`;
    if (item.action === "share") {
      return `
        <button class="social-link" type="button" data-copy-link aria-label="${item.label}">
          ${content}
        </button>
      `;
    }

    const external = item.href.startsWith("http");
    const target = external ? ` target="_blank" rel="noopener noreferrer"` : "";

    return `
      <a class="social-link" href="${item.href}" aria-label="${item.label}"${target}>
        ${content}
      </a>
    `;
  })
  .join("");

const copyButton = document.querySelector("[data-copy-link]");

linksContainer.innerHTML = orderedLinks
  .map((item, index) => {
    // The first few logos are on screen straight away; the rest load as they come near.
    const loading = index < 8 ? "eager" : "lazy";
    const logo = item.image
      ? `<img src="${item.image}" alt="" width="44" height="44" loading="${loading}" decoding="async">`
      : item.icon
        ? icons[item.icon]
        : `<span aria-hidden="true">${item.initials}</span>`;
    const external = item.href.startsWith("http");
    const target = external ? ` target="_blank" rel="noopener noreferrer"` : "";
    const pin = item.pinned ? `<span class="pin-marker" aria-hidden="true">${icons.pin}</span>` : "";
    // A built-in icon (not a brand logo) gets a glass square, like the social icons.
    const glass = !item.image && item.icon ? " data-glass" : "";

    return `
      <a class="link-card" href="${item.href}"${target}>
        <span class="logo-slot"${glass} data-image-fit="${item.imageFit || "contain"}">${logo}</span>
        <span class="link-title">${item.title}</span>
        ${pin}
      </a>
    `;
  })
  .join("");

// Liquid-glass highlight: on a computer, a soft glare follows the mouse across a card.
linksContainer.addEventListener(
  "pointermove",
  (event) => {
    const card = event.pointerType === "mouse" ? event.target.closest(".link-card") : null;
    if (!card) return;
    const box = card.getBoundingClientRect();
    card.style.setProperty("--glare-x", `${event.clientX - box.left}px`);
    card.style.setProperty("--glare-y", `${event.clientY - box.top}px`);
  },
  { passive: true },
);

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const url = window.location.href;

    try {
      await navigator.clipboard.writeText(url);
      showToast("Link copied");
    } catch {
      showToast(url);
    }
  });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 1800);
}

// ---------------------------------------------------------------------------
// Animated 3D mesh-network background
//
// One fixed canvas behind the page. The dots live in a 3D space that reaches
// back behind the screen: far ones are small, dim and slow, near ones are big
// and bright. Dots close together in that space are linked, and now and then
// a signal runs along a few links. The camera sways gently, turns toward the
// mouse, and rises as the page scrolls, which is what makes the depth show.
//
// Kept cheap on purpose: no library, at most 60 frames a second (30 on phones
// unless you are scrolling, because the glass cards re-blur whatever moves
// behind them), canvas sharpness capped at 2x, and the browser pauses it while
// the tab is hidden.
// ---------------------------------------------------------------------------
(() => {
  const canvas = document.querySelector("[data-mesh]");
  const ctx = canvas ? canvas.getContext("2d") : null;
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const FOCAL = 700; // camera distance in px; smaller = stronger perspective
  const DEPTH = 820; // how far the space reaches behind the screen
  const FRONT = -175; // how far it reaches in front (those dots are soft blurs)
  const PIVOT = DEPTH * 0.45; // the depth the camera turns around
  const FAR_SCALE = FOCAL / (FOCAL + DEPTH); // drawn size of the farthest dots
  const EDGE = 120; // px a dot may drift off-screen before it wraps round
  const SCROLL_LIFT = 0.22; // how much the camera rises per px scrolled
  const SIGNAL_SPEED = 300; // px per second

  // Link looks, from faint and thin (far away or stretched) to bright and thick.
  const linkStyles = [
    { alpha: 0.13, width: 0.8 },
    { alpha: 0.23, width: 0.9 },
    { alpha: 0.36, width: 1 },
    { alpha: 0.52, width: 1.25 },
    { alpha: 0.72, width: 1.6 },
  ];
  const linkLevels = linkStyles.map(() => []);
  const glow = makeSprite([
    [0, "rgba(255, 255, 255, 1)"],
    [0.09, "rgba(186, 230, 253, 1)"],
    [0.2, "rgba(56, 149, 255, 0.5)"],
    [0.5, "rgba(30, 110, 235, 0.12)"],
    [1, "rgba(30, 110, 235, 0)"],
  ]);
  const blur = makeSprite([
    [0, "rgba(96, 170, 255, 0.5)"],
    [0.55, "rgba(60, 140, 255, 0.3)"],
    [1, "rgba(60, 140, 255, 0)"],
  ]);

  let width = 0;
  let height = 0;
  let reach = 0; // longest link, measured in the 3D space
  let pointerReach = 0; // how far, in screen px, dots reach out to the mouse
  let maxSignals = 0;
  let frameGap = 0; // shortest time between frames, in seconds
  let nodes = [];
  let signals = [];
  let pointer = null;
  let turnX = 0; // camera turn toward the mouse, eased
  let turnY = 0;
  let clock = 0;
  let lastFrame = 0;
  let lastScroll = 0;

  // A soft round sprite, painted once and then stamped for every dot.
  function makeSprite(stops) {
    const sprite = document.createElement("canvas");
    sprite.width = 64;
    sprite.height = 64;
    const paint = sprite.getContext("2d");
    const gradient = paint.createRadialGradient(32, 32, 0, 32, 32, 32);
    stops.forEach(([at, colour]) => gradient.addColorStop(at, colour));
    paint.fillStyle = gradient;
    paint.fillRect(0, 0, 64, 64);
    return sprite;
  }

  function setup() {
    const sharpness = Math.min(window.devicePixelRatio || 1, 2);
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = Math.round(width * sharpness);
    canvas.height = Math.round(height * sharpness);
    ctx.setTransform(sharpness, 0, 0, sharpness, 0, 0);

    const phone = width < 620;
    reach = phone ? 200 : 235;
    pointerReach = 190;
    maxSignals = phone ? 4 : 9;
    frameGap = phone ? 1 / 32 : 1 / 65;

    // Enough dots that each has about six neighbours within reach, however
    // big the screen. The space widens with depth, so most dots are far away.
    const nearCube = (FOCAL + FRONT) ** 3;
    const farCube = (FOCAL + DEPTH) ** 3;
    const volume = (width * height * (farCube - nearCube)) / (3 * FOCAL * FOCAL);
    const count = Math.round(Math.min(440, Math.max(60, (6 * volume) / (4.19 * reach ** 3))));

    signals = [];
    nodes = Array.from({ length: count }, () => {
      const z = Math.cbrt(nearCube + Math.random() * (farCube - nearCube)) - FOCAL;
      const scale = FOCAL / (FOCAL + z);
      const direction = Math.random() * Math.PI * 2;
      const speed = 7 + Math.random() * 11;
      return {
        x: (Math.random() * (width + EDGE * 2) - EDGE - width / 2) / scale,
        y: (Math.random() * (height + EDGE * 2) - EDGE - height / 2) / scale,
        z,
        vx: Math.cos(direction) * speed,
        vy: Math.sin(direction) * speed,
        vz: (Math.random() - 0.5) * 14,
        sx: 0, // where it lands on screen, and how big, after the camera
        sy: 0,
        scale: 1,
        light: 0, // 0 = invisible, 1 = full brightness
        soft: false, // in front of the screen: drawn as an out-of-focus blur
      };
    });
  }

  function gap(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
  }

  // Start a signal from one dot to a nearby one. It hops on when it lands.
  function launchSignal(from, hops, cameFrom) {
    const options = [];
    nodes.forEach((node, index) => {
      if (index !== from && index !== cameFrom && !node.soft && node.light > 0.22 && gap(nodes[from], node) < reach * 0.9) {
        options.push(index);
      }
    });
    if (!options.length) return;
    signals.push({ from, to: options[Math.floor(Math.random() * options.length)], progress: 0, hops });
  }

  function update(seconds) {
    clock += seconds;

    // Camera: a slow sway, plus a turn toward the mouse that eases in and out.
    const ease = 1 - Math.exp(-seconds * 3.5);
    turnX += ((pointer ? (pointer.x / width - 0.5) * 0.24 : 0) - turnX) * ease;
    turnY += ((pointer ? (pointer.y / height - 0.5) * 0.17 : 0) - turnY) * ease;
    const yaw = turnX + Math.sin(clock * 0.13) * 0.075;
    const pitch = turnY + Math.sin(clock * 0.1 + 1.3) * 0.05;
    const cosYaw = Math.cos(yaw);
    const sinYaw = Math.sin(yaw);
    const cosPitch = Math.cos(pitch);
    const sinPitch = Math.sin(pitch);
    const lift = window.scrollY * SCROLL_LIFT;
    const spanX = width + EDGE * 2;
    const spanY = height + EDGE * 2;

    nodes.forEach((node) => {
      node.x += node.vx * seconds;
      node.y += node.vy * seconds;
      node.z += node.vz * seconds;
      if (node.z < FRONT || node.z > DEPTH) {
        node.vz = -node.vz;
        node.z = Math.min(DEPTH, Math.max(FRONT, node.z));
      }

      // Turn the space around the camera, then flatten it onto the screen.
      const dz = node.z - PIVOT;
      const x1 = node.x * cosYaw + dz * sinYaw;
      const z1 = dz * cosYaw - node.x * sinYaw;
      const y1 = node.y * cosPitch + z1 * sinPitch - lift;
      const depth = Math.max(-FOCAL * 0.5, z1 * cosPitch - node.y * sinPitch + PIVOT);
      node.scale = FOCAL / (FOCAL + depth);
      node.sx = width / 2 + x1 * node.scale;
      node.sy = height / 2 + y1 * node.scale;

      // A dot that leaves one side of the screen comes back in on the other.
      if (node.sx < -EDGE) {
        node.x += spanX / node.scale;
        node.sx += spanX;
      } else if (node.sx > width + EDGE) {
        node.x -= spanX / node.scale;
        node.sx -= spanX;
      }
      if (node.sy < -EDGE) {
        node.y += spanY / node.scale;
        node.sy += spanY;
      } else if (node.sy > height + EDGE) {
        node.y -= spanY / node.scale;
        node.sy -= spanY;
      }

      // Brightness: far dots fade into the dark, and so does the lower screen.
      const nearness = Math.min(1, Math.max(0, (node.scale - FAR_SCALE) / (1 - FAR_SCALE)));
      const shade = 1 - 0.3 * Math.min(1, Math.max(0, node.sy / height));
      node.soft = node.scale > 1.02;
      node.light = (0.24 + 0.76 * nearness ** 1.1) * shade;
    });

    signals = signals.filter((signal) => {
      const a = nodes[signal.from];
      const b = nodes[signal.to];
      signal.progress += (seconds * SIGNAL_SPEED) / Math.max(30, Math.hypot(a.sx - b.sx, a.sy - b.sy));
      if (signal.progress < 1) return true;
      if (signal.hops > 0) launchSignal(signal.to, signal.hops - 1, signal.from);
      return false;
    });

    if (signals.length < maxSignals && Math.random() < seconds * 2.2) {
      launchSignal(Math.floor(Math.random() * nodes.length), 2 + Math.floor(Math.random() * 4), -1);
    }
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    // Links between dots that are close in the 3D space, sorted into brightness
    // levels so each level is a single stroke.
    linkLevels.forEach((level) => {
      level.length = 0;
    });
    const reachSquared = reach * reach;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      if (a.soft) continue;
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x - b.x;
        if (dx > reach || dx < -reach || b.soft) continue;
        const dy = a.y - b.y;
        const dz = a.z - b.z;
        const squared = dx * dx + dy * dy + dz * dz;
        if (squared >= reachSquared) continue;
        const strength = (1 - Math.sqrt(squared) / reach) * Math.min(a.light, b.light);
        linkLevels[Math.min(4, Math.floor(Math.sqrt(strength) * 5.2))].push(a.sx, a.sy, b.sx, b.sy);
      }
    }
    linkLevels.forEach((points, level) => {
      ctx.beginPath();
      for (let k = 0; k < points.length; k += 4) {
        ctx.moveTo(points[k], points[k + 1]);
        ctx.lineTo(points[k + 2], points[k + 3]);
      }
      if (level > 2) {
        // A wide, faint pass under the nearest links gives them a neon bloom.
        ctx.lineWidth = 4.5;
        ctx.strokeStyle = "rgba(56, 149, 255, 0.09)";
        ctx.stroke();
      }
      ctx.lineWidth = linkStyles[level].width;
      ctx.strokeStyle = `rgba(74, 148, 255, ${linkStyles[level].alpha})`;
      ctx.stroke();
    });

    // On a computer, nearby dots reach out to the mouse.
    if (pointer) {
      ctx.lineWidth = 1;
      nodes.forEach((node) => {
        const distance = Math.hypot(node.sx - pointer.x, node.sy - pointer.y);
        if (node.soft || distance >= pointerReach) return;
        ctx.strokeStyle = `rgba(125, 211, 252, ${(1 - distance / pointerReach) * 0.75 * node.light})`;
        ctx.beginPath();
        ctx.moveTo(node.sx, node.sy);
        ctx.lineTo(pointer.x, pointer.y);
        ctx.stroke();
      });
    }

    nodes.forEach((node) => {
      if (node.soft) {
        // In front of the screen: a large, faint, out-of-focus blur.
        const size = 46 + (node.scale - 1) * 190;
        ctx.globalAlpha = 0.26;
        ctx.drawImage(blur, node.sx - size / 2, node.sy - size / 2, size, size);
        return;
      }
      const nearness = (node.scale - FAR_SCALE) / (1 - FAR_SCALE);
      const size = 5 + 28 * nearness ** 1.5;
      ctx.globalAlpha = Math.min(1, node.light * 1.2 + 0.1);
      ctx.drawImage(glow, node.sx - size / 2, node.sy - size / 2, size, size);
    });
    ctx.globalAlpha = 1;

    // Signals: a bright head with a short fading tail, sized by how near it is.
    signals.forEach((signal) => {
      const a = nodes[signal.from];
      const b = nodes[signal.to];
      const tail = Math.max(0, signal.progress - 0.45);
      const x = a.sx + (b.sx - a.sx) * signal.progress;
      const y = a.sy + (b.sy - a.sy) * signal.progress;
      const tailX = a.sx + (b.sx - a.sx) * tail;
      const tailY = a.sy + (b.sy - a.sy) * tail;
      const near = Math.min(1, (a.scale + b.scale) / 2);
      const trail = ctx.createLinearGradient(tailX, tailY, x, y);
      trail.addColorStop(0, "rgba(125, 211, 252, 0)");
      trail.addColorStop(1, "rgba(224, 242, 254, 0.95)");
      ctx.strokeStyle = trail;
      ctx.lineWidth = 0.8 + near;
      ctx.beginPath();
      ctx.moveTo(tailX, tailY);
      ctx.lineTo(x, y);
      ctx.stroke();
      const head = 10 + 20 * near;
      ctx.drawImage(glow, x - head / 2, y - head / 2, head, head);
    });
  }

  function frame(now) {
    window.requestAnimationFrame(frame);
    const seconds = (now - lastFrame) / 1000;
    // Hold to the frame cap, except while scrolling, when depth should track the page.
    const scrolling = window.scrollY !== lastScroll;
    if (seconds < (scrolling ? 1 / 65 : frameGap)) return;
    lastFrame = now;
    lastScroll = window.scrollY;
    update(Math.min(seconds, 0.05));
    draw();
  }

  setup();
  update(0);
  draw();
  canvas.classList.add("is-live");
  if (reducedMotion) return; // one still frame, no movement

  window.requestAnimationFrame(frame);

  window.addEventListener(
    "pointermove",
    (event) => {
      pointer = event.pointerType === "mouse" ? { x: event.clientX, y: event.clientY } : null;
    },
    { passive: true },
  );
  document.documentElement.addEventListener("mouseleave", () => {
    pointer = null;
  });

  // Rebuild after a real resize or rotation. A phone's address bar sliding
  // away changes the height a little, which is ignored.
  let resizeTimer;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      if (canvas.clientWidth !== width || Math.abs(canvas.clientHeight - height) > 160) {
        setup();
        update(0);
        draw();
      }
    }, 150);
  });
})();
