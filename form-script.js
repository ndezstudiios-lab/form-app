/* ======================================================================= */
/*  CONFIG                                                                 */
/* ======================================================================= */

const AGENCY_EMAIL = "ndezstudiios@gmail.com";

const WEB3FORMS_ACCESS_KEY = "e4f8b5d4-11b4-4449-ab57-e4a700855a49";

const DRAFT_KEY = "ndez-draft-v2";

/* ======================================================================= */
/*  DATA LAYER                                                             */
/* ======================================================================= */

const SERVICE_CARDS = [
  { id: "brand",     group: "brand",   name: "Brand Development",        desc: "Identity, positioning & strategy",       icon: "✦" },
  { id: "logo",      group: "logo",    name: "Logo Design",              desc: "A mark that represents you",             icon: "◆" },
  { id: "graphic",   group: "graphic", name: "Graphic Design",           desc: "Print & digital visual assets",          icon: "▲" },
  { id: "webdesign", group: "web",     name: "Web Design",               desc: "How your site looks and feels",          icon: "◧" },
  { id: "webdev",    group: "web",     name: "Web Development",          desc: "How your site works, end to end",        icon: "◨" },
  { id: "webfull",   group: "web",     name: "Web Design & Development", desc: "A full website build, start to finish",  icon: "⬡" },
  { id: "social",    group: "social",  name: "Social Media",             desc: "Content, platforms & strategy",          icon: "◎" },
  { id: "other",     group: "other",   name: "Something else",           desc: "Not listed here? Tell us about it",      icon: "✧" },
];

const GROUP_ORDER = ["brand", "logo", "graphic", "web", "social", "other"];
const GROUP_TITLES = {
  brand: "Brand Development", logo: "Logo Design", graphic: "Graphic Design",
  web: "Web Design & Development", social: "Social Media", other: "Your Project",
};
const GROUP_SUBS = {
  brand: "Help us understand who you are and where you're headed.",
  logo: "Let's get a feel for the mark you have in mind.",
  graphic: "Tell us what needs designing.",
  web: "Let's scope the site.",
  social: "Let's set the content direction.",
  other: "Tell us what you have in mind.",
};

const PERSONALITY_OPTIONS = ["Professional","Modern","Premium","Friendly","Bold","Minimal","Creative","Innovative","Trustworthy","Fun","Traditional"];

const QUESTION_BANK = {
  brand: [
    { id: "business_name", section: "Business", question: "What is the name of your business?", type: "text", required: true },
    { id: "business_does", section: "Business", question: "What does your business do?", type: "textarea", required: true },
    { id: "products_services", section: "Business", question: "What products or services do you offer?", type: "textarea", required: true },
    { id: "mission", section: "Business", question: "What is your mission?", type: "textarea", required: false },
    { id: "vision", section: "Business", question: "What is your vision?", type: "textarea", required: false },
    { id: "target_audience", section: "Audience", question: "Who is your target audience?", type: "textarea", required: true },
    { id: "problem_solved", section: "Audience", question: "What problem do you solve for them?", type: "textarea", required: true },
    { id: "customer_type", section: "Audience", question: "What type of customers are you trying to attract?", type: "textarea", required: false },
    { id: "competitors", section: "Positioning", question: "Who are your main competitors?", type: "textarea", required: false },
    { id: "differentiation", section: "Positioning", question: "What makes you different from them?", type: "textarea", required: true },
    { id: "brand_memory", section: "Positioning", question: "What should customers remember about your brand?", type: "textarea", required: false },
    { id: "personality", section: "Personality", question: "Which characteristics describe your brand?", description: "Select as many as apply.", type: "multi_choice", required: true, options: PERSONALITY_OPTIONS },
    { id: "has_brand", section: "Existing Brand", question: "Do you already have a brand identity?", type: "single_choice", required: true, options: ["Yes", "No", "Partially"] },
    { id: "brand_materials_upload", section: "Existing Brand", question: "Upload your existing brand materials", type: "file", required: false, showIf: { id: "has_brand", in: ["Yes"] } },
    { id: "brand_partial_elements", section: "Existing Brand", question: "Which elements already exist?", type: "textarea", required: false, showIf: { id: "has_brand", in: ["Partially"] } },
  ],
  logo: [
    { id: "business_name", section: "Business", question: "What is the business name?", type: "text", required: true },
    { id: "logo_communicate", section: "Direction", question: "What should the logo communicate about your business?", type: "textarea", required: true },
    { id: "logo_style", section: "Direction", question: "Do you have a preferred logo style?", type: "single_choice", required: false, options: ["Minimal","Modern","Classic","Playful","Luxury","Bold","Hand-drawn","Not sure"] },
    { id: "logo_symbols", section: "Direction", question: "Are there symbols or ideas you want incorporated?", type: "textarea", required: false },
    { id: "logo_avoid", section: "Direction", question: "Are there symbols, colors, or styles you want to avoid?", type: "textarea", required: false },
    { id: "logo_usage", section: "Direction", question: "Where will the logo primarily be used?", type: "multi_choice", required: false, options: ["Website","Print","Social media","Signage","Packaging","Apparel","Other"] },
    { id: "has_guidelines", section: "Existing Materials", question: "Do you have existing brand guidelines?", type: "single_choice", required: true, options: ["Yes","No"] },
    { id: "materials_upload", section: "Existing Materials", question: "Upload existing brand materials, if available", type: "file", required: false },
    { id: "logo_examples", section: "References", question: "Share examples of logos you like", description: "Paste links or describe them — you can attach images below too.", type: "textarea", required: false },
    { id: "logo_examples_upload", section: "References", question: "Attach reference images", type: "file", required: false },
  ],
  graphic: [
    { id: "design_type", section: "Project", question: "What type of design do you need?", type: "multi_choice", required: true, options: ["Poster","Flyer","Brochure","Business card","Advertisement","Presentation","Packaging","Infographic","Social media graphic","Other"] },
    { id: "design_purpose", section: "Project", question: "What is the design for?", type: "textarea", required: true },
    { id: "design_quantity", section: "Project", question: "How many designs do you need?", type: "number", required: true },
    { id: "design_must_include", section: "Project", question: "What information must appear on the design?", type: "textarea", required: false },
    { id: "design_dimensions", section: "Project", question: "What size or dimensions are required?", type: "text", required: false },
    { id: "design_usage_location", section: "Project", question: "Where will the design be used?", type: "text", required: false },
    { id: "has_references", section: "References", question: "Do you have examples of designs you like?", type: "single_choice", required: false, options: ["Yes","No"] },
    { id: "references_like", section: "References", question: "What do you like about those examples?", type: "textarea", required: false, showIf: { id: "has_references", in: ["Yes"] } },
    { id: "references_upload", section: "References", question: "Attach reference files or images", type: "file", required: false, showIf: { id: "has_references", in: ["Yes"] } },
    { id: "avoid_styles", section: "References", question: "Are there styles you want to avoid?", type: "textarea", required: false },
  ],
  web: [
    { id: "website_purpose", section: "Purpose", question: "What is the main purpose of the website?", type: "single_choice", required: true, options: ["Business website","Portfolio","E-commerce","Booking","Lead generation","Blog","Online service","Community","Other"] },
    { id: "visitor_action", section: "Purpose", question: "What should visitors do on the website?", type: "textarea", required: true },
    { id: "target_audience", section: "Purpose", question: "Who is your target audience?", type: "textarea", required: true },
    { id: "pages", section: "Pages", question: "Which pages do you need?", type: "multi_choice", required: true, options: ["Home","About","Services","Portfolio","Contact","Blog","Shop","FAQ","Booking","Other"] },
    { id: "features", section: "Features", question: "Which features do you need?", type: "multi_choice", required: false, options: ["Contact form","Online payments","Booking system","E-commerce","User accounts","Newsletter","Blog","Search","Maps","Social media integration","Animations","Other"] },
    { id: "existing_assets", section: "Existing Assets", question: "Which of these do you already have?", type: "multi_choice", required: false, options: ["Logo","Brand guidelines","Website content","Photos","Videos","Domain","Hosting"] },
    { id: "has_existing_website", section: "Existing Website", question: "Do you already have a website?", type: "single_choice", required: true, options: ["Yes","No"] },
    { id: "current_website_url", section: "Existing Website", question: "What is your current website URL?", type: "url", required: false, showIf: { id: "has_existing_website", in: ["Yes"] } },
    { id: "current_website_like", section: "Existing Website", question: "What do you like about your current website?", type: "textarea", required: false, showIf: { id: "has_existing_website", in: ["Yes"] } },
    { id: "current_website_fix", section: "Existing Website", question: "What problems do you want fixed?", type: "textarea", required: false, showIf: { id: "has_existing_website", in: ["Yes"] } },
    { id: "liked_websites", section: "References", question: "What websites do you like?", type: "textarea", required: false },
    { id: "liked_websites_why", section: "References", question: "What do you like about them?", type: "textarea", required: false },
    { id: "avoid_websites", section: "References", question: "Are there websites whose style you want to avoid?", type: "textarea", required: false },
  ],
  social: [
    { id: "platforms", section: "Platforms", question: "Which platforms are you focused on?", type: "multi_choice", required: true, options: ["Instagram","Facebook","TikTok","LinkedIn","X","YouTube","Other"] },
    { id: "social_goals", section: "Goals", question: "What are your goals?", type: "multi_choice", required: true, options: ["Brand awareness","Grow audience","Generate leads","Increase sales","Build community","Educate audience","Promote products/services","Other"] },
    { id: "content_types", section: "Content", question: "What type of content do you want?", type: "multi_choice", required: false, options: ["Educational","Promotional","Entertaining","Inspirational","Behind the scenes","Product/service showcases","Customer stories","Industry information","Other"] },
    { id: "post_frequency", section: "Content", question: "How frequently do you want to post?", type: "single_choice", required: false, options: ["Daily","3–5 times a week","Weekly","Biweekly","Monthly","Not sure yet"] },
    { id: "has_content_assets", section: "Content", question: "Do you already have photos or videos to use?", type: "single_choice", required: false, options: ["Yes","No","Some"] },
    { id: "content_creator", section: "Content", question: "Who creates the content — you, us, or both?", type: "text", required: false },
    { id: "admired_accounts", section: "References", question: "What accounts or brands do you admire?", type: "textarea", required: false },
  ],
  other: [
    { id: "other_description", section: "Tell us more", question: "What are you looking for?", description: "Describe the project so we can scope it properly.", type: "textarea", required: true },
    { id: "other_upload", section: "Tell us more", question: "Attach any reference files", type: "file", required: false },
  ],
};

const DETAILS_QUESTIONS = [
  { id: "goal", section: "Project Goals", question: "What is the main goal of this project?", type: "textarea", required: true },
  { id: "problem", section: "Project Goals", question: "What problem are you trying to solve?", type: "textarea", required: true },
  { id: "success", section: "Project Goals", question: "What would make this project successful?", type: "textarea", required: true },
  { id: "has_deadline", section: "Timeline", question: "Do you have a deadline?", type: "single_choice", required: true, options: ["Yes","No"] },
  { id: "target_date", section: "Timeline", question: "What is your target completion date?", type: "date", required: false, showIf: { id: "has_deadline", in: ["Yes"] } },
  { id: "deadline_reason", section: "Timeline", question: "Why is this deadline important?", type: "textarea", required: false, showIf: { id: "has_deadline", in: ["Yes"] } },
];

/* ======================================================================= */
/*  PRICING                                                               */
/* ======================================================================= */

const CURRENCY = "KSh ";

const PRICING = {
  brand: {
    field: "has_brand",
    mode: "max",
    fallback: [30000, 150000],
    ranges: { "Yes": [50000, 250000], "Partially": [30000, 150000], "No": [20000, 100000] },
  },
  logo: {
    field: "logo_style",
    mode: "max",
    fallback: [15000, 80000],
    ranges: {
      Minimal: [15000, 60000], Modern: [20000, 80000], Classic: [20000, 90000],
      Playful: [15000, 70000], Luxury: [50000, 250000], Bold: [25000, 100000],
      "Hand-drawn": [30000, 150000], "Not sure": [15000, 80000],
    },
  },
  graphic: {
    field: "design_type",
    mode: "sum",
    fallback: [5000, 30000],
    ranges: {
      Poster: [5000, 25000], Flyer: [5000, 25000], Brochure: [15000, 80000],
      "Business card": [5000, 20000], Advertisement: [5000, 30000],
      Presentation: [10000, 50000], Packaging: [30000, 200000],
      Infographic: [10000, 60000], "Social media graphic": [3000, 15000],
      Other: [5000, 30000],
    },
  },
  webdesign: {
    field: "website_purpose",
    mode: "max",
    fallback: [50000, 250000],
    ranges: {
      "Business website": [50000, 250000], Portfolio: [40000, 180000],
      "E-commerce": [150000, 800000], Booking: [80000, 400000],
      "Lead generation": [60000, 300000], Blog: [50000, 220000],
      "Online service": [100000, 600000], Community: [150000, 900000],
      Other: [50000, 300000],
    },
  },
  webdev: {
    field: "website_purpose",
    mode: "max",
    fallback: [80000, 400000],
    ranges: {
      "Business website": [80000, 400000], Portfolio: [60000, 300000],
      "E-commerce": [250000, 1200000], Booking: [150000, 700000],
      "Lead generation": [100000, 500000], Blog: [80000, 350000],
      "Online service": [200000, 1000000], Community: [300000, 1500000],
      Other: [80000, 500000],
    },
  },
  webfull: {
    field: "website_purpose",
    mode: "max",
    fallback: [120000, 600000],
    ranges: {
      "Business website": [120000, 600000], Portfolio: [90000, 450000],
      "E-commerce": [300000, 1500000], Booking: [180000, 800000],
      "Lead generation": [130000, 650000], Blog: [100000, 400000],
      "Online service": [250000, 1200000], Community: [350000, 1800000],
      Other: [120000, 700000],
    },
  },
  social: {
    field: "post_frequency",
    mode: "max",
    fallback: [15000, 80000],
    ranges: {
      Daily: [80000, 250000], "3–5 times a week": [40000, 150000],
      Weekly: [15000, 60000], Biweekly: [10000, 40000],
      Monthly: [8000, 30000], "Not sure yet": [15000, 80000],
    },
  },
  other: {
    field: "other_description",
    mode: "max",
    fallback: [10000, 100000],
    ranges: {},
  },
};

const money = (n) => CURRENCY + n.toLocaleString("en-US");
const nice = (n) => {
  const step = n < 1000 ? 50 : n < 5000 ? 500 : n < 20000 ? 1000 : n < 100000 ? 5000 : 10000;
  return Math.max(step, Math.round(n / step) * step);
};

function projectRange() {
  let lo = 0;
  let hi = 0;
  const labels = [];

  state.selectedServices.forEach((serviceId) => {
    const pricing = PRICING[serviceId];
    if (!pricing) return;
    const value = state.answers[pricing.field];
    const keys = [].concat(value || []).filter((key) => pricing.ranges[key]);
    const ranges = keys.length ? keys.map((key) => pricing.ranges[key]) : [pricing.fallback];
    const range = pricing.mode === "sum"
      ? ranges.reduce((sum, item) => [sum[0] + item[0], sum[1] + item[1]], [0, 0])
      : ranges.reduce((mostExpensive, item) => item[1] > mostExpensive[1] ? item : mostExpensive);
    lo += range[0];
    hi += range[1];
    labels.push(SERVICE_CARDS.find((card) => card.id === serviceId)?.name || serviceId);
  });

  return { lo, hi, labels };
}

function budgetOptions() {
  const { lo: lowRaw, hi: highRaw } = projectRange();
  if (!highRaw) {
    return [`Under ${money(nice(10000))}`, `${money(nice(10000))} – ${money(nice(50000))}`, `${money(nice(50000))}+`, "I'm not sure yet"];
  }

  const lo = nice(lowRaw);
  const hi = nice(highRaw);
  const middle1 = nice(lo + (hi - lo) / 3);
  const middle2 = nice(lo + 2 * (hi - lo) / 3);
  const middle = lo < middle1 && middle1 < middle2 && middle2 < hi
    ? [`${money(lo)} – ${money(middle1)}`, `${money(middle1)} – ${money(middle2)}`, `${money(middle2)} – ${money(hi)}`]
    : [`${money(lo)} – ${money(hi)}`];

  return [`Under ${money(lo)}`, ...middle, `${money(hi)}+`, "I'm not sure yet"];
}

function resolvedQuestionOptions(question) {
  return question.optionsFn ? question.optionsFn(state) : question.options;
}

function budgetHint() {
  const { labels } = projectRange();
  if (!labels.length) return "A range is fine — this just helps us scope the right solution.";
  const monthly = state.selectedServices.includes("social");
  return "These ranges are tailored to: " + labels.join(" + ") + "." + (monthly ? " Social media work is usually budgeted per month." : "");
}

// A saved budget that no longer fits the chosen services/project type is cleared.
function pruneBudget() {
  const b = state.answers.budget;
  if (!isEmpty(b) && !budgetOptions().includes(b)) delete state.answers.budget;
}

const BUDGET_QUESTIONS = [
  { id: "budget", section: "Budget", question: "What is your estimated budget?", description: "A range is fine — this just helps us scope the right solution.", descriptionFn: budgetHint, type: "single_choice", required: true, optionsFn: budgetOptions },
];

const CLIENT_FIELDS = [
  { id: "full_name",     label: "Full name",                          type: "text",     required: true,  placeholder: "Jane Doe" },
  { id: "business_name", label: "Business / organization name",       type: "text",     required: true,  placeholder: "Acme Studio" },
  { id: "email",         label: "Email",                              type: "email",    required: true,  placeholder: "hello@yourcompany.com" },
  { id: "phone",         label: "Phone / WhatsApp",                   type: "text",     required: true,  placeholder: "+254 700 000 000" },
  { id: "website",       label: "Website",                            type: "url",      required: false, placeholder: "https://yourcompany.com" },
  { id: "social",        label: "Social media links",                 type: "text",     required: false, placeholder: "@yourhandle" },
  { id: "location",      label: "Business location",                  type: "text",     required: true,  placeholder: "City, Country" },
  { id: "industry",      label: "Industry",                           type: "text",     required: true,  placeholder: "e.g. Hospitality, Retail, Tech" },
  { id: "description",   label: "Short description of the business",  type: "textarea", required: true,  placeholder: "A sentence or two about what you do." },
];

/* ======================================================================= */
/*  HELPERS                                                                */
/* ======================================================================= */

function genProjectId() {
  const year = new Date().getFullYear();
  const n = Math.floor(10000 + Math.random() * 90000);
  return "NDEZ-" + year + "-" + n;
}

function isEmpty(v) {
  if (v === undefined || v === null) return true;
  if (Array.isArray(v)) return v.length === 0;
  if (typeof v === "string") return v.trim() === "";
  return false;
}

function isVisible(q, answers) {
  if (!q.showIf) return true;
  const val = answers[q.showIf.id];
  if (Array.isArray(val)) return val.some((v) => q.showIf.in.includes(v));
  return q.showIf.in.includes(val);
}

function buildVisibleQuestions(selectedGroups) {
  const used = new Set();
  const map = {};
  selectedGroups.forEach((g) => {
    map[g] = QUESTION_BANK[g].filter((q) => {
      if (used.has(q.id)) return false;
      used.add(q.id);
      return true;
    });
  });
  return map;
}

function formatAnswerValue(v) {
  if (Array.isArray(v)) {
    if (v.length === 0) return "—";
    if (typeof v[0] === "object") return v.map((f) => f.name).join(", ");
    return v.join(", ");
  }
  return v;
}

function buildBriefText({ projectId, clientInfo, selectedServices, answers, steps }) {
  const lines = [];
  const hr = "────────────────────────────────────────────";
  const pad = (s, n) => (s + " ".repeat(n)).slice(0, n);

  lines.push("NEW PROJECT BRIEF");
  lines.push(hr);
  lines.push("");
  lines.push("Project ID:  " + projectId);
  lines.push("");

  lines.push("CLIENT INFORMATION");
  lines.push(hr);
  CLIENT_FIELDS.forEach((f) => {
    lines.push("  " + pad(f.label, 32) + "  " + (clientInfo[f.id] || "—"));
  });
  lines.push("");

  const serviceNames = selectedServices
    .map((id) => (SERVICE_CARDS.find((c) => c.id === id) || {}).name)
    .filter(Boolean);
  lines.push("SERVICES REQUESTED");
  lines.push(hr);
  if (serviceNames.length === 0) lines.push("  —");
  else serviceNames.forEach((n) => lines.push("  • " + n));
  lines.push("");

  steps.filter((s) => s.kind === "questions").forEach((s) => {
    const visible = s.questions.filter((q) => isVisible(q, answers) && !isEmpty(answers[q.id]));
    if (visible.length === 0) return;
    lines.push(s.title.toUpperCase());
    lines.push(hr);
    visible.forEach((q) => {
      lines.push("");
      lines.push("  " + q.question);
      lines.push("  → " + formatAnswerValue(answers[q.id]));
    });
    lines.push("");
  });

  lines.push(hr);
  lines.push("Sent from the Ndezstudiio project intake form");
  return lines.join("\n");
}

function buildMailtoLink({ projectId, clientInfo, selectedServices, answers, steps }) {
  const subject = "New project brief — " + projectId + " — " + (clientInfo.business_name || clientInfo.full_name || "");
  let body = buildBriefText({ projectId, clientInfo, selectedServices, answers, steps });
  if (body.length > 1800) body = body.slice(0, 1800) + "\n\n[Brief truncated — full details saved elsewhere.]";
  return "mailto:" + AGENCY_EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
}

async function sendBrief({ projectId, clientInfo, selectedServices, answers, steps }) {
  const briefText = buildBriefText({ projectId, clientInfo, selectedServices, answers, steps });
  const serviceNames = selectedServices
    .map((id) => (SERVICE_CARDS.find((c) => c.id === id) || {}).name)
    .filter(Boolean)
    .join(", ") || "—";

  const res = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: "New project brief — " + projectId + " — " + (clientInfo.business_name || clientInfo.full_name || ""),
      from_name: "Ndezstudiio Intake",
      email: clientInfo.email || "",
      "Project ID": projectId,
      "Client name": clientInfo.full_name || "—",
      "Business": clientInfo.business_name || "—",
      "Email": clientInfo.email || "—",
      "Phone": clientInfo.phone || "—",
      "Location": clientInfo.location || "—",
      "Industry": clientInfo.industry || "—",
      "Services": serviceNames,
      "Full brief": briefText,
    }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) throw new Error(data.message || "Submission failed");
  return data;
}

function getContactForm() {
  return document.querySelector('form[name="contact"]');
}

function formatNetlifyValue(v) {
  if (Array.isArray(v)) return v.join(", ");
  if (v === undefined || v === null) return "";
  return String(v);
}

function syncNetlifyFormFields() {
  const form = getContactForm();
  if (!form) return;

  form.querySelectorAll('[data-netlify-field]').forEach((node) => node.remove());

  const fieldEntries = [];
  Object.keys(state.clientInfo || {}).forEach((key) => {
    const value = state.clientInfo[key];
    if (!isEmpty(value)) fieldEntries.push([key, formatNetlifyValue(value)]);
  });
  Object.keys(state.answers || {}).forEach((key) => {
    const value = state.answers[key];
    if (!isEmpty(value)) fieldEntries.push([key, formatNetlifyValue(value)]);
  });
  if (state.projectId) fieldEntries.push(["project_id", state.projectId]);
  if (state.selectedServices && state.selectedServices.length) fieldEntries.push(["services", state.selectedServices.join(", ")]);

  const seen = new Set();
  fieldEntries.forEach(([key, value]) => {
    if (!key || seen.has(key)) return;
    seen.add(key);
    const hidden = document.createElement("input");
    hidden.type = "hidden";
    hidden.name = key;
    hidden.value = value;
    hidden.dataset.netlifyField = key;
    form.appendChild(hidden);
  });
}

async function submitToNetlify() {
  const form = getContactForm();
  if (!form) return;
  syncNetlifyFormFields();

  const formData = new FormData(form);
  formData.set("form-name", "contact");

  const response = await fetch("/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(formData).toString(),
  });

  if (!response.ok) {
    throw new Error("Netlify form submission failed");
  }
}

const storage = {
  get(key) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; }
    catch (e) { return null; }
  },
  set(key, val) {
    try { localStorage.setItem(key, val); } catch (e) {}
  },
  remove(key) {
    try { localStorage.removeItem(key); } catch (e) {}
  },
};

/* ======================================================================= */
/*  SCREEN MODEL  (one question / one small group of fields per screen)    */
/* ======================================================================= */

// Contact details are paired up so the first stretch doesn't feel like nine
// separate screens. Everything else is strictly one question per screen.
const CLIENT_SCREENS = [
  { title: "First, who are we talking to?",        sub: "Your name and your business.",                          ids: ["full_name", "business_name"] },
  { title: "How can we reach you?",                sub: "We'll use this to follow up on your brief.",             ids: ["email", "phone"] },
  { title: "Where can we find you online?",        sub: "Optional — it helps us see your current presence.",      ids: ["website", "social"] },
  { title: "Where are you based?",                 sub: "And what space do you work in?",                         ids: ["location", "industry"] },
  { title: "In a sentence or two, what do you do?", sub: "Just the short version. We'll dig in later.",           ids: ["description"] },
];

const CLIENT_ATTRS = {
  full_name:     { autocomplete: "name" },
  business_name: { autocomplete: "organization" },
  email:         { type: "email", autocomplete: "email", inputmode: "email" },
  phone:         { type: "tel", autocomplete: "tel", inputmode: "tel" },
  website:       { inputmode: "url", autocomplete: "url" },
  social:        {},
  location:      {},
  industry:      {},
};

/* ======================================================================= */
/*  APP STATE                                                              */
/* ======================================================================= */

const state = {
  phase: "boot",          // boot | resume | wizard | confirm
  projectId: "",
  stepIndex: 0,
  clientInfo: {},
  selectedServices: [],
  answers: {},
  errors: {},
  saveState: "idle",
  draftPreview: null,
  mailtoLink: "",
  submitState: "idle",
  submitError: "",
  // transient UI flags
  animDir: "fade",        // fade | forward | back | null
  focusPending: false,
  shake: false,
};

let saveTimer = null;
let autoTimer = null;

/* ======================================================================= */
/*  DERIVED                                                                */
/* ======================================================================= */

function getSelectedGroups() {
  const set = new Set(
    state.selectedServices
      .map((id) => (SERVICE_CARDS.find((c) => c.id === id) || {}).group)
      .filter(Boolean)
  );
  return GROUP_ORDER.filter((g) => set.has(g));
}

// Sections feed the brief email and the review page.
function getSections() {
  const selectedGroups = getSelectedGroups();
  const visibleByGroup = buildVisibleQuestions(selectedGroups);
  const s = [
    { key: "client", title: "Client Information", kind: "client" },
    { key: "services", title: "Your Project", kind: "services" },
  ];
  selectedGroups.forEach((g) => {
    s.push({ key: "q_" + g, title: GROUP_TITLES[g], subtitle: GROUP_SUBS[g], kind: "questions", questions: visibleByGroup[g] });
  });
  s.push({ key: "details", title: "Project Details", subtitle: "The shared details of the project.", kind: "questions", questions: DETAILS_QUESTIONS });
  s.push({ key: "budget", title: "Budget & Timeline", subtitle: "A ballpark is all we need.", kind: "questions", questions: BUDGET_QUESTIONS });
  return s;
}

// Screens are what the person actually steps through. Conditional questions
// (showIf) appear and disappear here as answers change.
function getScreens() {
  const screens = [{ key: "welcome", kind: "welcome", section: "welcome" }];

  CLIENT_SCREENS.forEach((cs, i) => {
    screens.push({
      key: "client_" + i, kind: "client", section: "client", sectionTitle: "About you",
      title: cs.title, sub: cs.sub,
      fields: cs.ids.map((id) => CLIENT_FIELDS.find((f) => f.id === id)),
    });
  });

  screens.push({ key: "services", kind: "services", section: "services", sectionTitle: "Your project" });

  getSections().filter((s) => s.kind === "questions").forEach((sec) => {
    sec.questions.forEach((q) => {
      if (!isVisible(q, state.answers)) return;
      screens.push({ key: "q_" + q.id, kind: "question", section: sec.key, sectionTitle: sec.title, q });
    });
  });

  screens.push({ key: "review", kind: "review", section: "review", sectionTitle: "Review" });
  return screens;
}

function currentScreen() {
  const screens = getScreens();
  state.stepIndex = Math.max(0, Math.min(state.stepIndex, screens.length - 1));
  return screens[state.stepIndex];
}

function hasProgress() {
  return state.stepIndex > 0 || state.selectedServices.length > 0 ||
    Object.values(state.clientInfo).some((v) => !isEmpty(v)) ||
    Object.values(state.answers).some((v) => !isEmpty(v));
}

/* ======================================================================= */
/*  VALIDATION                                                             */
/* ======================================================================= */

function validateScreen(sc) {
  const errs = {};
  if (sc.kind === "client") {
    sc.fields.forEach((f) => {
      const v = String(state.clientInfo[f.id] || "").trim();
      if (f.required && !v) errs[f.id] = "This field is required.";
      else if (f.id === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) errs[f.id] = "Enter a valid email address.";
    });
  } else if (sc.kind === "services") {
    if (state.selectedServices.length === 0) errs._services = "Select at least one service to continue.";
  } else if (sc.kind === "question") {
    const q = sc.q;
    const v = state.answers[q.id];
    if (q.required && isEmpty(v)) {
      errs[q.id] = q.type === "multi_choice" ? "Pick at least one to continue."
        : q.type === "single_choice" ? "Choose an option to continue."
        : "This one's required.";
    } else if (!isEmpty(v) && q.optionsFn && !resolvedQuestionOptions(q).includes(v)) {
      errs[q.id] = "Choose an option from the updated range.";
    } else if (q.type === "number" && !isEmpty(v) && !(Number(v) > 0)) {
      errs[q.id] = "Enter a number greater than 0.";
    }
  }
  return errs;
}

function isScreenEmpty(sc) {
  if (sc.kind === "client") return sc.fields.every((f) => isEmpty(state.clientInfo[f.id]));
  if (sc.kind === "question") return isEmpty(state.answers[sc.q.id]);
  return false;
}

function isScreenOptional(sc) {
  if (sc.kind === "client") return sc.fields.every((f) => !f.required);
  if (sc.kind === "question") return !sc.q.required;
  return false;
}

/* ======================================================================= */
/*  ACTIONS                                                                */
/* ======================================================================= */

function navigate(index, dir) {
  clearTimeout(autoTimer);
  state.stepIndex = index;
  state.errors = {};
  state.animDir = dir;
  state.focusPending = true;
  scheduleSave();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goNext() {
  const sc = currentScreen();
  const errs = validateScreen(sc);
  if (Object.keys(errs).length) {
    state.errors = errs;
    state.shake = true;
    state.focusPending = true;
    render();
    return;
  }
  const screens = getScreens();
  navigate(Math.min(state.stepIndex + 1, screens.length - 1), "forward");
}

function goBack() {
  if (state.stepIndex === 0) return;
  navigate(state.stepIndex - 1, "back");
}

function advance() {
  const sc = currentScreen();
  if (sc.kind === "review") submit(); else goNext();
}

function jumpToKey(key) {
  const screens = getScreens();
  const i = screens.findIndex((s) => s.key === key);
  if (i >= 0) navigate(i, i < state.stepIndex ? "back" : "forward");
}

function jumpToSection(sectionKey) {
  const screens = getScreens();
  const i = screens.findIndex((s) => s.section === sectionKey);
  if (i >= 0) navigate(i, "back");
}

function toggleService(id) {
  const idx = state.selectedServices.indexOf(id);
  if (idx >= 0) state.selectedServices.splice(idx, 1);
  else state.selectedServices.push(id);
  delete state.errors._services;
  pruneBudget();
  scheduleSave();
  state.animDir = null;
  render();
}

function setAnswer(id, val) {
  state.answers[id] = val;
  delete state.errors[id];
  if (id !== "budget") pruneBudget();
  scheduleSave();
  state.animDir = null;
  render();
}

// Single-choice questions advance on their own, like a tap-through quiz.
function chooseSingle(id, val) {
  setAnswer(id, val);
  const key = currentScreen().key;
  clearTimeout(autoTimer);
  autoTimer = setTimeout(() => {
    const sc = currentScreen();
    if (state.phase === "wizard" && sc && sc.key === key) goNext();
  }, 300);
}

function resetState() {
  clearTimeout(autoTimer);
  state.projectId = genProjectId();
  state.clientInfo = {};
  state.selectedServices = [];
  state.answers = {};
  state.stepIndex = 0;
  state.errors = {};
  state.submitState = "idle";
  state.submitError = "";
  state.mailtoLink = "";
  state.saveState = "idle";
  state.phase = "wizard";
  state.animDir = "fade";
  storage.remove(DRAFT_KEY);
}

function startNew() {
  resetState();
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function discardDraft() {
  resetState();
  render();
}

function resumeDraft() {
  const d = state.draftPreview;
  if (!d) return;
  state.projectId = d.projectId;
  state.clientInfo = d.clientInfo || {};
  state.selectedServices = d.selectedServices || [];
  state.answers = d.answers || {};
  state.stepIndex = d.stepIndex || 0;
  state.phase = "wizard";
  state.animDir = "fade";
  state.focusPending = true;
  render();
}

function scheduleSave() {
  if (state.phase !== "wizard" || !hasProgress()) return;
  state.saveState = "saving";
  updateHeaderSave();
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    storage.set(DRAFT_KEY, JSON.stringify({
      projectId: state.projectId,
      clientInfo: state.clientInfo,
      selectedServices: state.selectedServices,
      answers: state.answers,
      stepIndex: state.stepIndex,
    }));
    state.saveState = "saved";
    updateHeaderSave();
  }, 500);
}

async function submit() {
  // Make sure nothing required was skipped (e.g. after editing from the review).
  const screens = getScreens();
  for (let i = 1; i < screens.length - 1; i++) {
    const errs = validateScreen(screens[i]);
    if (Object.keys(errs).length) {
      state.errors = errs;
      state.stepIndex = i;
      state.animDir = "back";
      state.focusPending = true;
      state.shake = true;
      render();
      return;
    }
  }

  state.submitState = "sending";
  state.submitError = "";
  state.phase = "confirm";
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });

  const steps = getSections();
  state.mailtoLink = buildMailtoLink({
    projectId: state.projectId, clientInfo: state.clientInfo,
    selectedServices: state.selectedServices, answers: state.answers, steps,
  });

  try {
    await submitToNetlify();
  } catch (err) {
    console.warn("Netlify submit skipped:", err);
  }

  try {
    await sendBrief({
      projectId: state.projectId, clientInfo: state.clientInfo,
      selectedServices: state.selectedServices, answers: state.answers, steps,
    });
    storage.remove(DRAFT_KEY);
    state.submitState = "sent";
  } catch (err) {
    state.submitState = "error";
    state.submitError = err.message || "Could not send your brief.";
  }
  render();
}

/* ======================================================================= */
/*  RENDER                                                                 */
/* ======================================================================= */

const appEl = document.getElementById("app");
const headerRightEl = document.getElementById("headerRight");
const progressEl = document.getElementById("progress");
const isTouch = window.matchMedia("(pointer: coarse)").matches;

function esc(s) {
  if (s === undefined || s === null) return "";
  return String(s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}

function updateHeaderSave() {
  if (state.phase !== "wizard") {
    headerRightEl.innerHTML = state.projectId ? '<span class="pid">' + esc(state.projectId) + "</span>" : "";
    return;
  }
  const saveIcon = state.saveState === "saving"
    ? '<span class="save-indicator">' + svg('<path d="M21 12a9 9 0 1 1-6.219-8.56"/>', 12, 2.5).replace("<svg", '<svg class="spin"') + " Saving…</span>"
    : state.saveState === "saved"
      ? '<span class="save-indicator">' + checkIcon(12, 2.5) + " Saved</span>"
      : "";
  headerRightEl.innerHTML = saveIcon + '<span class="pid">' + esc(state.projectId) + "</span>";
}

/* ---- segmented progress bar -------------------------------------------- */

let progressSig = "";

function updateProgress(screens, idx) {
  const show = state.phase === "wizard" && idx > 0;
  progressEl.classList.toggle("progress-hidden", !show);
  if (!show) return;

  // group consecutive screens (excluding welcome + review) into sections
  const groups = [];
  screens.forEach((s, i) => {
    if (s.kind === "welcome" || s.kind === "review") return;
    const last = groups[groups.length - 1];
    if (last && last.section === s.section) { last.end = i; last.count++; }
    else groups.push({ section: s.section, title: s.sectionTitle, start: i, end: i, count: 1 });
  });

  const sig = groups.map((g) => g.section + ":" + g.count).join("|");
  if (sig !== progressSig) {
    progressSig = sig;
    progressEl.innerHTML = groups.map((g) =>
      '<span class="seg" style="flex-grow:' + g.count + '"><i></i></span>'
    ).join("");
  }
  const fills = progressEl.querySelectorAll(".seg > i");
  groups.forEach((g, n) => {
    let pct = 0;
    if (idx > g.end) pct = 100;
    else if (idx >= g.start) pct = ((idx - g.start) / g.count) * 100;
    if (fills[n]) fills[n].style.width = pct + "%";
  });
}

/* ---- main render ------------------------------------------------------ */

function render() {
  updateHeaderSave();

  if (state.phase === "boot") {
    appEl.innerHTML = '<div class="center-pad">' + svg('<path d="M21 12a9 9 0 1 1-6.219-8.56"/>', 22, 2.5).replace("<svg", '<svg class="spin"') + "</div>";
    updateProgress([], 0);
    return;
  }

  if (state.phase === "resume" && state.draftPreview) {
    updateProgress([], 0);
    appEl.innerHTML =
      '<div class="shell"><div class="info-card">' +
        sparkleIcon() +
        "<h2>Continue where you left off?</h2>" +
        "<p>We found a saved brief in progress.</p>" +
        '<div class="info-meta"><span>Project ID</span><strong>' + esc(state.draftPreview.projectId) + "</strong></div>" +
        '<div class="info-actions">' +
          '<button class="btn-primary" id="resumeBtn">Resume brief</button>' +
          '<button class="btn-ghost" id="discardBtn">Start over</button>' +
        "</div>" +
      "</div></div>";
    document.getElementById("resumeBtn").onclick = resumeDraft;
    document.getElementById("discardBtn").onclick = discardDraft;
    return;
  }

  if (state.phase === "wizard") {
    const screens = getScreens();
    const sc = currentScreen();
    const idx = state.stepIndex;
    const anim = state.animDir === "forward" ? " enter-fwd" : state.animDir === "back" ? " enter-back" : state.animDir === "fade" ? " enter-fade" : "";
    const shake = state.shake ? " shake" : "";

    appEl.innerHTML =
      '<div class="stage">' +
        '<section class="screen' + anim + '" aria-labelledby="stepTitle">' +
          '<div class="screen-inner' + shake + '">' + renderScreen(sc, screens, idx) + "</div>" +
        "</section>" +
      "</div>";

    updateProgress(screens, idx);
    syncNetlifyFormFields();
    bindEvents();

    if (state.focusPending) {
      const target = (!isTouch && appEl.querySelector("[data-autofocus]")) || document.getElementById("stepTitle");
      if (target) target.focus({ preventScroll: true });
    }
    state.animDir = null;
    state.focusPending = false;
    state.shake = false;
    return;
  }

  if (state.phase === "confirm") {
    updateProgress([], 0);
    let icon, title, body, actions;
    if (state.submitState === "sent") {
      icon = '<div class="confirm-icon pop">' + checkCircleIcon(34) + "</div>";
      title = "Your project brief has been submitted.";
      body = "We've received it and will get back to you shortly. Your reference number is below.";
      actions = '<button class="btn-primary" id="newBtn">' + rotateIcon() + " Start a new brief</button>";
    } else if (state.submitState === "sending") {
      icon = svg('<path d="M21 12a9 9 0 1 1-6.219-8.56"/>', 28, 2.2).replace("<svg", '<svg class="spin"');
      title = "Sending your brief…";
      body = "One moment while we deliver it.";
      actions = "";
    } else {
      icon = '<div class="confirm-icon error">' + xIcon(28) + "</div>";
      title = "We couldn't send it automatically.";
      body = esc(state.submitError) + " You can send it manually instead — your email app will open pre-filled.";
      actions =
        '<button class="btn-ghost" id="mailtoBtn">Open email app</button>' +
        '<button class="btn-primary" id="newBtn">' + rotateIcon() + " Start a new brief</button>";
    }
    appEl.innerHTML =
      '<div class="shell"><div class="info-card">' +
        icon + "<h2>" + title + "</h2><p>" + body + "</p>" +
        '<div class="info-meta"><span>Project ID</span><strong>' + esc(state.projectId) + "</strong></div>" +
        '<div class="info-actions">' + actions + "</div>" +
      "</div></div>";
    const newBtn = document.getElementById("newBtn");
    if (newBtn) newBtn.onclick = startNew;
    const mailtoBtn = document.getElementById("mailtoBtn");
    if (mailtoBtn) mailtoBtn.onclick = () => { window.location.href = state.mailtoLink; };
  }
}

/* ---- screens ---------------------------------------------------------- */

function renderScreen(sc, screens, idx) {
  if (sc.kind === "welcome") return renderWelcome();

  const total = screens.length - 2; // minus welcome + review
  const counter = sc.kind === "review" ? "" : '<span class="eyebrow-count">' + idx + " / " + total + "</span>";
  const sub = sc.kind === "question" && sc.q.section && sc.q.section !== sc.sectionTitle ? " · " + esc(sc.q.section) : "";
  const eyebrow = '<div class="eyebrow"><span>' + esc(sc.sectionTitle) + sub + "</span>" + counter + "</div>";

  let body = "";
  if (sc.kind === "client") body = renderClientScreen(sc);
  else if (sc.kind === "services") body = renderServicesScreen();
  else if (sc.kind === "question") body = renderQuestionScreen(sc);
  else if (sc.kind === "review") body = renderReviewScreen();

  return eyebrow + body + renderActions(sc);
}

function renderWelcome() {
  return '<div class="welcome">' +
    '<div class="welcome-mark">' + brandMark("mark mark-lg") + "</div>" +
    '<h1 class="hero-title" id="stepTitle" tabindex="-1">Let\'s shape your project.</h1>' +
    '<p class="hero-sub">A few quick questions, one at a time. We\'ll only ask what\'s relevant to what you need.</p>' +
    '<ul class="welcome-points">' +
      "<li>" + clockIcon() + "About 5 minutes</li>" +
      "<li>" + saveIcon() + "Saves as you go</li>" +
      "<li>" + keyboardIcon() + "Works with your keyboard</li>" +
    "</ul>" +
    '<button class="btn-primary btn-lg" id="startBtn" data-autofocus>Start your brief ' + arrowRightIcon(16) + "</button>" +
  "</div>";
}

function fieldError(id) {
  return state.errors[id] ? '<p class="field-error" role="alert" data-err="' + esc(id) + '">' + esc(state.errors[id]) + "</p>" : "";
}

function renderClientScreen(sc) {
  const fields = sc.fields.map((f, i) => {
    const attrs = CLIENT_ATTRS[f.id] || {};
    const hasErr = !!state.errors[f.id];
    const cls = "input" + (hasErr ? " input-err" : "");
    const val = esc(state.clientInfo[f.id] || "");
    const common = 'class="' + cls + '" id="f_' + f.id + '" data-client="' + f.id + '" name="' + f.id + '" placeholder="' + esc(f.placeholder || "") + '"' +
      (hasErr ? ' aria-invalid="true"' : "") + (i === 0 ? " data-autofocus" : "") +
      (attrs.autocomplete ? ' autocomplete="' + attrs.autocomplete + '"' : "") +
      (attrs.inputmode ? ' inputmode="' + attrs.inputmode + '"' : "");
    const input = f.type === "textarea"
      ? '<textarea ' + common + ' rows="4">' + val + "</textarea>"
      : '<input ' + common + ' type="' + (attrs.type || "text") + '" value="' + val + '" />';
    return '<div class="field"><label class="field-label" for="f_' + f.id + '">' + esc(f.label) +
      (f.required ? '<span class="req">*</span>' : '<span class="opt">Optional</span>') + "</label>" + input + fieldError(f.id) + "</div>";
  }).join("");

  return '<h1 class="q-title" id="stepTitle" tabindex="-1">' + esc(sc.title) + "</h1>" +
    (sc.sub ? '<p class="q-desc">' + esc(sc.sub) + "</p>" : "") +
    '<div class="fields">' + fields + "</div>";
}

function renderServicesScreen() {
  const cards = SERVICE_CARDS.map((c) => {
    const active = state.selectedServices.includes(c.id);
    return '<button type="button" class="service-card' + (active ? " service-card-active" : "") + '" data-service="' + c.id + '" aria-pressed="' + active + '">' +
      '<span class="service-icon">' + esc(c.icon) + "</span>" +
      '<span class="service-name">' + esc(c.name) + "</span>" +
      '<span class="service-desc">' + esc(c.desc) + "</span>" +
      '<span class="service-check' + (active ? " service-check-active" : "") + '">' + (active ? checkIcon(12, 3) : "") + "</span>" +
    "</button>";
  }).join("");
  const err = state.errors._services ? '<p class="field-error" role="alert" data-err="_services">' + esc(state.errors._services) + "</p>" : "";
  return '<h1 class="q-title" id="stepTitle" tabindex="-1">What are you looking for?</h1>' +
    '<p class="q-desc">Select everything that applies. We\'ll only ask what\'s relevant.</p>' +
    '<div class="service-grid">' + cards + "</div>" + err;
}

function renderQuestionScreen(sc) {
  const q = sc.q;

  // Business name was already given on the first screens: pre-fill, don't re-ask.
  if (q.id === "business_name" && isEmpty(state.answers.business_name) && !isEmpty(state.clientInfo.business_name)) {
    state.answers.business_name = state.clientInfo.business_name;
  }

  const val = state.answers[q.id];
  const options = resolvedQuestionOptions(q);
  const hasErr = !!state.errors[q.id];
  const errCls = hasErr ? " input-err" : "";
  const aria = hasErr ? ' aria-invalid="true"' : "";
  let input = "";

  if (q.type === "textarea") {
    input = '<textarea class="textarea textarea-lg' + errCls + '" rows="4" data-q="' + q.id + '" name="' + q.id + '" data-autofocus aria-label="' + esc(q.question) + '"' + aria +
      ' placeholder="Type your answer here…">' + esc(val || "") + "</textarea>";
  } else if (q.type === "single_choice") {
    input = '<div class="option-grid" role="radiogroup" aria-label="' + esc(q.question) + '">' + options.map((opt, i) => {
      const on = val === opt;
      return '<button type="button" role="radio" aria-checked="' + on + '" class="option' + (on ? " option-active" : "") + '" data-q-single="' + q.id + '" data-val="' + esc(opt) + '">' +
        '<span class="key">' + String.fromCharCode(65 + i) + "</span>" + '<span class="option-label">' + esc(opt) + "</span>" +
        '<span class="option-tick">' + (on ? checkIcon(14, 3) : "") + "</span>" +
      "</button>";
    }).join("") + "</div>";
  } else if (q.type === "multi_choice") {
    const arr = val || [];
    input = '<div class="chip-row" role="group" aria-label="' + esc(q.question) + '">' + options.map((opt) => {
      const on = arr.includes(opt);
      return '<button type="button" aria-pressed="' + on + '" class="chip' + (on ? " chip-active" : "") + '" data-q-multi="' + q.id + '" data-val="' + esc(opt) + '">' +
        (on ? checkIcon(13, 3) : "") + esc(opt) + "</button>";
    }).join("") + "</div>";
  } else if (q.type === "file") {
    const files = val || [];
    const chips = files.map((f, i) =>
      '<div class="file-chip">' + fileIcon(13) + "<span>" + esc(f.name) + "</span>" +
        '<button type="button" data-file-remove="' + q.id + '" data-idx="' + i + '" aria-label="Remove ' + esc(f.name) + '">' + xIcon(12) + "</button>" +
      "</div>"
    ).join("");
    input = '<div class="dropzone" tabindex="0" role="button" data-q-file="' + q.id + '">' + uploadIcon(22) +
      "<strong>Drop files here, or click to browse</strong><span>Any format. You can add several.</span>" +
      '<input type="file" multiple hidden data-q-file-input="' + q.id + '" />' +
    "</div>" + (files.length ? '<div class="file-list">' + chips + "</div>" : "");
  } else {
    const type = q.type === "number" ? "number" : q.type === "date" ? "date" : q.type === "url" ? "url" : "text";
    const extra = q.type === "number" ? ' inputmode="numeric" min="1"' : q.type === "date" ? ' min="' + new Date().toISOString().slice(0, 10) + '"' : q.type === "url" ? ' inputmode="url"' : "";
    const ph = q.type === "url" ? "https://" : q.type === "number" ? "e.g. 3" : q.type === "date" ? "" : "Type your answer here…";
    input = '<input class="input input-lg' + errCls + '" type="' + type + '"' + extra + ' data-q="' + q.id + '" name="' + q.id + '" data-autofocus aria-label="' + esc(q.question) + '"' + aria +
      ' placeholder="' + ph + '" value="' + esc(val || "") + '" />';
  }

  return '<h1 class="q-title" id="stepTitle" tabindex="-1">' + esc(q.question) + (q.required ? '<span class="req">*</span>' : "") + "</h1>" +
    ((q.descriptionFn ? q.descriptionFn() : q.description) ? '<p class="q-desc">' + esc(q.descriptionFn ? q.descriptionFn() : q.description) + "</p>" : "") +
    '<div class="answer">' + input + fieldError(q.id) + "</div>";
}

function nextLabel(sc) {
  if (sc.kind === "review") return "";
  const skip = isScreenOptional(sc) && isScreenEmpty(sc);
  return (skip ? "Skip" : "Continue") + " " + arrowRightIcon(16);
}

function renderActions(sc) {
  const back = '<button type="button" class="btn-icon" id="backBtn" aria-label="Go back">' + arrowLeftIcon(18) + "</button>";
  let primary;
  if (sc.kind === "review") {
    primary = '<button class="btn-primary btn-lg" id="submitBtn">Submit brief ' + checkIcon(16) + "</button>";
  } else {
    primary = '<button class="btn-primary btn-lg" id="nextBtn">' + nextLabel(sc) + "</button>";
  }
  let hint = "";
  if (sc.kind === "question" && sc.q.type === "textarea") hint = "<kbd>Ctrl</kbd> + <kbd>Enter</kbd> to continue";
  else if (sc.kind === "question" && sc.q.type === "single_choice") hint = "Press <kbd>A</kbd>–<kbd>" + String.fromCharCode(64 + resolvedQuestionOptions(sc.q).length) + "</kbd> to choose";
  else if (sc.kind === "client" || (sc.kind === "question" && !["multi_choice", "file"].includes(sc.q.type))) hint = "press <kbd>Enter ↵</kbd>";
  return '<div class="actions">' + back + primary + (hint ? '<span class="kbd-hint">' + hint + "</span>" : "") + "</div>";
}

/* ---- review ----------------------------------------------------------- */

function renderReviewScreen() {
  const serviceNames = state.selectedServices
    .map((id) => (SERVICE_CARDS.find((c) => c.id === id) || {}).name)
    .filter(Boolean);

  const clientBlock = reviewBlock("Client", 'data-jump-key="client_0"',
    reviewRow("Name", state.clientInfo.full_name) +
    reviewRow("Business", state.clientInfo.business_name) +
    reviewRow("Email", state.clientInfo.email) +
    reviewRow("Phone", state.clientInfo.phone) +
    reviewRow("Website", state.clientInfo.website) +
    reviewRow("Social", state.clientInfo.social) +
    reviewRow("Location", state.clientInfo.location) +
    reviewRow("Industry", state.clientInfo.industry) +
    reviewRow("About", state.clientInfo.description)
  );

  const servicesBlock = reviewBlock("Services", 'data-jump-key="services"',
    '<div class="review-badges">' + serviceNames.map((n) => '<span class="review-badge">' + esc(n) + "</span>").join("") + "</div>"
  );

  const questionBlocks = getSections().filter((s) => s.kind === "questions").map((s) => {
    const visible = s.questions.filter((q) => isVisible(q, state.answers) && !isEmpty(state.answers[q.id]));
    if (visible.length === 0) return "";
    const rows = visible.map((q) => reviewRow(q.question, formatAnswerValue(state.answers[q.id]))).join("");
    return reviewBlock(s.title, 'data-jump-section="' + s.key + '"', rows);
  }).join("");

  return '<h1 class="q-title" id="stepTitle" tabindex="-1">Review your brief</h1>' +
    '<p class="q-desc">Take a look before you send it over. You can jump back to edit anything.</p>' +
    '<div class="review">' + clientBlock + servicesBlock + questionBlocks + "</div>";
}

function reviewBlock(title, jumpAttr, body) {
  return '<div class="review-block"><div class="review-block-head"><h3>' + esc(title) + "</h3>" +
    '<button type="button" class="edit-btn" ' + jumpAttr + ">" + pencilIcon(12) + " Edit</button></div><div>" + body + "</div></div>";
}

function reviewRow(label, value) {
  if (isEmpty(value)) return "";
  return '<div class="review-row"><span class="review-row-label">' + esc(label) + "</span>" +
    '<span class="review-row-value">' + esc(value) + "</span></div>";
}

/* ---- icons ------------------------------------------------------------ */

function svg(path, size, stroke) {
  return '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (stroke || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + path + "</svg>";
}
function checkIcon(size, stroke) { return svg('<path d="M20 6 9 17l-5-5"/>', size || 16, stroke || 2.5); }
function xIcon(size) { return svg('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>', size || 16); }
function arrowLeftIcon(size) { return svg('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>', size || 16); }
function arrowRightIcon(size) { return svg('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>', size || 16); }
function uploadIcon(size) { return svg('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>', size || 16); }
function fileIcon(size) { return svg('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/>', size || 16); }
function pencilIcon(size) { return svg('<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/>', size || 14); }
function checkCircleIcon(size) { return svg('<circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/>', size || 24); }
function rotateIcon() { return svg('<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/>', 15); }
function sparkleIcon() { return svg('<path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/>', 22); }
function clockIcon() { return svg('<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>', 15); }
function saveIcon() { return svg('<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/>', 15); }
function keyboardIcon() { return svg('<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M8 12h.01M12 12h.01M16 12h.01M7 16h10"/>', 15); }

/* ======================================================================= */
/*  EVENT BINDING                                                          */
/* ======================================================================= */

function refreshNextLabel() {
  const btn = document.getElementById("nextBtn");
  if (btn) btn.innerHTML = nextLabel(currentScreen());
}

function clearError(id) {
  if (!state.errors[id]) return;
  delete state.errors[id];
  const el = appEl.querySelector('[data-err="' + id + '"]');
  if (el) el.remove();
  const inp = appEl.querySelector('[data-client="' + id + '"],[data-q="' + id + '"]');
  if (inp) { inp.classList.remove("input-err"); inp.removeAttribute("aria-invalid"); }
}

function bindEvents() {
  const on = (sel, evt, fn) => appEl.querySelectorAll(sel).forEach((el) => el.addEventListener(evt, (e) => fn(el, e)));

  const startBtn = document.getElementById("startBtn");
  if (startBtn) startBtn.addEventListener("click", goNext);
  const backBtn = document.getElementById("backBtn");
  if (backBtn) backBtn.addEventListener("click", goBack);
  const nextBtn = document.getElementById("nextBtn");
  if (nextBtn) nextBtn.addEventListener("click", goNext);
  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.addEventListener("click", submit);

  on("[data-jump-key]", "click", (el) => jumpToKey(el.dataset.jumpKey));
  on("[data-jump-section]", "click", (el) => jumpToSection(el.dataset.jumpSection));

  on("[data-client]", "input", (el, e) => {
    state.clientInfo[el.dataset.client] = e.target.value;
    clearError(el.dataset.client);
    scheduleSave();
    refreshNextLabel();
  });

  on("[data-q]", "input", (el, e) => {
    state.answers[el.dataset.q] = e.target.value;
    clearError(el.dataset.q);
    scheduleSave();
    refreshNextLabel();
  });

  on("[data-service]", "click", (el) => toggleService(el.dataset.service));
  on("[data-q-single]", "click", (el) => chooseSingle(el.dataset.qSingle, el.dataset.val));

  on("[data-q-multi]", "click", (el) => {
    const id = el.dataset.qMulti;
    const val = el.dataset.val;
    const arr = state.answers[id] || [];
    setAnswer(id, arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);
  });

  appEl.querySelectorAll("[data-q-file]").forEach((zone) => {
    const id = zone.dataset.qFile;
    const input = appEl.querySelector('[data-q-file-input="' + id + '"]');
    zone.addEventListener("click", () => input && input.click());
    zone.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); input && input.click(); }
    });
    zone.addEventListener("dragover", (e) => { e.preventDefault(); zone.classList.add("dropzone-over"); });
    zone.addEventListener("dragleave", () => zone.classList.remove("dropzone-over"));
    zone.addEventListener("drop", (e) => {
      e.preventDefault();
      zone.classList.remove("dropzone-over");
      if (e.dataTransfer.files.length) handleFileAdd(id, e.dataTransfer.files);
    });
    if (input) {
      input.addEventListener("change", (e) => {
        if (e.target.files.length) handleFileAdd(id, e.target.files);
        e.target.value = "";
      });
    }
  });

  on("[data-file-remove]", "click", (el, e) => {
    e.stopPropagation();
    const id = el.dataset.fileRemove;
    const idx = parseInt(el.dataset.idx, 10);
    setAnswer(id, (state.answers[id] || []).filter((_, i) => i !== idx));
  });
}

function handleFileAdd(id, fileList) {
  const existing = state.answers[id] || [];
  setAnswer(id, [...existing, ...Array.from(fileList).map((f) => ({ name: f.name, size: f.size }))]);
}

// Keyboard: Enter = continue, Ctrl/Cmd+Enter in text areas, A–Z picks an option.
document.addEventListener("keydown", (e) => {
  if (state.phase !== "wizard" || e.isComposing) return;
  const sc = currentScreen();
  if (!sc) return;
  const tag = e.target.tagName;

  if (e.key === "Enter") {
    if (tag === "TEXTAREA") {
      if (e.metaKey || e.ctrlKey) { e.preventDefault(); advance(); }
      return;
    }
    if (tag === "BUTTON" || tag === "A" || e.target.getAttribute("role") === "button") return; // native activation
    if (sc.kind === "review") return; // never submit by accident
    e.preventDefault();
    goNext();
    return;
  }

  if (sc.kind === "question" && sc.q.type === "single_choice" &&
      tag !== "INPUT" && tag !== "TEXTAREA" && !e.metaKey && !e.ctrlKey && !e.altKey && /^[a-z]$/i.test(e.key)) {
    const i = e.key.toLowerCase().charCodeAt(0) - 97;
    const options = resolvedQuestionOptions(sc.q);
    if (i < options.length) { e.preventDefault(); chooseSingle(sc.q.id, options[i]); }
  }
});

/* ======================================================================= */
/*  BRAND  (logo, fonts, favicon — no HTML changes needed)                 */
/* ======================================================================= */

const BRAND_MARK_PATHS = '<path transform="translate(-476.853 -2500.752)" d="M480.821,2505.876L505.827,2528.583L553.713,2576.469L577.625,2601.09L543.972,2601.09L505.118,2562.236L505.118,2601.09L480.821,2601.09L480.821,2505.876Z"/><path transform="translate(-476.853 -2500.752)" d="M625.834,2511.678C632.722,2515.822 638.486,2521.647 642.556,2528.583C646.679,2535.611 649.065,2543.779 649.12,2552.495L649.121,2552.804C649.121,2561.7 646.693,2570.034 642.465,2577.178C638.4,2584.047 632.671,2589.816 625.834,2593.93C618.827,2598.145 610.656,2600.621 601.922,2600.757C601.669,2600.761 601.416,2600.763 601.162,2600.763L601.066,2600.763L577.625,2577.178L602.184,2577.178C613.67,2577.178 623.305,2569.191 625.834,2558.473C626.257,2556.677 626.481,2554.805 626.481,2552.881C626.481,2552.752 626.48,2552.623 626.478,2552.495C626.451,2550.706 626.229,2548.964 625.834,2547.289C623.305,2536.571 613.67,2528.583 602.184,2528.583L528.887,2528.583L505.254,2504.72L601.922,2504.851C610.656,2504.987 618.827,2507.462 625.834,2511.678Z"/><path transform="translate(-140.252 -2789.443)" d="M204.942,2829.93L230.558,2829.93L230.558,2855.546L204.942,2829.93Z"/>';

function brandMark(cls) {
  return '<svg class="' + cls + '" viewBox="0 0 177 105" fill="currentColor" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round" aria-hidden="true">' + BRAND_MARK_PATHS + "</svg>";
}

function mountBrand() {
  // Brand fonts: Instrument Serif (headlines), Space Grotesk (UI headings), Inter (body)
  if (!document.querySelector("link[data-ndez-fonts]")) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.dataset.ndezFonts = "1";
    l.href = "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@500;600;700&display=swap";
    document.head.appendChild(l);
  }
  // Favicon (only if the page has none)
  if (!document.querySelector('link[rel~="icon"]')) {
    const f = document.createElement("link");
    f.rel = "icon"; f.type = "image/svg+xml";
    f.href = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 177 105" fill="#fff" stroke="#fff" stroke-width="1.9" stroke-linejoin="round">' + BRAND_MARK_PATHS + "</svg>");
    document.head.appendChild(f);
  }
  const theme = document.querySelector('meta[name="theme-color"]');
  if (theme) theme.setAttribute("content", "#05070B");
  // Logo in the header wordmark (replaces the dot)
  const wm = document.querySelector(".wordmark");
  if (wm && !wm.querySelector(".mark")) {
    const holder = document.createElement("span");
    holder.innerHTML = brandMark("mark");
    const dot = wm.querySelector(".wordmark-dot");
    if (dot) dot.replaceWith(holder.firstChild); else wm.prepend(holder.firstChild);
  }
}

/* ======================================================================= */
/*  BOOT                                                                   */
/* ======================================================================= */

(function boot() {
  mountBrand();
  const draft = storage.get(DRAFT_KEY);
  if (draft && (draft.projectId || (draft.value && draft.value.projectId))) {
    state.draftPreview = draft.value || draft;
    state.phase = "resume";
  } else {
    state.projectId = genProjectId();
    state.phase = "wizard";
  }
  render();
})();