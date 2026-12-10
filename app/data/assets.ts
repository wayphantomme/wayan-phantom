/** Cloudinary assets from folder `ai-automation` (dwsapeq3m). */

export const cld = (path: string, transform = "c_limit,w_1400,f_auto,q_auto") =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/${transform}/${path}`;

export const brandAssets = {
  /** Local marks — header/PWA only; hero uses portrait */
  logoIcon: "/logo-icon.jpg",
  logoWordmark: "/logo-wordmark.jpg",
  logoHero: "/logo-wordmark.jpg",
  logoOriginal: "/auto-wayphantomme-logo.png",
  logoCloudinary: cld(
    "v1796045131/auto-wayphantomme-logo_ualae9.png",
    "c_limit,w_800,f_auto,q_auto"
  ),
  /** Cloudinary folder `profile` — primary hero portrait, width-capped */
  portrait: cld(
    "v1782827206/PHANTOM_1_i65isx.png",
    "c_limit,w_960,f_auto,q_auto"
  ),
  portraitAvatar: cld(
    "v1782827206/PHANTOM_1_i65isx.png",
    "c_fill,g_face,w_160,h_160,f_auto,q_auto"
  ),
  portraitAlt: cld(
    "v1782827209/PHANTOM_2_xhg3ef.png",
    "c_limit,w_960,f_auto,q_auto"
  ),
  profile: cld(
    "v1782827137/Phantom_Profile_PNG_tj3wpz.png",
    "c_limit,w_960,f_auto,q_auto"
  ),
};

/** PDF page → JPG preview (Cloudinary) */
export const cldPdf = (path: string) =>
  `https://res.cloudinary.com/dwsapeq3m/image/upload/f_jpg,pg_1,q_auto,w_900/${path}`;

/**
 * Full certificate documents (landscape / letter).
 * Not Credly badges — those live in `badgeImages`.
 */
export const certificateImages = [
  {
    id: "n8n-level1",
    title: "n8n Level 1",
    issuer: "n8n",
    src: cld("v1785467733/n8n_gr6o33.jpg", "c_limit,w_1200,f_auto,q_auto"),
  },
  {
    id: "n8n-qs101",
    title: "QS101 n8n Quickstart",
    issuer: "n8n Academy",
    src: cld(
      "v1796347388/n8n-academy/n8n-quickstart-certificate-frompdf.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "n8n-101",
    title: "N8N101 Essentials",
    issuer: "n8n Academy",
    src: cld(
      "v1796347389/n8n-academy/n8n101-certificate-frompdf.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "n8n-102",
    title: "N8N102 Integrations",
    issuer: "n8n Academy",
    src: cld(
      "v1796347389/n8n-academy/n8n102-certificate-frompdf.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "n8n-103",
    title: "N8N103 In Practice",
    issuer: "n8n Academy",
    src: cld(
      "v1796347390/n8n-academy/n8n103-certificate-frompdf.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "n8n-ai201",
    title: "AI201 Introduction to Agents",
    issuer: "n8n Academy",
    src: cld(
      "v1796347391/n8n-academy/ai201-certificate-frompdf.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "make-ai-agent-cert",
    title: "Make AI Agent Builder",
    issuer: "Make Academy",
    src: cld(
      "v1796043787/5ac5a476-aa29-4ce9-a30c-da10600f26f9.png",
      "c_limit,w_1200,f_auto,q_auto"
    ),
  },
  {
    id: "zapier-jumpstart",
    title: "Zapier Jumpstart",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044017/certificate-Wayan-Phantom-Megaditha-Zapier-Jumpstart_bh5wad.pdf"
    ),
  },
  {
    id: "zapier-chat",
    title: "Chat — Turn AI conversations into action",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044021/certificate-Wayan-Phantom-Megaditha-01-Chat--Turn-AI-conversations_fpl7in.pdf"
    ),
  },
  {
    id: "zapier-delegate",
    title: "Delegate — Let AI take action for you",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044020/certificate-Wayan-Phantom-Megaditha-02-Delegate--Let-AI-take-actio_skibjv.pdf"
    ),
  },
  {
    id: "zapier-automate",
    title: "Automate — Put repetitive work on autopilot",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044021/certificate-Wayan-Phantom-Megaditha-03-Automate--Put-repetitive-wo_kwu7am.pdf"
    ),
  },
  {
    id: "zapier-engineer",
    title: "Engineer — Build AI systems",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044019/certificate-Wayan-Phantom-Megaditha-04-Engineer--Build-AI-systems-_acmi7i.pdf"
    ),
  },
  {
    id: "zapier-admin",
    title: "Admin Essentials — Govern AI as an admin",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044019/certificate-Wayan-Phantom-Megaditha-Admin-Essentials--Govern-AI-as_gl3bib.pdf"
    ),
  },
  {
    id: "zapier-atl",
    title: "AI Transformation Leaders",
    issuer: "Zapier",
    src: cldPdf(
      "v1796044018/certificate-Wayan-Phantom-Megaditha-AI-Transformation-Leaders--Mak_kuwtsh.pdf"
    ),
  },
];

/** Square Credly / platform badges — keep separate from certificates */
export const badgeImages = [
  {
    id: "make-ai-agent-badge",
    title: "Make AI Agent Builder",
    issuer: "Make · Credly",
    href: "https://www.credly.com/badges/99780a15-09db-4891-a121-ee9ff9c06a92/linked_in_profile",
    src: cld(
      "v1796044024/ai-agent-builder.1_kw9pml.png",
      "c_limit,w_320,f_auto,q_auto"
    ),
  },
];

/** Crop to the visual preview — avoid tiny unreadable page chrome */
const shot = (path: string) =>
  cld(path, "c_fill,g_east,w_960,h_640,f_auto,q_auto");

/**
 * Labeled public-template screenshots (visual crop only).
 * Folder mixes n8n / Make / Zapier — never show unlabeled as “n8n only”.
 */
export const scenarioShots = [
  {
    id: "n8n-meeting",
    platform: "n8n",
    title: "Meeting → Monday tasks",
    src: shot("v1796043972/ff2cbe01-29c2-42ff-8106-c22fc65ba05e.png"),
  },
  {
    id: "make-airtable",
    platform: "Make",
    title: "Lead capture → Airtable + Slack",
    src: shot("v1796043854/06b25bee-e42f-49c6-95d1-051d8d71570d.png"),
  },
  {
    id: "make-datastore",
    platform: "Make",
    title: "Webhook → Data Store",
    src: shot("v1796043976/bb0895cb-f049-44ed-b856-944b7b971637.png"),
  },
  {
    id: "zapier-calendar",
    platform: "Zapier",
    title: "Calendar → Sheets log",
    src: shot("v1796043961/b63c0689-f582-431b-a058-c31e826a5c51.png"),
  },
  {
    id: "zapier-forms-inbox",
    platform: "Zapier",
    title: "Forms → inbox",
    src: shot("v1796043953/914b9ea3-55af-4192-8a34-4121651af3e8.png"),
  },
  {
    id: "zapier-request-tracker",
    platform: "Zapier",
    title: "Requests → Sheets",
    src: shot("v1796043909/619720d0-daef-4d25-946d-0ca7f245bcd1.png"),
  },
];

/** @deprecated use scenarioShots */
export const workflowScreens = scenarioShots.map((s) => s.src);

/** Face-aware crop so people are not clipped to ceiling/floor */
const communityShot = (path: string, extra = "") =>
  cld(
    path,
    `c_fill,g_auto:face,w_900,h_720,f_jpg,q_auto${extra ? `,${extra}` : ""}`
  );

/**
 * Curated unique community shots only.
 * Excluded: Digifest trio banner (IMG_7049/7050), near-dupes IMG_7042≈7036,
 * IMG_6664≈6663, IMG_6645/6646≈6644.
 */
export const communityGallery = [
  {
    id: "digifest-stage",
    alt: "Bali Digifest stage certificate moment",
    src: communityShot("v1796044642/IMG_6883_ylgywn.jpg"),
  },
  {
    id: "builders-workshop",
    alt: "Leading a builders workshop",
    src: communityShot("v1796044639/IMG_7022_csnrep.jpg"),
  },
  {
    id: "stikom-class",
    alt: "Campus workshop group at STIKOM Bali",
    src: communityShot("v1796044639/IMG_7035_trv5nw.jpg"),
  },
  {
    id: "infinity-cert",
    alt: "Infinity event certificate recognition",
    src: communityShot("v1796044646/IMG_6663_q4emtk.heic"),
  },
  {
    id: "stikom-talk",
    alt: "Speaking on stage at a campus tech event",
    src: communityShot("v1796044638/IMG_6644_g2nkju.heic"),
  },
];
