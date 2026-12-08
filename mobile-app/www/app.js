const DEMO_DATA = {
  store_name: "Demo Fashion & Tech BD",
  currency: "BDT",
  hero_product: { id: 101, name: "Pro ANC Wireless Earbuds V5.4", price: "1490" },
  market_blueprint: {
    demand_score: 91,
    target_buyers: ["University students", "Remote commuters", "Gift buyers (18-36)"],
    top_marketplaces: ["Daraz", "Pickaboo", "Facebook Gadget Pages"],
    competitor_benchmark: "Competitors average 1,850-2,200 BDT without 7-day replacement guarantee.",
    recommended_group_niches: ["Tech Deals Bangladesh", "Gadget Lovers Community", "Online Shopping BD"],
    winning_hook: "36H Battery + Deep ANC at 1,490 BDT Only!",
  },
  creative: {
    public_image_url: "",
    group_share_pack: "Pro ANC Wireless Earbuds V5.4 এখন মাত্র ১,৪৯০ টাকায়! সারা দেশে ক্যাশ অন ডেলিভারি। অর্ডার করতে ইনবক্স করুন।",
  },
  published_posts: [
    { platform: "facebook_page", id: "demo_fb_1" },
    { platform: "instagram", id: "demo_ig_1" },
    { platform: "threads", id: "demo_th_1" },
  ],
  engagement: { total_reactions: 142, total_comments: 29, replies_sent: 24 },
  orders_to_confirm: [
    {
      id: 1042,
      status: "on-hold",
      customer_name: "Tanvir Ahmed",
      phone: "01711000000",
      address: "House 14, Road 6, Dhanmondi, Dhaka",
      items: "Pro ANC Wireless Earbuds V5.4 x1",
      total: "1550",
      currency: "BDT",
      source: "messenger_ai_closer",
    },
  ],
  agent_timeline: [
    { step: "1. CatalogAnalystAgent", summary: "Selected Hero Product #101: Pro ANC Wireless Earbuds V5.4" },
    { step: "2. MarketBlueprintAgent", summary: "Analyzed marketplaces & built Target Buyer Blueprint (Score 91/100)" },
    { step: "3. CreativeStudioAgent", summary: "Generated 1080x1080 branded poster & bilingual captions" },
    { step: "4. MetaPublisherAgent", summary: "Published to Facebook Page, Instagram Business & Threads" },
    { step: "5. EngagementAgent", summary: "Replied naturally to 24 product inquiries & guided buyers to DM" },
    { step: "6. SalesCloserAgent", summary: "Closed 1 order in Messenger DM -> awaiting human phone confirmation" },
  ],
};

const appState = {
  nav: "home",
  moreSubTab: "orders",
  contentSubTab: "create",
  orderFilter: "all",
  reportData: DEMO_DATA,
  products: [],
  discoveredPages: [],
  workflowRuns: [],
  hubStatusMsg: "",
  studioDraft: { productId: "", title: "", caption: "", hashtags: "", mediaUrl: "", isVideo: false, platforms: ["facebook", "instagram"], scheduleAt: "" },
};

function getCfg() {
  return window.MetaControlHub.loadConfig();
}

function esc(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function showToast(msg) {
  const el = document.getElementById("toastBox");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.add("hidden"), 3400);
}

let _loaderRaf = null;
function startOrbitalCanvas() {
  const cvs = document.getElementById("loaderCanvas");
  const vid = document.getElementById("loaderVideo");
  if (!cvs) return;
  if (vid && !vid._bound) {
    vid._bound = true;
    vid.addEventListener("playing", () => {
      vid.style.display = "block";
      cvs.style.display = "none";
    });
    vid.addEventListener("error", () => {
      vid.style.display = "none";
      cvs.style.display = "block";
    });
  }
  const ctx = cvs.getContext("2d");
  if (!ctx) return;
  if (_loaderRaf) cancelAnimationFrame(_loaderRaf);
  const start = performance.now();

  const drawFrame = (now) => {
    const t = (now - start) * 0.0018;
    const W = cvs.width;
    const H = cvs.height;
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, W, H);

    const cx = W * 0.5;
    const bob = Math.sin(t * 1.4) * 7;
    const cy = H * 0.48 + bob;
    const R = W * 0.23;

    // Ground drop shadow synchronized with orb float
    const shScale = 1 - Math.sin(t * 1.4) * 0.12;
    ctx.save();
    ctx.translate(cx, H * 0.84);
    ctx.scale(1.35 * shScale, 0.24 * shScale);
    const shGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, R);
    shGrad.addColorStop(0, "rgba(15, 23, 42, 0.18)");
    shGrad.addColorStop(1, "rgba(15, 23, 42, 0)");
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.arc(0, 0, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const tilt = -0.26 + Math.sin(t * 0.8) * 0.14;
    const rx = R * 1.62;
    const ry = R * (0.44 + 0.08 * Math.cos(t * 0.9));

    const drawRingHalf = (front) => {
      const steps = 90;
      const a0 = front ? 0 : Math.PI;
      const a1 = front ? Math.PI : Math.PI * 2;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(tilt);
      ctx.lineCap = "round";
      for (let i = 0; i < steps; i++) {
        const k0 = a0 + ((a1 - a0) * i) / steps + t;
        const k1 = a0 + ((a1 - a0) * (i + 1.2)) / steps + t;
        const x0 = rx * Math.cos(k0);
        const y0 = ry * Math.sin(k0);
        const x1 = rx * Math.cos(k1);
        const y1 = ry * Math.sin(k1);
        const depth = Math.sin(k0 - t);
        if ((front && depth < 0) || (!front && depth >= 0)) continue;
        const lw = R * (0.19 + 0.11 * Math.sin(k0));
        const hueMix = 0.5 + 0.5 * Math.cos(k0);
        const cr = Math.round(18 + 165 * (1 - hueMix));
        const cg = Math.round(24 + 110 * (1 - hueMix) * 0.7);
        const cb = Math.round(90 + 163 * Math.sin(k0 * 0.5 + 0.8) * 0.7);
        ctx.strokeStyle = `rgb(${cr},${cg},${cb})`;
        ctx.lineWidth = Math.max(4, lw);
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        ctx.lineTo(x1, y1);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawRingHalf(false);

    // 3D glossy blue orb
    const sphGrad = ctx.createRadialGradient(cx - R * 0.34, cy - R * 0.38, R * 0.08, cx, cy, R);
    sphGrad.addColorStop(0, "#66B3FF");
    sphGrad.addColorStop(0.35, "#2B88FB");
    sphGrad.addColorStop(0.8, "#1668E0");
    sphGrad.addColorStop(1, "#0C45A8");
    ctx.fillStyle = sphGrad;
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.fill();

    drawRingHalf(true);
    _loaderRaf = requestAnimationFrame(drawFrame);
  };
  _loaderRaf = requestAnimationFrame(drawFrame);
}

async function withLoader(label, fn) {
  const overlay = document.getElementById("globalLoader");
  const lbl = document.getElementById("loaderLabel");
  const vid = document.getElementById("loaderVideo");
  if (lbl) lbl.textContent = label || "Loading...";
  if (overlay) overlay.classList.remove("hidden");
  startOrbitalCanvas();
  if (vid && vid.play) vid.play().catch(() => {});
  try {
    return await fn();
  } finally {
    if (_loaderRaf) { cancelAnimationFrame(_loaderRaf); _loaderRaf = null; }
    if (overlay) overlay.classList.add("hidden");
  }
}

function readSetupForm() {
  const val = (id) => {
    const el = document.getElementById(id);
    return el ? el.value.trim() : undefined;
  };
  const map = {
    inGhToken: "ghToken",
    inGhRepo: "ghRepo",
    inWpUrl: "wpUrl",
    inStoreName: "storeName",
    inCurrency: "currency",
    inDelivery: "deliveryPolicy",
    inWpApiKey: "wpApiKey",
    inAiKey: "aiKey",
    inImgbbKey: "imgbbKey",
    inMetaAppId: "metaAppId",
    inMetaAppSecret: "metaAppSecret",
    inMetaUserToken: "metaUserToken",
    inPageId: "metaPageId",
    inPageToken: "metaPageToken",
    inIgId: "metaIgId",
    inThreadsToken: "metaThreadsToken",
    inThreadsId: "metaThreadsId",
    inTgToken: "tgBotToken",
    inTgChat: "tgChatId",
  };
  const patch = {};
  for (const [id, k] of Object.entries(map)) {
    const v = val(id);
    if (v !== undefined) patch[k] = v;
  }
  return window.MetaControlHub.saveConfig(patch);
}

async function syncAll(showLoading = true) {
  const runner = async () => {
    const cfg = getCfg();
    let merged = JSON.parse(JSON.stringify(DEMO_DATA));

    const directRep = window.MetaControlHub.loadDirectReport();
    if (directRep && directRep.generated_at) {
      merged = { ...merged, ...directRep };
    } else if (cfg.ghRepo) {
      try {
        const r = await fetch(`https://raw.githubusercontent.com/${cfg.ghRepo}/main/state/daily_report.json?t=${Date.now()}`);
        if (r.ok) merged = await r.json();
      } catch (e) { console.warn("GitHub report fetch skipped", e); }
    }
    const directPosts = window.MetaControlHub.loadDirectPosts();
    if (directPosts.length > 0) {
      merged.published_posts = directPosts;
    }
    if (cfg.wpUrl && cfg.wpApiKey) {
      try {
        const r = await fetch(`${cfg.wpUrl.replace(/\/$/, "")}/wp-json/meta-ai/v1/dashboard`, {
          headers: { "X-Meta-AI-Key": cfg.wpApiKey },
        });
        if (r.ok) {
          const wp = await r.json();
          merged.store_name = wp.store_name || merged.store_name;
          merged.all_orders = wp.orders || [];
          merged.orders_to_confirm = merged.all_orders.filter((o) => ["on-hold", "pending"].includes(o.status));
          merged.recent_dm_leads = wp.leads || [];
        }
        const prods = await window.MetaControlHub.fetchWooCommerceProducts(cfg);
        if (prods.length > 0) appState.products = prods;
      } catch (e) { console.warn("WordPress dashboard sync warning", e); }
    }
    appState.reportData = merged;
    updateHeaderChrome();
    render();
  };
  return showLoading ? withLoader("Syncing store, catalog & insights...", runner) : runner();
}

function updateHeaderChrome() {
  const cfg = getCfg();
  const titles = {
    home: cfg.storeName || appState.reportData.store_name || "Marketing Overview",
    accounts: "Social Account Management",
    agent: "AI Marketing Automation",
    content: "Content Studio",
    more: { orders: "Order Management", setup: "Setup & Integrations", settings: "Settings", logs: "Activity Logs" }[appState.moreSubTab],
  };
  document.getElementById("storeTitle").textContent = !cfg.onboardingCompleted
    ? `Guided Setup (Step ${Math.max(1, Math.min(6, Number(cfg.onboardingStep || 1)))}/6)`
    : (titles[appState.nav] || "Meta Studio");
  const sbName = document.getElementById("sidebarStoreName");
  if (sbName) sbName.textContent = cfg.storeName || "Store Ready";

  const readyCount = [cfg.metaPageId, cfg.wpUrl, cfg.aiKey].filter(Boolean).length;
  const gBadge = document.getElementById("globalConnBadge");
  if (gBadge) {
    gBadge.className = `status-pill ${readyCount === 3 ? "connected" : readyCount > 0 ? "pending" : "disconnected"}`;
    gBadge.textContent = readyCount === 3 ? "All Systems Connected" : readyCount > 0 ? "Partial Setup" : "Setup Needed";
  }

  document.querySelectorAll(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.nav === appState.nav));
  document.querySelectorAll(".side-btn").forEach((b) => {
    const match = b.dataset.nav === appState.nav && (!b.dataset.sub || b.dataset.sub === appState.moreSubTab);
    b.classList.toggle("active", match);
  });
}

function render() {
  const cfg = window.MetaControlHub.saveConfig({});
  const state = {
    ...appState,
    cfg,
    drafts: window.MetaControlHub.getDrafts(),
    logs: window.MetaControlHub.getLogs(),
  };
  const root = document.getElementById("content");
  if (!cfg.onboardingCompleted) {
    document.body.classList.add("onboarding-mode");
    root.innerHTML = window.MetaUIViews.renderOnboarding(state);
    bindOnboardingEvents();
  } else {
    document.body.classList.remove("onboarding-mode");
    if (appState.nav === "home") root.innerHTML = window.MetaUIViews.renderHome(state);
    else if (appState.nav === "accounts") root.innerHTML = window.MetaUIViews.renderAccounts(state);
    else if (appState.nav === "agent") root.innerHTML = window.MetaUIViews.renderAgent(state);
    else if (appState.nav === "content") root.innerHTML = window.MetaUIViews.renderContent(state);
    else root.innerHTML = window.MetaUIViews.renderMore(state);
  }

  bindRenderedEvents();
  updateHeaderChrome();
}

function bindOnboardingEvents() {
  const step = Math.max(1, Math.min(6, Number(getCfg().onboardingStep || 1)));
  document.querySelectorAll("[data-wiz-jump]").forEach((btn) => {
    btn.onclick = () => {
      const target = Number(btn.dataset.wizJump);
      const c = readSetupForm();
      let maxAllowed = 1;
      for (let s = 1; s <= 5; s++) {
        if (window.MetaControlHub.isStepComplete(c, s)) maxAllowed = s + 1;
        else break;
      }
      if (target <= maxAllowed || target <= step) {
        window.MetaControlHub.saveConfig({ onboardingStep: target });
        appState.hubStatusMsg = "";
        render();
      } else {
        showToast("Complete the current required step first.");
      }
    };
  });

  const prev = document.getElementById("btnWizPrev");
  if (prev) {
    prev.onclick = () => {
      readSetupForm();
      window.MetaControlHub.saveConfig({ onboardingStep: Math.max(1, step - 1) });
      appState.hubStatusMsg = "";
      render();
    };
  }
  const skip = document.getElementById("btnWizSkip");
  if (skip) {
    skip.onclick = () => {
      readSetupForm();
      if (step >= 6) {
        window.MetaControlHub.saveConfig({ onboardingCompleted: true });
        appState.nav = "home";
        appState.hubStatusMsg = "";
        showToast("Setup complete. Welcome to Meta Studio.");
        syncAll(true);
      } else {
        window.MetaControlHub.saveConfig({ onboardingStep: step + 1 });
        appState.hubStatusMsg = "";
        render();
      }
    };
  }
  const next = document.getElementById("btnWizNext");
  if (next) {
    next.onclick = () => {
      const c = readSetupForm();
      const wizLang = document.getElementById("inWizLang")?.value;
      if (wizLang) window.MetaControlHub.saveConfig({ targetLanguage: wizLang });
      if (!window.MetaControlHub.isStepComplete(c, step)) {
        const hints = {
          1: "Enter a valid WooCommerce Store URL (https://...) and API Key to continue.",
          2: "Connect your Facebook Page via OAuth (or enter Page ID & Token) to continue.",
          3: "Enter your Gemini or OpenRouter API Key to continue.",
        };
        appState.hubStatusMsg = hints[step] || "Please complete required fields.";
        showToast(appState.hubStatusMsg);
        render();
        return;
      }
      if (step >= 6) {
        window.MetaControlHub.saveConfig({ onboardingCompleted: true });
        appState.nav = "home";
        appState.hubStatusMsg = "";
        showToast("All setup completed. Studio unlocked.");
        syncAll(true);
      } else {
        window.MetaControlHub.saveConfig({ onboardingStep: step + 1 });
        appState.hubStatusMsg = "";
        render();
      }
    };
  }
}

function goNav(nav, sub = null) {
  appState.nav = nav;
  if (nav === "more" && sub) appState.moreSubTab = sub;
  render();
}

function bindRenderedEvents() {
  document.querySelectorAll("[data-go]").forEach((el) => {
    el.onclick = (e) => {
      e.preventDefault();
      goNav(el.dataset.go, el.dataset.sub || null);
    };
  });

  document.querySelectorAll(".pw-toggle").forEach((btn) => {
    btn.onclick = () => {
      const inp = document.getElementById(btn.dataset.target);
      if (!inp) return;
      inp.type = inp.type === "password" ? "text" : "password";
      btn.textContent = inp.type === "password" ? "Show" : "Hide";
    };
  });

  document.querySelectorAll("[data-csub]").forEach((b) => {
    b.onclick = () => { appState.contentSubTab = b.dataset.csub; render(); };
  });
  document.querySelectorAll("[data-msub]").forEach((b) => {
    b.onclick = () => { appState.moreSubTab = b.dataset.msub; render(); };
  });
  document.querySelectorAll("[data-ofilt]").forEach((b) => {
    b.onclick = () => { appState.orderFilter = b.dataset.ofilt; render(); };
  });

  const triggerRun = async (mode, dryRun, productId = "0") => {
    const c = getCfg();
    await withLoader(`Running ${mode} AI campaign in-app...`, async () => {
      const lbl = document.getElementById("loaderLabel");
      const res = await window.MetaControlHub.runDirectMarketingPipeline(c, {
        mode,
        dryRun,
        productId,
        products: appState.products,
        onProgress: (msg) => { if (lbl) lbl.textContent = msg; },
      });
      appState.reportData = {
        ...appState.reportData,
        ...res.report,
        all_orders: appState.reportData.all_orders || [],
        orders_to_confirm: appState.reportData.orders_to_confirm || [],
        recent_dm_leads: appState.reportData.recent_dm_leads || [],
      };
      if (mode === "engagement") {
        const e = res.report.engagement || {};
        appState.hubStatusMsg = `Synced ${e.posts_checked || 0} Page post(s): ${e.total_reactions || 0} reactions, ${e.replies_sent || 0} new AI comment replies sent.`;
        showToast("Comments & reactions synced!");
      } else if (dryRun) {
        appState.hubStatusMsg = `Dry-Run preview generated for <b>${esc(res.report.hero_product?.name || "Product")}</b>. View it in Content Studio > Published.`;
        showToast("Dry-Run preview ready!");
      } else {
        appState.hubStatusMsg = `Published <b>${esc(res.report.hero_product?.name || "Campaign")}</b> to ${res.published.length} channel(s).${res.errors.length ? ` Note: ${esc(res.errors.join("; "))}` : ""}`;
        showToast(`Published live to ${res.published.length} channel(s)!`);
      }
      render();
    }).catch((e) => { showToast(e.message); appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  };

  const triggerCloudRun = async (mode, dryRun, productId = "0") => {
    const c = getCfg();
    await withLoader("Triggering 24/7 GitHub Cloud Pipeline...", async () => {
      await window.MetaControlHub.githubTriggerWorkflow(c, mode, dryRun, productId);
      appState.hubStatusMsg = `Triggered cloud ${mode} workflow on <b>${esc(getCfg().ghRepo)}</b>.`;
      showToast("Cloud pipeline triggered on GitHub!");
      render();
    }).catch((e) => { showToast(e.message); appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  };

  document.querySelectorAll("[data-action='run-live']").forEach((b) => { b.onclick = () => triggerRun("daily", false); });
  document.querySelectorAll("[data-action='run-dry']").forEach((b) => { b.onclick = () => triggerRun("daily", true); });
  document.querySelectorAll("[data-action='run-eng']").forEach((b) => { b.onclick = () => triggerRun("engagement", false); });
  document.querySelectorAll("[data-action='run-cloud']").forEach((b) => { b.onclick = () => triggerCloudRun("daily", false); });
  document.querySelectorAll("[data-action='refresh-runs']").forEach((b) => {
    b.onclick = () => withLoader("Fetching GitHub workflow runs...", async () => {
      appState.workflowRuns = await window.MetaControlHub.githubGetRuns(getCfg());
      render();
    }).catch((e) => showToast(e.message));
  });

  // Accounts tab handlers
  const oauthBtnAcc = document.getElementById("btnMetaOAuthAcc");
  if (oauthBtnAcc) {
    oauthBtnAcc.onclick = () => window.MetaControlHub.startMetaOAuth(getCfg(), Boolean(document.getElementById("chkIgEngageAcc")?.checked));
  }
  document.querySelectorAll(".acc-oauth-trigger").forEach((b) => {
    b.onclick = () => window.MetaControlHub.startMetaOAuth(getCfg(), false);
  });
  document.querySelectorAll(".acc-refresh-pages").forEach((b) => {
    b.onclick = async () => {
      const c = getCfg();
      const tok = c.metaUserToken || c.metaPageToken;
      await withLoader("Loading Facebook Pages & Instagram...", async () => {
        const res = await window.MetaControlHub.discoverMetaPages(tok);
        appState.discoveredPages = res.pages;
        appState.hubStatusMsg = `Loaded ${res.pages.length} Page(s).`;
        render();
      }).catch((e) => showToast(e.message));
    };
  });
  const copyAccUrl = document.getElementById("btnCopyOAuthAcc");
  if (copyAccUrl) {
    copyAccUrl.onclick = () => {
      navigator.clipboard.writeText(window.MetaControlHub.getOAuthRedirectUri(getCfg()));
      showToast("Copied OAuth Redirect URI!");
    };
  }
  const btnAccSubMsg = document.getElementById("btnAccSubMessenger");
  if (btnAccSubMsg) {
    btnAccSubMsg.onclick = () => withLoader("Subscribing Page to Messenger DM...", async () => {
      const c = getCfg();
      await window.MetaControlHub.subscribePageToMessenger(c.metaPageId, c.metaPageToken);
      window.MetaControlHub.saveConfig({ metaMessengerSubscribed: true });
      showToast("Messenger DM Webhook subscribed!");
      render();
    }).catch((e) => showToast(e.message));
  }
  document.querySelectorAll("[data-disconnect]").forEach((b) => {
    b.onclick = () => {
      const target = b.dataset.disconnect;
      if (target === "facebook") window.MetaControlHub.saveConfig({ metaPageId: "", metaPageName: "", metaPageToken: "", metaMessengerSubscribed: false });
      if (target === "instagram") window.MetaControlHub.saveConfig({ metaIgId: "", metaIgUsername: "" });
      if (target === "messenger") window.MetaControlHub.saveConfig({ metaMessengerSubscribed: false });
      if (target === "threads") window.MetaControlHub.saveConfig({ metaThreadsId: "", metaThreadsToken: "", metaThreadsUsername: "" });
      showToast(`Disconnected ${target}`);
      render();
    };
  });

  // AI Agent switches
  document.querySelectorAll(".auto-toggle").forEach((chk) => {
    chk.onchange = () => {
      window.MetaControlHub.saveConfig({ automations: { [chk.dataset.key]: chk.checked } });
      showToast(`${chk.dataset.key} turned ${chk.checked ? "ON" : "OFF"}`);
      render();
    };
  });
  const selLim = document.getElementById("selDailyLimit");
  if (selLim) {
    selLim.onchange = () => window.MetaControlHub.saveConfig({ automations: { dailyPostsLimit: Number(selLim.value) } });
  }

  // Content Studio bindings
  const captureStudio = () => {
    appState.studioDraft.title = document.getElementById("inPostTitle")?.value || "";
    appState.studioDraft.caption = document.getElementById("inPostCaption")?.value || "";
    appState.studioDraft.hashtags = document.getElementById("inPostTags")?.value || "";
    appState.studioDraft.mediaUrl = document.getElementById("inPostMediaUrl")?.value || "";
    appState.studioDraft.scheduleAt = document.getElementById("inScheduleAt")?.value || "";
    appState.studioDraft.platforms = Array.from(document.querySelectorAll(".studio-plat:checked")).map((c) => c.value);
  };
  const selProd = document.getElementById("selStudioProduct");
  if (selProd) {
    selProd.onchange = () => {
      const p = appState.products.find((x) => String(x.id) === String(selProd.value));
      if (p) {
        appState.studioDraft.productId = p.id;
        appState.studioDraft.title = p.name;
        appState.studioDraft.mediaUrl = p.image_url || "";
        appState.studioDraft.isVideo = false;
        render();
      }
    };
  }
  const fileInp = document.getElementById("inPostFile");
  if (fileInp) {
    fileInp.onchange = () => {
      const file = fileInp.files?.[0];
      if (!file) return;
      appState.studioDraft.isVideo = file.type.startsWith("video/");
      const reader = new FileReader();
      reader.onload = () => {
        appState.studioDraft.mediaUrl = reader.result;
        render();
      };
      reader.readAsDataURL(file);
    };
  }
  const genCap = document.getElementById("btnGenCaption");
  if (genCap) {
    genCap.onclick = () => withLoader("AI generating marketing caption...", async () => {
      captureStudio();
      const prod = appState.products.find((x) => String(x.id) === String(appState.studioDraft.productId)) || { name: appState.studioDraft.title || "Featured Product" };
      const res = await window.MetaControlHub.generateAiContent(getCfg(), prod, "caption");
      appState.studioDraft.caption = res.caption;
      showToast(`Generated caption (${res.provider})`);
      render();
    });
  }
  const genTag = document.getElementById("btnGenHashtags");
  if (genTag) {
    genTag.onclick = () => withLoader("Generating targeted hashtags...", async () => {
      captureStudio();
      const prod = appState.products.find((x) => String(x.id) === String(appState.studioDraft.productId)) || { name: appState.studioDraft.title || "Featured Product" };
      const res = await window.MetaControlHub.generateAiContent(getCfg(), prod, "hashtags");
      appState.studioDraft.hashtags = res.hashtags;
      render();
    });
  }
  const saveDraftBtn = document.getElementById("btnSaveDraft");
  if (saveDraftBtn) {
    saveDraftBtn.onclick = () => {
      captureStudio();
      window.MetaControlHub.saveDraft({ ...appState.studioDraft, scheduleAt: "" });
      showToast("Saved to Drafts!");
      render();
    };
  }
  const schedBtn = document.getElementById("btnSchedulePost");
  if (schedBtn) {
    schedBtn.onclick = () => {
      captureStudio();
      if (!appState.studioDraft.scheduleAt) return showToast("Pick a schedule date & time first.");
      window.MetaControlHub.saveDraft(appState.studioDraft);
      showToast("Post scheduled cleanly!");
      render();
    };
  }
  const pubNowBtn = document.getElementById("btnPublishNow");
  if (pubNowBtn) {
    pubNowBtn.onclick = () => withLoader("Publishing post directly to Meta...", async () => {
      captureStudio();
      const res = await window.MetaControlHub.publishCustomStudioPost(getCfg(), appState.studioDraft);
      appState.reportData.published_posts = window.MetaControlHub.loadDirectPosts();
      showToast(`Published to ${res.published.length} channel(s)!`);
      render();
    }).catch((e) => showToast(e.message));
  }
  const mktThis = document.getElementById("btnMarketThisProd");
  if (mktThis) {
    mktThis.onclick = () => triggerRun("new_product", false, appState.studioDraft.productId);
  }
  const syncProdsBtn = document.getElementById("btnSyncProducts");
  if (syncProdsBtn) {
    syncProdsBtn.onclick = () => syncAll(true);
  }
  document.querySelectorAll(".load-prod-studio").forEach((b) => {
    b.onclick = () => {
      const p = appState.products.find((x) => String(x.id) === String(b.dataset.pid));
      if (!p) return;
      appState.studioDraft = { ...appState.studioDraft, productId: p.id, title: p.name, mediaUrl: p.image_url || "", isVideo: false };
      appState.contentSubTab = "create";
      render();
    };
  });
  document.querySelectorAll(".market-prod-btn").forEach((b) => {
    b.onclick = () => triggerRun("new_product", false, b.dataset.pid);
  });
  document.querySelectorAll(".edit-draft-btn").forEach((b) => {
    b.onclick = () => {
      const d = window.MetaControlHub.getDrafts().find((x) => String(x.id) === String(b.dataset.did));
      if (!d) return;
      appState.studioDraft = { ...d };
      appState.contentSubTab = "create";
      render();
    };
  });
  document.querySelectorAll(".del-draft-btn").forEach((b) => {
    b.onclick = () => { window.MetaControlHub.deleteDraft(b.dataset.did); render(); };
  });
  const copyGrp = document.getElementById("copyGroupBtn");
  if (copyGrp) {
    copyGrp.onclick = () => {
      navigator.clipboard.writeText(appState.reportData.creative?.group_share_pack || "");
      showToast("Copied Group Share text!");
    };
  }

  // Orders handlers
  document.querySelectorAll(".confirm-order-btn").forEach((b) => {
    b.onclick = () => withLoader("Confirming order in WooCommerce...", async () => {
      const cfg = getCfg();
      const oid = b.dataset.oid;
      const r = await fetch(`${cfg.wpUrl.replace(/\/$/, "")}/wp-json/meta-ai/v1/orders/${oid}/confirm`, {
        method: "POST",
        headers: { "X-Meta-AI-Key": cfg.wpApiKey },
      });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      showToast(`Order #${oid} moved to Processing!`);
      await syncAll(false);
    }).catch((e) => showToast(e.message));
  });

  // Setup Wizard handlers (preserving every existing button action)
  document.querySelectorAll(".save-setup-btn").forEach((b) => {
    b.onclick = () => {
      readSetupForm();
      appState.hubStatusMsg = "Configuration saved locally.";
      showToast("Configuration saved!");
      render();
    };
  });
  const btnGh = document.getElementById("btnGhConnect");
  if (btnGh) {
    btnGh.onclick = () => withLoader("Connecting GitHub & auto-forking...", async () => {
      const c = readSetupForm();
      const res = await window.MetaControlHub.githubGetUserAndFork(c.ghToken, true);
      window.MetaControlHub.saveConfig({ ghRepo: res.repo });
      appState.hubStatusMsg = `Connected as <b>${esc(res.login)}</b> (${esc(res.repo)})`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const btnTestGh = document.getElementById("btnTestGh");
  if (btnTestGh) {
    btnTestGh.onclick = () => withLoader("Testing GitHub connection...", async () => {
      const c = readSetupForm();
      const r = await window.MetaControlHub.testGitHubConnection(c);
      appState.hubStatusMsg = `Repo reachable: <b>${esc(r.repo)}</b> (${r.canPush ? "Write/Admin PAT active" : r.hasToken ? "Read-only on this repo - click Connect & Auto-Fork for cloud automation" : "Read-only mode"})`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const verifyFn = () => withLoader("Verifying WordPress & WooCommerce...", async () => {
    const c = readSetupForm();
    const h = await window.MetaControlHub.testStoreConnection(c);
    appState.products = await window.MetaControlHub.fetchWooCommerceProducts(c);
    appState.hubStatusMsg = `Store: <b>${esc(h.store_name)}</b> - WooCommerce: ${h.woocommerce_active ? "Active" : "Missing"} (${Number(h.products_count)} products synced)`;
    render();
  }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  const bv1 = document.getElementById("btnVerifyStore");
  const bv2 = document.getElementById("btnVerifyStore2");
  if (bv1) bv1.onclick = verifyFn;
  if (bv2) bv2.onclick = verifyFn;

  const btnOAuth = document.getElementById("btnMetaOAuth");
  if (btnOAuth) {
    btnOAuth.onclick = () => window.MetaControlHub.startMetaOAuth(readSetupForm(), Boolean(document.getElementById("chkIgEngage")?.checked));
  }
  const btnCopyOAuth = document.getElementById("btnCopyOAuthUrl");
  if (btnCopyOAuth) {
    btnCopyOAuth.onclick = () => {
      navigator.clipboard.writeText(window.MetaControlHub.getOAuthRedirectUri(getCfg()));
      showToast("Copied OAuth Redirect URI!");
    };
  }
  const btnDisc = document.getElementById("btnDiscoverPages");
  if (btnDisc) {
    btnDisc.onclick = () => withLoader("Fetching Meta Pages & Instagram...", async () => {
      const c = readSetupForm();
      const res = await window.MetaControlHub.discoverMetaPages(c.metaUserToken || c.metaPageToken);
      appState.discoveredPages = res.pages;
      appState.hubStatusMsg = `Found ${res.pages.length} Page(s).`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  document.querySelectorAll(".pick-page-btn").forEach((btn) => {
    btn.onclick = () => withLoader("Connecting selected Page...", async () => {
      const p = appState.discoveredPages[Number(btn.dataset.idx)];
      let subOk = false;
      try { subOk = await window.MetaControlHub.subscribePageToMessenger(p.id, p.access_token); } catch {}
      window.MetaControlHub.saveConfig({
        metaPageId: p.id, metaPageName: p.name, metaPageToken: p.access_token,
        metaIgId: p.ig_id, metaIgUsername: p.ig_username, metaMessengerSubscribed: subOk,
      });
      appState.hubStatusMsg = `Connected <b>${esc(p.name)}</b>${p.ig_id ? " + Instagram" : ""}${subOk ? " + Messenger" : ""}`;
      render();
    });
  });
  const btnSubM = document.getElementById("btnSubMessenger");
  if (btnSubM) {
    btnSubM.onclick = () => withLoader("Subscribing Page to Messenger...", async () => {
      const c = readSetupForm();
      await window.MetaControlHub.subscribePageToMessenger(c.metaPageId, c.metaPageToken);
      window.MetaControlHub.saveConfig({ metaMessengerSubscribed: true });
      appState.hubStatusMsg = "Page subscribed to Messenger DM webhook.";
      render();
    }).catch((e) => { appState.hubStatusMsg = `Warning: ${esc(e.message)}`; render(); });
  }
  const btnTh = document.getElementById("btnDiscoverThreads");
  if (btnTh) {
    btnTh.onclick = () => withLoader("Fetching Threads account...", async () => {
      const c = readSetupForm();
      const t = await window.MetaControlHub.discoverThreadsAccount(c.metaThreadsToken);
      window.MetaControlHub.saveConfig({ metaThreadsId: t.id, metaThreadsUsername: t.username });
      appState.hubStatusMsg = `Connected Threads: @${esc(t.username || t.id)}`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const btnTestAi = document.getElementById("btnTestAiKey");
  if (btnTestAi) {
    btnTestAi.onclick = () => withLoader("Testing Gemini / OpenRouter API key...", async () => {
      const res = await window.MetaControlHub.testAiKey(readSetupForm());
      appState.hubStatusMsg = `AI API key verified via <b>${esc(res.provider)}</b>.`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const btnPushGh = document.getElementById("btnSyncGitHub");
  if (btnPushGh) {
    btnPushGh.onclick = () => withLoader("Encrypting secrets & pushing to GitHub...", async () => {
      const res = await window.MetaControlHub.githubSyncAll(readSetupForm());
      appState.hubStatusMsg = `Pushed config & ${res.pushed.length} encrypted secrets to <b>${esc(res.repo)}</b>.`;
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const btnZip = document.getElementById("btnExportZip");
  if (btnZip) {
    btnZip.onclick = () => withLoader("Generating pre-configured WordPress ZIP...", async () => {
      await window.MetaControlHub.exportWooCommercePluginZip(readSetupForm());
      appState.hubStatusMsg = "Generated <b>meta-ai-marketing-connector.zip</b>. Upload and activate in WordPress Plugins.";
      render();
    }).catch((e) => { appState.hubStatusMsg = `Error: ${esc(e.message)}`; render(); });
  }
  const btnDry = document.getElementById("btnRunDry");
  const btnLive = document.getElementById("btnRunLive");
  const btnEng = document.getElementById("btnRunEng");
  const btnCloudLive = document.getElementById("btnRunCloudLive");
  const btnRuns = document.getElementById("btnRefreshRuns");
  if (btnDry) btnDry.onclick = () => triggerRun("daily", true);
  if (btnLive) btnLive.onclick = () => triggerRun("daily", false);
  if (btnEng) btnEng.onclick = () => triggerRun("engagement", false);
  if (btnCloudLive) btnCloudLive.onclick = () => triggerCloudRun("daily", false);
  if (btnRuns) {
    btnRuns.onclick = () => withLoader("Checking workflow runs...", async () => {
      appState.workflowRuns = await window.MetaControlHub.githubGetRuns(readSetupForm());
      render();
    }).catch((e) => showToast(e.message));
  }

  const btnOpenWiz = document.getElementById("btnOpenWizard");
  if (btnOpenWiz) {
    btnOpenWiz.onclick = () => {
      window.MetaControlHub.saveConfig({ onboardingCompleted: false, onboardingStep: 1 });
      appState.hubStatusMsg = "";
      render();
    };
  }

  // Settings handlers
  const saveSetBtn = document.getElementById("btnSaveSettings");
  if (saveSetBtn) {
    saveSetBtn.onclick = () => {
      window.MetaControlHub.saveConfig({
        targetLanguage: document.getElementById("inTargetLang")?.value || "bilingual",
        brandPrimary: document.getElementById("inBrandPrimary")?.value || "#0866FF",
        brandAccent: document.getElementById("inBrandAccent")?.value || "#0082FB",
      });
      showToast("Preferences saved!");
      render();
    };
  }
  const resetLogsBtn = document.getElementById("btnResetCache");
  if (resetLogsBtn) {
    resetLogsBtn.onclick = () => {
      localStorage.removeItem("ma_activity_logs_v1");
      showToast("Activity logs cleared");
      render();
    };
  }
}

document.querySelectorAll(".nav-btn, .side-btn").forEach((btn) => {
  btn.addEventListener("click", () => goNav(btn.dataset.nav, btn.dataset.sub || null));
});
document.getElementById("refreshBtn").addEventListener("click", () => syncAll(true));

async function processOAuthResult(oauth, keepOnboardingStep = false) {
  if (!oauth || (!oauth.token && !oauth.error)) return;

  // Web bridge: if Chrome returned from Facebook OAuth for a request started inside the Android APK,
  // send the token back to the APK via metaai://oauth custom scheme and show one-tap fallback controls.
  if (!window.MetaControlHub.isNativePlatform() && oauth.state === "meta_oauth_native" && oauth.token) {
    const deepLink = `metaai://oauth#access_token=${encodeURIComponent(oauth.token)}&state=meta_oauth_native`;
    const overlay = document.getElementById("nativeReturnOverlay");
    const openBtn = document.getElementById("btnOpenNativeApp");
    const copyBtn = document.getElementById("btnCopyNativeToken");
    const stayBtn = document.getElementById("btnStayWeb");
    if (openBtn) openBtn.href = deepLink;
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard.writeText(oauth.token);
        showToast("Token copied. Paste inside APK Step 3 if needed.");
      };
    }
    if (stayBtn) {
      stayBtn.onclick = async () => {
        if (overlay) overlay.classList.add("hidden");
        await applyMetaOAuthToken(oauth, keepOnboardingStep);
      };
    }
    if (overlay) overlay.classList.remove("hidden");
    setTimeout(() => {
      try { window.location.href = deepLink; } catch {}
    }, 150);
    return;
  }

  await applyMetaOAuthToken(oauth, keepOnboardingStep);
}

async function applyMetaOAuthToken(oauth, keepOnboardingStep = false) {
  const cfg = getCfg();
  if (cfg.onboardingCompleted && !keepOnboardingStep) appState.nav = "accounts";
  await withLoader("Finishing Meta OAuth connection...", async () => {
    if (oauth.error) {
      appState.hubStatusMsg = `Meta OAuth Error: ${esc(oauth.error)}`;
    } else if (oauth.token) {
      window.MetaControlHub.saveConfig({ metaUserToken: oauth.token });
      const res = await window.MetaControlHub.discoverMetaPages(oauth.token);
      appState.discoveredPages = res.pages;
      const patch = { metaGrantedScopes: res.granted || [] };
      if (res.pages.length === 1) {
        const p = res.pages[0];
        let subOk = false;
        try { subOk = await window.MetaControlHub.subscribePageToMessenger(p.id, p.access_token); } catch {}
        Object.assign(patch, {
          metaPageId: p.id, metaPageName: p.name, metaPageToken: p.access_token,
          metaIgId: p.ig_id, metaIgUsername: p.ig_username, metaMessengerSubscribed: subOk,
        });
      }
      window.MetaControlHub.saveConfig(patch);
      appState.hubStatusMsg = `Meta OAuth connected (${res.pages.length} Page(s)).`;
    }
  }).catch((e) => { appState.hubStatusMsg = `Warning: ${esc(e.message)}`; });
  render();
}

(async function boot() {
  window.MetaUIViews.injectNavIcons();

  // Register Android Capacitor deep-link listener for metaai://oauth#access_token=...
  const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
  if (capApp && capApp.addListener) {
    capApp.addListener("appUrlOpen", async (event) => {
      if (event && event.url && event.url.startsWith("metaai://oauth")) {
        const parsed = window.MetaControlHub.consumeOAuthResponse(event.url);
        await processOAuthResult(parsed, true);
      }
    });
    try {
      const launch = await capApp.getLaunchUrl();
      if (launch && launch.url && launch.url.startsWith("metaai://oauth")) {
        await processOAuthResult(window.MetaControlHub.consumeOAuthResponse(launch.url), true);
      }
    } catch {}
  }

  const oauth = window.MetaControlHub.consumeOAuthResponse();
  if (oauth && (oauth.token || oauth.error)) {
    await processOAuthResult(oauth);
  }
  await syncAll(true);
})();
