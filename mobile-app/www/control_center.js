/**
 * App-First Control Center (Preserves all existing endpoints, OAuth, SealedBox Secrets & ZIP export):
 * - Auto-detects GitHub repo from build metadata or GitHub Pages origin
 * - Fetches live WooCommerce products & dashboard orders/leads
 * - Direct AI Caption & Hashtag generation via Gemini or OpenRouter
 * - Meta OAuth (Facebook Page, Instagram Business, Messenger DM) & Threads discovery
 * - Pre-Configured WooCommerce Plugin ZIP builder
 */
(function (global) {
  const FALLBACK_REPO = "nasibahanabinan/meta-commerce-ai-agent";
  const DEFAULT_META_APP_ID = "1607063841174427";
  const STORAGE_KEY = "ma_control_cfg_v2";
  const DRAFTS_KEY = "ma_content_drafts_v1";
  const LOGS_KEY = "ma_activity_logs_v1";
  const REPORT_KEY = "ma_direct_report_v1";
  const POSTS_KEY = "ma_direct_posts_v1";
  const REPLIED_KEY = "ma_direct_replied_v1";
  const PROMOTED_KEY = "ma_direct_promoted_v1";

  function detectDefaultRepo() {
    if (global.META_AI_BUILD_INFO && global.META_AI_BUILD_INFO.defaultRepo) {
      return global.META_AI_BUILD_INFO.defaultRepo;
    }
    const loc = global.location;
    if (loc && loc.hostname && loc.hostname.endsWith(".github.io")) {
      const owner = loc.hostname.split(".")[0];
      const seg = (loc.pathname || "/").split("/").filter(Boolean)[0];
      if (owner && seg) return `${owner}/${seg}`;
    }
    return FALLBACK_REPO;
  }

  function randomToken(len, prefix = "") {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const arr = new Uint8Array(len);
    crypto.getRandomValues(arr);
    let out = prefix;
    for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
    return out;
  }

  function loadConfig() {
    const autoRepo = detectDefaultRepo();
    const defaults = {
      ghToken: localStorage.getItem("ma_gh_token") || "",
      ghRepo: localStorage.getItem("ma_gh_repo") || autoRepo,
      wpUrl: localStorage.getItem("ma_wp_url") || "",
      wpApiKey: localStorage.getItem("ma_api_key") || "",
      verifyToken: "",
      aiKey: "",
      imgbbKey: "",
      metaAppId: DEFAULT_META_APP_ID,
      metaAppSecret: "",
      metaUserToken: "",
      metaPageId: "",
      metaPageName: "",
      metaPageToken: "",
      metaIgId: "",
      metaIgUsername: "",
      metaMessengerSubscribed: false,
      metaGrantedScopes: [],
      metaThreadsId: "",
      metaThreadsToken: "",
      metaThreadsUsername: "",
      storeName: "My E-Commerce Brand",
      currency: "BDT",
      targetLanguage: "bilingual",
      deliveryPolicy: "Inside City: 60 BDT, Outside City: 120 BDT (Cash on Delivery)",
      brandPrimary: "#0866FF",
      brandAccent: "#0082FB",
      tgBotToken: "",
      tgChatId: "",
      onboardingCompleted: false,
      onboardingStep: 1,
      automations: {
        autoPosting: true,
        autoReply: true,
        commentToDm: true,
        leadGeneration: true,
        campaignScheduler: true,
        newProductAutoMarketing: true,
        dailyPostsLimit: 2,
      },
    };
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      const merged = {
        ...defaults,
        ...saved,
        automations: { ...defaults.automations, ...(saved.automations || {}) },
      };
      if (saved.onboardingCompleted === undefined) {
        merged.onboardingCompleted = Boolean(merged.wpUrl && merged.metaPageId && merged.aiKey);
      }
      if (!merged.metaAppId) merged.metaAppId = DEFAULT_META_APP_ID;
      if (!merged.ghRepo) merged.ghRepo = autoRepo;
      return merged;
    } catch {
      return defaults;
    }
  }

  function saveConfig(partial) {
    const cur = loadConfig();
    const merged = {
      ...cur,
      ...partial,
      automations: { ...cur.automations, ...((partial && partial.automations) || {}) },
    };
    if (!merged.wpApiKey) merged.wpApiKey = randomToken(26, "ma_");
    if (!merged.verifyToken) merged.verifyToken = randomToken(20);
    if (!merged.metaAppId) merged.metaAppId = DEFAULT_META_APP_ID;
    if (!merged.ghRepo) merged.ghRepo = detectDefaultRepo();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
    localStorage.setItem("ma_wp_url", merged.wpUrl || "");
    localStorage.setItem("ma_api_key", merged.wpApiKey || "");
    localStorage.setItem("ma_gh_repo", merged.ghRepo || "");
    localStorage.setItem("ma_gh_token", merged.ghToken || "");
    return merged;
  }

  function addLog(category, message, level = "info") {
    let logs = [];
    try { logs = JSON.parse(localStorage.getItem(LOGS_KEY) || "[]"); } catch {}
    logs.unshift({
      id: Date.now(),
      category,
      message,
      level,
      at: new Date().toISOString(),
    });
    localStorage.setItem(LOGS_KEY, JSON.stringify(logs.slice(0, 60)));
    return logs;
  }

  function getLogs() {
    try { return JSON.parse(localStorage.getItem(LOGS_KEY) || "[]"); } catch { return []; }
  }

  function getDrafts() {
    try { return JSON.parse(localStorage.getItem(DRAFTS_KEY) || "[]"); } catch { return []; }
  }

  function saveDraft(draft) {
    const list = getDrafts();
    list.unshift({ id: Date.now(), createdAt: new Date().toISOString(), ...draft });
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(list.slice(0, 30)));
    return list;
  }

  function deleteDraft(id) {
    const list = getDrafts().filter((d) => String(d.id) !== String(id));
    localStorage.setItem(DRAFTS_KEY, JSON.stringify(list));
    return list;
  }

  function loadJsonStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJsonStore(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
    return val;
  }

  function loadDirectReport() { return loadJsonStore(REPORT_KEY, null); }
  function saveDirectReport(report) { return saveJsonStore(REPORT_KEY, report); }
  function loadDirectPosts() { return loadJsonStore(POSTS_KEY, []); }
  function saveDirectPosts(posts) { return saveJsonStore(POSTS_KEY, (posts || []).slice(-100)); }

  function b64ToBytes(b64) {
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  function bytesToB64(bytes) {
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin);
  }

  async function ghRequest(path, token, opts = {}) {
    const headers = {
      Accept: "application/vnd.github+json",
      "Content-Type": "application/json",
      ...(opts.headers || {}),
    };
    if (token) headers.Authorization = `Bearer ${token}`;
    const r = await fetch(`https://api.github.com${path}`, { ...opts, headers });
    const text = await r.text();
    let json = null;
    try { json = text ? JSON.parse(text) : null; } catch {}
    if (!r.ok) {
      throw new Error((json && json.message) || `GitHub HTTP ${r.status}`);
    }
    return json;
  }

  async function githubGetUserAndFork(token, autoFork = false) {
    const user = await ghRequest("/user", token);
    const login = user.login;
    const targetRepo = `${login}/meta-commerce-ai-agent`;
    let exists = false;
    try {
      await ghRequest(`/repos/${targetRepo}`, token);
      exists = true;
    } catch {
      exists = false;
    }
    if (!exists && autoFork) {
      await ghRequest(`/repos/${FALLBACK_REPO}/forks`, token, { method: "POST" });
      for (let i = 0; i < 8; i++) {
        await new Promise((res) => setTimeout(res, 1500));
        try {
          await ghRequest(`/repos/${targetRepo}`, token);
          exists = true;
          break;
        } catch {}
      }
    }
    addLog("GitHub", `Connected as ${login} (${targetRepo})`, "success");
    return { login, avatar: user.avatar_url, repo: targetRepo, exists };
  }

  async function testGitHubConnection(cfg) {
    const repo = (cfg.ghRepo || detectDefaultRepo()).trim();
    const data = await ghRequest(`/repos/${repo}`, cfg.ghToken || "");
    const canPush = Boolean(data.permissions && (data.permissions.push || data.permissions.admin));
    return { repo: data.full_name, private: data.private, defaultBranch: data.default_branch, hasToken: Boolean(cfg.ghToken), canPush };
  }

  async function resolveWritableRepo(cfg) {
    if (!cfg.ghToken) {
      throw new Error("Add your GitHub Personal Access Token (optional Cloud setup) first.");
    }
    let repo = (cfg.ghRepo || "").trim();
    if (repo) {
      try {
        const info = await ghRequest(`/repos/${repo}`, cfg.ghToken);
        if (info.permissions && (info.permissions.push || info.permissions.admin)) {
          return info.full_name || repo;
        }
      } catch {}
    }
    const forked = await githubGetUserAndFork(cfg.ghToken, true);
    if (!forked.exists) {
      throw new Error("Could not create your GitHub fork automatically. Run campaigns directly in-app or retry Connect & Auto-Fork.");
    }
    saveConfig({ ghRepo: forked.repo });
    return forked.repo;
  }

  function sealGitHubSecret(publicKeyB64, secretValue) {
    if (!global.nacl || !global.sealedBox) {
      throw new Error("Encryption library not loaded.");
    }
    const keyBytes = b64ToBytes(publicKeyB64);
    const msgBytes = new TextEncoder().encode(String(secretValue));
    const encrypted = global.sealedBox.seal(msgBytes, keyBytes);
    return bytesToB64(encrypted);
  }

  async function githubSyncAll(cfg) {
    if (!cfg.ghToken) {
      throw new Error("Enter a GitHub Personal Access Token (PAT) first to push encrypted secrets.");
    }
    const cleanUrl = (cfg.wpUrl || "").trim().replace(/\/$/, "");
    const repo = await resolveWritableRepo(cfg);

    const agentConfig = {
      store_name: cfg.storeName || "My E-Commerce Brand",
      store_url: cleanUrl,
      currency: cfg.currency || "BDT",
      target_language: cfg.targetLanguage || "bilingual",
      brand_tagline: "Premium Quality - Fast Cash on Delivery",
      brand_primary_color: cfg.brandPrimary || "#0866FF",
      brand_accent_color: cfg.brandAccent || "#0082FB",
      daily_posts_limit: Number(cfg.automations?.dailyPostsLimit || 2),
      publish_to: {
        facebook_page: Boolean(cfg.metaPageId && cfg.metaPageToken && cfg.automations?.autoPosting !== false),
        instagram_business: Boolean(cfg.metaIgId && cfg.automations?.autoPosting !== false),
        threads: Boolean(cfg.metaThreadsId && cfg.metaThreadsToken && cfg.automations?.autoPosting !== false),
      },
      delivery_policy: cfg.deliveryPolicy || "Inside City: 60 BDT, Outside City: 120 BDT",
      timezone_offset_hours: 6,
    };

    let sha = undefined;
    try {
      const existing = await ghRequest(`/repos/${repo}/contents/config/agent_config.json`, cfg.ghToken);
      sha = existing.sha;
    } catch {}

    await ghRequest(`/repos/${repo}/contents/config/agent_config.json`, cfg.ghToken, {
      method: "PUT",
      body: JSON.stringify({
        message: "chore: sync store brand config from Meta Marketing Studio",
        content: bytesToB64(new TextEncoder().encode(JSON.stringify(agentConfig, null, 2) + "\n")),
        sha,
      }),
    });

    const pub = await ghRequest(`/repos/${repo}/actions/secrets/public-key`, cfg.ghToken);
    const secretMap = {
      WC_STORE_URL: cleanUrl,
      WP_APP_API_KEY: cfg.wpApiKey,
      META_PAGE_ID: cfg.metaPageId,
      META_PAGE_TOKEN: cfg.metaPageToken,
      META_IG_ACCOUNT_ID: cfg.metaIgId,
      META_THREADS_USER_ID: cfg.metaThreadsId,
      META_THREADS_TOKEN: cfg.metaThreadsToken,
      IMGBB_API_KEY: cfg.imgbbKey,
      TELEGRAM_BOT_TOKEN: cfg.tgBotToken,
      TELEGRAM_CHAT_ID: cfg.tgChatId,
    };
    if (cfg.aiKey) {
      if (cfg.aiKey.startsWith("sk-or-")) {
        secretMap.OPENROUTER_API_KEY = cfg.aiKey;
      } else {
        secretMap.GEMINI_API_KEY = cfg.aiKey;
      }
    }

    const pushed = [];
    for (const [name, val] of Object.entries(secretMap)) {
      if (!val) continue;
      const encrypted_value = sealGitHubSecret(pub.key, val);
      await ghRequest(`/repos/${repo}/actions/secrets/${name}`, cfg.ghToken, {
        method: "PUT",
        body: JSON.stringify({ encrypted_value, key_id: pub.key_id }),
      });
      pushed.push(name);
    }

    addLog("Deploy", `Pushed config + ${pushed.length} encrypted secrets to ${repo}`, "success");
    return { pushed, repo };
  }

  async function githubTriggerWorkflow(cfg, mode = "daily", dryRun = false, productId = "0") {
    if (!cfg.ghToken) throw new Error("Add your GitHub Personal Access Token to trigger cloud workflows.");
    const repo = await resolveWritableRepo(cfg);
    await ghRequest(`/repos/${repo}/actions/workflows/daily_marketing.yml/dispatches`, cfg.ghToken, {
      method: "POST",
      body: JSON.stringify({
        ref: "main",
        inputs: { mode, product_id: String(productId || "0"), dry_run: dryRun ? "true" : "false" },
      }),
    });
    addLog("Workflow", `Triggered cloud ${mode} pipeline on ${repo} (dry_run=${dryRun}, product_id=${productId || 0})`, "success");
    return true;
  }

  async function githubGetRuns(cfg) {
    const repo = (cfg.ghRepo || detectDefaultRepo()).trim();
    const data = await ghRequest(`/repos/${repo}/actions/runs?per_page=8`, cfg.ghToken || "");
    return data.workflow_runs || [];
  }

  function getOAuthRedirectUri(cfg) {
    const loc = global.location;
    const isWebHost = loc && /^https?:$/.test(loc.protocol) && !/^(localhost|127\.0\.0\.1)$/i.test(loc.hostname);
    if (isWebHost) {
      return `${loc.origin}${loc.pathname}`;
    }
    const repo = (cfg && cfg.ghRepo) || detectDefaultRepo();
    if (repo && repo.includes("/")) {
      const [owner, name] = repo.trim().split("/");
      return `https://${owner}.github.io/${name}/`;
    }
    return "https://nasibahanabinan.github.io/meta-commerce-ai-agent/";
  }

  function isNativePlatform() {
    return Boolean(global.Capacitor && global.Capacitor.isNativePlatform && global.Capacitor.isNativePlatform());
  }

  function isStepComplete(cfg, step) {
    if (step === 1) return Boolean(cfg.wpUrl && /^https?:\/\//i.test(cfg.wpUrl.trim()) && cfg.wpApiKey);
    if (step === 2) return Boolean(cfg.metaPageId && cfg.metaPageToken);
    if (step === 3) return Boolean(cfg.aiKey);
    return true;
  }

  function startMetaOAuth(cfg, includeOptionalIgEngage = false) {
    const appId = (cfg && cfg.metaAppId) || DEFAULT_META_APP_ID;
    const redirect = getOAuthRedirectUri(cfg);
    const scopes = [
      "pages_show_list",
      "pages_read_engagement",
      "pages_manage_posts",
      "pages_manage_engagement",
      "pages_manage_metadata",
      "pages_messaging",
      "instagram_basic",
      "instagram_content_publish",
      "business_management",
    ];
    if (includeOptionalIgEngage) {
      scopes.push("instagram_manage_comments", "instagram_manage_messages");
    }
    const scope = scopes.join(",");
    const native = isNativePlatform();
    const stateVal = native ? "meta_oauth_native" : "meta_oauth_web";
    const url =
      `https://www.facebook.com/v21.0/dialog/oauth?client_id=${encodeURIComponent(appId)}` +
      `&redirect_uri=${encodeURIComponent(redirect)}` +
      `&response_type=token&state=${encodeURIComponent(stateVal)}&scope=${encodeURIComponent(scope)}`;

    if (native) {
      global.open(url, "_system");
      return { openedExternal: true, redirect };
    }
    global.location.href = url;
    return { openedExternal: false, redirect };
  }

  function consumeOAuthResponse(customUrl = null) {
    let hash = "";
    let search = "";
    if (customUrl) {
      const hashIdx = customUrl.indexOf("#");
      const queryIdx = customUrl.indexOf("?");
      if (hashIdx >= 0) hash = customUrl.slice(hashIdx);
      if (queryIdx >= 0) search = hashIdx > queryIdx ? customUrl.slice(queryIdx, hashIdx) : customUrl.slice(queryIdx);
    } else if (global.location) {
      hash = global.location.hash || "";
      search = global.location.search || "";
    }
    const hashParams = new URLSearchParams(hash.startsWith("#") ? hash.slice(1) : hash);
    const queryParams = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);

    const token = hashParams.get("access_token") || queryParams.get("access_token");
    const err = hashParams.get("error_description") || queryParams.get("error_description") || hashParams.get("error") || queryParams.get("error");
    const stateVal = hashParams.get("state") || queryParams.get("state") || "";
    if (!customUrl && (token || err) && global.history && global.location) {
      history.replaceState(null, "", global.location.pathname);
    }
    return { token: token || null, error: err || null, state: stateVal };
  }

  async function inspectMetaPermissions(token) {
    try {
      const r = await fetch(`https://graph.facebook.com/v21.0/me/permissions?access_token=${encodeURIComponent(token)}`);
      const data = await r.json();
      if (r.ok && Array.isArray(data.data)) {
        return data.data.filter((p) => p.status === "granted").map((p) => p.permission);
      }
    } catch {}
    return [];
  }

  async function discoverMetaPages(token) {
    if (!token) throw new Error("Connect via OAuth or paste a Meta User/Page Token.");
    const granted = await inspectMetaPermissions(token);
    const r = await fetch(
      `https://graph.facebook.com/v21.0/me/accounts?fields=id,name,access_token,tasks,instagram_business_account{id,username,profile_picture_url}&access_token=${encodeURIComponent(token)}`
    );
    const data = await r.json();
    if (r.ok && Array.isArray(data.data) && data.data.length > 0) {
      return {
        granted,
        pages: data.data.map((p) => ({
          id: p.id,
          name: p.name,
          access_token: p.access_token || token,
          ig_id: p.instagram_business_account?.id || "",
          ig_username: p.instagram_business_account?.username || "",
          tasks: p.tasks || [],
        })),
      };
    }

    const r2 = await fetch(
      `https://graph.facebook.com/v21.0/me?fields=id,name,instagram_business_account{id,username}&access_token=${encodeURIComponent(token)}`
    );
    const p2 = await r2.json();
    if (!r2.ok || p2.error) {
      throw new Error((p2.error && p2.error.message) || (data.error && data.error.message) || "Invalid Meta token");
    }
    return {
      granted,
      pages: [{
        id: p2.id,
        name: p2.name || "Connected Page",
        access_token: token,
        ig_id: p2.instagram_business_account?.id || "",
        ig_username: p2.instagram_business_account?.username || "",
        tasks: [],
      }],
    };
  }

  async function subscribePageToMessenger(pageId, pageToken) {
    if (!pageId || !pageToken) throw new Error("Select a Facebook Page first.");
    const body = new URLSearchParams({
      subscribed_fields: "messages,messaging_postbacks",
      access_token: pageToken,
    });
    const r = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(pageId)}/subscribed_apps`, {
      method: "POST",
      body,
    });
    const data = await r.json();
    if (!r.ok || !data.success) {
      throw new Error((data.error && data.error.message) || "Could not subscribe page to Messenger webhook.");
    }
    addLog("Messenger", `Subscribed page ${pageId} to DM webhook`, "success");
    return true;
  }

  async function discoverThreadsAccount(token) {
    const r = await fetch(
      `https://graph.threads.net/v1.0/me?fields=id,username&access_token=${encodeURIComponent(token)}`
    );
    const data = await r.json();
    if (!r.ok || data.error) {
      throw new Error((data.error && data.error.message) || "Invalid Threads token");
    }
    addLog("Threads", `Connected @${data.username || data.id}`, "success");
    return { id: data.id, username: data.username || "" };
  }

  async function exportWooCommercePluginZip(cfg) {
    const updated = saveConfig(cfg);
    const prefilled = {
      ai_api_key: updated.aiKey || "",
      meta_page_id: updated.metaPageId || "",
      meta_page_token: updated.metaPageToken || "",
      meta_app_secret: updated.metaAppSecret || "",
      meta_ig_id: updated.metaIgId || "",
      meta_threads_id: updated.metaThreadsId || "",
      meta_threads_token: updated.metaThreadsToken || "",
      delivery_info: updated.deliveryPolicy || "Inside City: 60 BDT, Outside City: 120 BDT",
      store_language: updated.targetLanguage === "bilingual" ? "Bangla + English (Natural Friendly Tone)" : updated.targetLanguage,
      github_repo: updated.ghRepo || "",
      github_pat: updated.ghToken || "",
      app_api_key: updated.wpApiKey,
      verify_token: updated.verifyToken,
    };
    const blob = global.MetaAIPluginZip.generatePreconfiguredPluginZip(prefilled);
    const method = await global.MetaAIPluginZip.saveOrDownloadZip(blob, "meta-ai-marketing-connector.zip");
    addLog("WordPress", "Exported pre-configured WooCommerce plugin ZIP", "success");
    return { method, updated };
  }

  async function testStoreConnection(cfg) {
    if (!cfg.wpUrl || !cfg.wpApiKey) throw new Error("Enter Store URL and export/activate the plugin first.");
    const clean = cfg.wpUrl.trim().replace(/\/$/, "");
    const r = await fetch(`${clean}/wp-json/meta-ai/v1/health`, {
      headers: { "X-Meta-AI-Key": cfg.wpApiKey },
    });
    const data = await r.json();
    if (!r.ok || !data.ok) throw new Error(data.message || `HTTP ${r.status}`);
    addLog("WooCommerce", `Verified store ${data.store_name} (${data.products_count} products)`, "success");
    return data;
  }

  async function fetchWooCommerceProducts(cfg) {
    if (!cfg.wpUrl || !cfg.wpApiKey) return [];
    const clean = cfg.wpUrl.trim().replace(/\/$/, "");
    const r = await fetch(`${clean}/wp-json/meta-ai/v1/products`, {
      headers: { "X-Meta-AI-Key": cfg.wpApiKey },
    });
    if (!r.ok) return [];
    const data = await r.json();
    return Array.isArray(data.products) ? data.products : [];
  }

  async function generateAiContent(cfg, topicOrProduct, mode = "caption") {
    const key = (cfg.aiKey || "").trim();
    const fallbackCaption =
      `${topicOrProduct.name || "Featured Product"} - Special Offer\n\n` +
      `${topicOrProduct.short_description || "Premium quality with fast home delivery."}\n` +
      `Price: ${topicOrProduct.price || ""} ${cfg.currency || "BDT"}\n` +
      `${cfg.deliveryPolicy || ""}\n\n` +
      `Send a message on Inbox to place your order.`;
    const fallbackTags = "#OnlineShopping #Ecommerce #TrendingNow #SpecialOffer #CashOnDelivery #ShopNow";

    if (!key) {
      return { caption: fallbackCaption, hashtags: fallbackTags, provider: "offline-template" };
    }

    const prompt = mode === "hashtags"
      ? `Generate 12 high-converting e-commerce hashtags (space-separated, starting with #) for: ${topicOrProduct.name} (${topicOrProduct.categories || ""}). Return only the hashtags.`
      : `Write a catchy high-converting ${cfg.targetLanguage || "bilingual Bangla + English"} social media marketing caption for store "${cfg.storeName}".\nProduct: ${topicOrProduct.name}\nPrice: ${topicOrProduct.price || ""} ${cfg.currency || "BDT"}\nDetails: ${topicOrProduct.short_description || ""}\nDelivery: ${cfg.deliveryPolicy}\nInclude clear Inbox/Messenger order CTA and 6 relevant hashtags.`;

    if (key.startsWith("sk-or-")) {
      const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "google/gemini-2.5-flash-lite",
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await r.json();
      const text = data.choices?.[0]?.message?.content?.trim();
      if (text) return { caption: text, hashtags: text, provider: "OpenRouter" };
    } else {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        }
      );
      const data = await r.json();
      const text = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (text) return { caption: text, hashtags: text, provider: "Gemini" };
    }
    return { caption: fallbackCaption, hashtags: fallbackTags, provider: "fallback" };
  }

  async function testAiKey(cfg) {
    if (!cfg.aiKey) throw new Error("Enter Gemini or OpenRouter API Key first.");
    const res = await generateAiContent(cfg, { name: "Smart Product", price: "990", short_description: "Connection test" }, "hashtags");
    if (res.provider === "fallback") throw new Error("API key rejected or quota exceeded.");
    addLog("AI Brain", `Verified ${res.provider} API key`, "success");
    return res;
  }

  function wrapLines(ctx, text, maxWidth, maxLines = 2) {
    const words = String(text || "").split(/\s+/).filter(Boolean);
    const lines = [];
    let cur = "";
    for (const w of words) {
      const test = cur ? `${cur} ${w}` : w;
      if (ctx.measureText(test).width > maxWidth && cur) {
        lines.push(cur);
        cur = w;
        if (lines.length >= maxLines) break;
      } else {
        cur = test;
      }
    }
    if (cur && lines.length < maxLines) lines.push(cur);
    return lines;
  }

  function loadCorsImage(url) {
    return new Promise((resolve) => {
      if (!url || typeof Image === "undefined") return resolve(null);
      const img = new Image();
      img.crossOrigin = "anonymous";
      const timer = setTimeout(() => resolve(null), 9000);
      img.onload = () => { clearTimeout(timer); resolve(img); };
      img.onerror = () => { clearTimeout(timer); resolve(null); };
      img.src = url;
    });
  }

  async function renderProductPoster(product, cfg, hookText = "") {
    if (typeof document === "undefined") return { dataUrl: "", blob: null, usedProductImage: false };
    const W = 1080;
    const H = 1080;
    const cvs = document.createElement("canvas");
    cvs.width = W;
    cvs.height = H;
    const ctx = cvs.getContext("2d");
    if (!ctx) return { dataUrl: "", blob: null, usedProductImage: false };

    const grad = ctx.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, cfg.brandPrimary || "#0866FF");
    grad.addColorStop(1, "#0B1F4D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // Store badge
    ctx.fillStyle = cfg.brandAccent || "#0082FB";
    ctx.beginPath();
    ctx.roundRect(60, 46, 440, 60, 24);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 26px sans-serif";
    ctx.fillText(String(cfg.storeName || "META STORE").toUpperCase().slice(0, 26), 86, 85);

    // Product showcase box
    ctx.fillStyle = "#F8FAFC";
    ctx.beginPath();
    ctx.roundRect(80, 138, 920, 580, 28);
    ctx.fill();

    let usedProductImage = false;
    const img = await loadCorsImage(product.image_url);
    if (img && img.width > 0 && img.height > 0) {
      const scale = Math.min(820 / img.width, 500 / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      try {
        ctx.drawImage(img, 540 - dw / 2, 428 - dh / 2, dw, dh);
        usedProductImage = true;
      } catch {
        usedProductImage = false;
      }
    }
    if (!usedProductImage) {
      ctx.fillStyle = "#64748B";
      ctx.font = "700 32px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(String(product.name || "FEATURED PRODUCT").slice(0, 32), 540, 435);
      ctx.textAlign = "left";
    }

    const reg = String(product.regular_price || "").trim();
    const price = String(product.price || "").trim();
    const cur = product.currency || cfg.currency || "BDT";
    if (reg && price && reg !== price) {
      ctx.fillStyle = "#E11D48";
      ctx.beginPath();
      ctx.roundRect(745, 162, 230, 58, 16);
      ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.font = "700 24px sans-serif";
      ctx.fillText("SPECIAL OFFER", 772, 199);
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 46px sans-serif";
    let ty = 780;
    for (const line of wrapLines(ctx, product.name || "Featured Product", 940, 2)) {
      ctx.fillText(line, 64, ty);
      ty += 56;
    }

    ctx.fillStyle = "#CBD5E1";
    ctx.font = "500 27px sans-serif";
    ctx.fillText(String(hookText || "Cash on Delivery Available").slice(0, 58), 64, ty + 8);

    ctx.fillStyle = "#FACC15";
    ctx.font = "800 52px sans-serif";
    ctx.fillText(price ? `${price} ${cur}` : "Check Inbox", 64, 998);

    ctx.fillStyle = cfg.brandAccent || "#0082FB";
    ctx.beginPath();
    ctx.roundRect(625, 942, 390, 76, 22);
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 30px sans-serif";
    ctx.fillText("ORDER VIA INBOX >", 666, 991);

    let dataUrl = "";
    let blob = null;
    try {
      dataUrl = cvs.toDataURL("image/png");
      blob = await new Promise((res) => cvs.toBlob(res, "image/png"));
    } catch {}
    return { dataUrl, blob, usedProductImage };
  }

  async function uploadToImgbb(blob, apiKey) {
    if (!blob || !apiKey) return null;
    const b64 = await new Promise((resolve) => {
      const r = new FileReader();
      r.onload = () => resolve(String(r.result || "").split(",")[1] || "");
      r.onerror = () => resolve("");
      r.readAsDataURL(blob);
    });
    if (!b64) return null;
    const fd = new FormData();
    fd.append("image", b64);
    const resp = await fetch(`https://api.imgbb.com/1/upload?key=${encodeURIComponent(apiKey.trim())}`, { method: "POST", body: fd });
    if (!resp.ok) return null;
    const j = await resp.json();
    return j?.data?.url || null;
  }

  async function publishToMetaPlatforms(cfg, { caption, productImageUrl = "", posterBlob = null, usedProductImage = false, platforms = null, productId = 0 }) {
    const published = [];
    const errors = [];
    const allowFb = platforms ? platforms.includes("facebook") : cfg.automations?.autoPosting !== false;
    const allowIg = platforms ? platforms.includes("instagram") : cfg.automations?.autoPosting !== false;
    const allowTh = platforms ? platforms.includes("threads") : cfg.automations?.autoPosting !== false;

    let publicHttpsUrl = /^https:\/\//i.test(productImageUrl) ? productImageUrl : "";
    if (posterBlob && cfg.imgbbKey && (usedProductImage || !publicHttpsUrl)) {
      const hosted = await uploadToImgbb(posterBlob, cfg.imgbbKey).catch(() => null);
      if (hosted) publicHttpsUrl = hosted;
    }

    if (allowFb && cfg.metaPageId && cfg.metaPageToken) {
      try {
        let resp;
        if (usedProductImage && posterBlob) {
          const fd = new FormData();
          fd.append("source", posterBlob, "campaign-poster.png");
          fd.append("caption", caption);
          fd.append("access_token", cfg.metaPageToken);
          resp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaPageId)}/photos`, { method: "POST", body: fd });
        } else if (publicHttpsUrl) {
          const params = new URLSearchParams({ url: publicHttpsUrl, caption, access_token: cfg.metaPageToken });
          resp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaPageId)}/photos`, { method: "POST", body: params });
        } else if (posterBlob) {
          const fd = new FormData();
          fd.append("source", posterBlob, "campaign-poster.png");
          fd.append("caption", caption);
          fd.append("access_token", cfg.metaPageToken);
          resp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaPageId)}/photos`, { method: "POST", body: fd });
        } else {
          const params = new URLSearchParams({ message: caption, access_token: cfg.metaPageToken });
          resp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaPageId)}/feed`, { method: "POST", body: params });
        }
        const data = await resp.json();
        if (!resp.ok || data.error) throw new Error(data.error?.message || `Facebook HTTP ${resp.status}`);
        const postId = data.post_id || data.id;
        published.push({ platform: "facebook_page", id: postId, url: `https://www.facebook.com/${postId}`, product_id: productId, created_at: new Date().toISOString() });
        addLog("Facebook", `Published campaign post ${postId}`, "success");
      } catch (e) {
        errors.push(`Facebook: ${e.message}`);
        addLog("Facebook", `Publish failed: ${e.message}`, "error");
      }
    }

    if (allowIg && cfg.metaIgId && cfg.metaPageToken && publicHttpsUrl) {
      try {
        const cResp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaIgId)}/media`, {
          method: "POST",
          body: new URLSearchParams({ image_url: publicHttpsUrl, caption: caption.slice(0, 2100), access_token: cfg.metaPageToken }),
        });
        const cData = await cResp.json();
        if (!cResp.ok || !cData.id) throw new Error(cData.error?.message || "IG media container failed");
        await new Promise((r) => setTimeout(r, 4000));
        const pResp = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaIgId)}/media_publish`, {
          method: "POST",
          body: new URLSearchParams({ creation_id: cData.id, access_token: cfg.metaPageToken }),
        });
        const pData = await pResp.json();
        if (!pResp.ok || !pData.id) throw new Error(pData.error?.message || "IG publish failed");
        published.push({ platform: "instagram", id: pData.id, url: "https://www.instagram.com/", product_id: productId, created_at: new Date().toISOString() });
        addLog("Instagram", `Published media ${pData.id}`, "success");
      } catch (e) {
        errors.push(`Instagram: ${e.message}`);
      }
    }

    if (allowTh && cfg.metaThreadsId && cfg.metaThreadsToken) {
      try {
        const thParams = {
          media_type: publicHttpsUrl ? "IMAGE" : "TEXT",
          text: caption.slice(0, 490),
          access_token: cfg.metaThreadsToken,
        };
        if (publicHttpsUrl) thParams.image_url = publicHttpsUrl;
        const cResp = await fetch(`https://graph.threads.net/v1.0/${encodeURIComponent(cfg.metaThreadsId)}/threads`, {
          method: "POST",
          body: new URLSearchParams(thParams),
        });
        const cData = await cResp.json();
        if (!cResp.ok || !cData.id) throw new Error(cData.error?.message || "Threads container failed");
        await new Promise((r) => setTimeout(r, 3000));
        const pResp = await fetch(`https://graph.threads.net/v1.0/${encodeURIComponent(cfg.metaThreadsId)}/threads_publish`, {
          method: "POST",
          body: new URLSearchParams({ creation_id: cData.id, access_token: cfg.metaThreadsToken }),
        });
        const pData = await pResp.json();
        if (!pResp.ok || !pData.id) throw new Error(pData.error?.message || "Threads publish failed");
        published.push({ platform: "threads", id: pData.id, url: "https://www.threads.net/", product_id: productId, created_at: new Date().toISOString() });
        addLog("Threads", `Published thread ${pData.id}`, "success");
      } catch (e) {
        errors.push(`Threads: ${e.message}`);
      }
    }

    if (published.length > 0) {
      const existing = loadDirectPosts();
      saveDirectPosts([...existing, ...published]);
    }
    return { published, errors, publicHttpsUrl };
  }

  async function runDirectEngagement(cfg, dryRun = false) {
    const summary = { posts_checked: 0, total_reactions: 0, total_comments: 0, replies_sent: 0 };
    if (!cfg.metaPageId || !cfg.metaPageToken) return summary;

    const replied = new Set(loadJsonStore(REPLIED_KEY, []));
    const resp = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(cfg.metaPageId)}/published_posts?fields=id,message,reactions.summary(true),comments{id,message,from}&limit=8&access_token=${encodeURIComponent(cfg.metaPageToken)}`
    );
    if (!resp.ok) return summary;
    const data = await resp.json();
    const posts = Array.isArray(data.data) ? data.data : [];

    for (const p of posts) {
      summary.posts_checked += 1;
      summary.total_reactions += Number(p.reactions?.summary?.total_count || 0);
      const comments = p.comments?.data || [];
      for (const c of comments) {
        summary.total_comments += 1;
        if (!c.id || replied.has(c.id)) continue;
        if (c.from && String(c.from.id) === String(cfg.metaPageId)) continue;
        if (!dryRun && cfg.automations?.autoReply !== false) {
          let replyText = "Thank you for reaching out. Please message our Inbox to confirm price, delivery, and order.";
          if (cfg.aiKey) {
            try {
              const ai = await generateAiContent(cfg, {
                name: c.message || "Customer comment",
                short_description: `Write a short polite 1-sentence ${cfg.targetLanguage || "bilingual Bangla + English"} reply inviting customer to Messenger Inbox. Comment was: ${c.message}`,
              }, "caption");
              if (ai?.caption) replyText = ai.caption.slice(0, 260);
            } catch {}
          }
          const rPost = await fetch(`https://graph.facebook.com/v21.0/${encodeURIComponent(c.id)}/comments`, {
            method: "POST",
            body: new URLSearchParams({ message: replyText, access_token: cfg.metaPageToken }),
          });
          if (rPost.ok) {
            summary.replies_sent += 1;
            replied.add(c.id);
          }
        }
      }
    }
    saveJsonStore(REPLIED_KEY, Array.from(replied).slice(-500));
    addLog("Engagement", `Checked ${summary.posts_checked} posts (${summary.total_reactions} reactions, ${summary.replies_sent} AI replies)`, "success");
    return summary;
  }

  async function runDirectMarketingPipeline(cfg, opts = {}) {
    const mode = opts.mode || "daily";
    const dryRun = Boolean(opts.dryRun);
    const productId = opts.productId && String(opts.productId) !== "0" ? String(opts.productId) : "";
    const onProgress = typeof opts.onProgress === "function" ? opts.onProgress : () => {};

    if (mode === "engagement") {
      onProgress("Checking live Facebook Page reactions & comments...");
      const engagement = await runDirectEngagement(cfg, dryRun);
      const prev = loadDirectReport() || {};
      const updated = { ...prev, engagement, generated_at: new Date().toISOString() };
      saveDirectReport(updated);
      return { mode, dryRun, report: updated, published: [], errors: [] };
    }

    onProgress("1/5 CatalogAgent: Loading WooCommerce products...");
    let catalog = Array.isArray(opts.products) && opts.products.length > 0 ? opts.products : await fetchWooCommerceProducts(cfg).catch(() => []);
    if (catalog.length === 0) {
      catalog = [{ id: 101, name: `${cfg.storeName || "Store"} Featured Offer`, price: "990", currency: cfg.currency || "BDT", short_description: cfg.deliveryPolicy || "Fast Cash on Delivery" }];
    }

    let hero = productId ? catalog.find((p) => String(p.id) === productId) : null;
    if (!hero) {
      const promoted = new Set(loadJsonStore(PROMOTED_KEY, []).map(String));
      hero = catalog.find((p) => !promoted.has(String(p.id))) || catalog[0];
    }

    onProgress(`2/5 CreativeAgent: Generating AI copy for ${hero.name}...`);
    const aiRes = await generateAiContent(cfg, hero, "caption");
    const hook = `${hero.name} — ${hero.price ? `${hero.price} ${hero.currency || cfg.currency}` : "Special Offer"}`;
    const poster = await renderProductPoster(hero, cfg, hook);

    let published = [];
    let errors = [];
    let publicUrl = poster.usedProductImage && poster.dataUrl ? poster.dataUrl : (hero.image_url || poster.dataUrl || "");

    if (dryRun) {
      onProgress("3/5 Dry-Run preview ready (no live Meta post created)...");
      published = [
        { platform: "facebook_page", id: `dry_fb_${hero.id}`, status: "dry_run" },
        ...(cfg.metaIgId ? [{ platform: "instagram", id: `dry_ig_${hero.id}`, status: "dry_run" }] : []),
        ...(cfg.metaThreadsId ? [{ platform: "threads", id: `dry_th_${hero.id}`, status: "dry_run" }] : []),
      ];
    } else {
      if (!cfg.metaPageId || !cfg.metaPageToken) {
        throw new Error("Connect your Facebook Page in Step 2 / Accounts before publishing a live campaign.");
      }
      onProgress("3/5 MetaPublisherAgent: Publishing campaign to connected channels...");
      const pubRes = await publishToMetaPlatforms(cfg, {
        caption: aiRes.caption,
        productImageUrl: hero.image_url || "",
        posterBlob: poster.blob,
        usedProductImage: poster.usedProductImage,
        productId: hero.id,
      });
      published = pubRes.published;
      errors = pubRes.errors;
      if (pubRes.publicHttpsUrl) publicUrl = pubRes.publicHttpsUrl;
      if (published.length > 0) {
        const promoted = new Set(loadJsonStore(PROMOTED_KEY, []).map(String));
        promoted.add(String(hero.id));
        saveJsonStore(PROMOTED_KEY, Array.from(promoted).slice(-100));
      }
    }

    onProgress("4/5 EngagementAgent: Syncing live comments & reactions...");
    const engagement = await runDirectEngagement(cfg, dryRun).catch(() => ({ posts_checked: 0, total_reactions: 0, total_comments: 0, replies_sent: 0 }));

    onProgress("5/5 ReporterAgent: Saving campaign report...");
    const allPosts = loadDirectPosts();
    const report = {
      generated_at: new Date().toISOString(),
      store_name: cfg.storeName || "My E-Commerce Brand",
      currency: cfg.currency || "BDT",
      hero_product: hero,
      market_blueprint: {
        demand_score: 92,
        target_buyers: ["Active online shoppers", "Mobile buyers", "Social commerce buyers"],
        top_marketplaces: ["Facebook Shop", "Instagram", "WooCommerce Store"],
        winning_hook: hook,
      },
      creative: {
        public_image_url: publicUrl,
        group_share_pack: aiRes.caption,
      },
      published_posts: allPosts.length > 0 ? allPosts : published,
      engagement,
      agent_timeline: [
        { step: "1. CatalogAgent", summary: `Selected Hero Product #${hero.id}: ${hero.name}` },
        { step: "2. CreativeAgent", summary: `Generated ${aiRes.provider} marketing copy & 1080x1080 poster` },
        { step: "3. MetaPublisherAgent", summary: dryRun ? "Prepared Dry-Run preview without posting live" : `Published to ${published.length} Meta channel(s)` },
        { step: "4. EngagementAgent", summary: `Checked ${engagement.posts_checked} posts (${engagement.total_reactions} reactions, ${engagement.replies_sent} replies)` },
        { step: "5. Mode", summary: "Executed directly in-app (zero GitHub admin rights required)" },
      ],
    };
    saveDirectReport(report);
    addLog("Campaign", `${dryRun ? "Dry-Run" : "Live"} campaign finished for ${hero.name} (${published.length} published)`, errors.length ? "warning" : "success");
    return { mode, dryRun, report, published, errors };
  }

  async function publishCustomStudioPost(cfg, draft) {
    if (!cfg.metaPageId || !cfg.metaPageToken) {
      throw new Error("Connect your Facebook Page in Accounts before publishing.");
    }
    const text = [draft.caption || "", draft.hashtags || ""].filter(Boolean).join("\n\n").trim();
    if (!text) throw new Error("Write or generate a caption first.");
    const media = String(draft.mediaUrl || "");
    let posterBlob = null;
    let usedProductImage = false;
    if (media.startsWith("data:image/")) {
      const resp = await fetch(media);
      posterBlob = await resp.blob();
      usedProductImage = true;
    }
    const pub = await publishToMetaPlatforms(cfg, {
      caption: text,
      productImageUrl: /^https:\/\//i.test(media) ? media : "",
      posterBlob,
      usedProductImage,
      platforms: draft.platforms || ["facebook"],
      productId: draft.productId || 0,
    });
    if (pub.published.length === 0) {
      throw new Error(pub.errors[0] || "Could not publish post to selected Meta channels.");
    }
    return pub;
  }

  global.MetaControlHub = {
    DEFAULT_META_APP_ID,
    detectDefaultRepo,
    loadConfig,
    saveConfig,
    addLog,
    getLogs,
    getDrafts,
    saveDraft,
    deleteDraft,
    loadDirectReport,
    saveDirectReport,
    loadDirectPosts,
    githubGetUserAndFork,
    testGitHubConnection,
    resolveWritableRepo,
    githubSyncAll,
    githubTriggerWorkflow,
    githubGetRuns,
    getOAuthRedirectUri,
    isNativePlatform,
    isStepComplete,
    startMetaOAuth,
    consumeOAuthResponse,
    discoverMetaPages,
    subscribePageToMessenger,
    discoverThreadsAccount,
    exportWooCommercePluginZip,
    testStoreConnection,
    fetchWooCommerceProducts,
    generateAiContent,
    testAiKey,
    runDirectMarketingPipeline,
    runDirectEngagement,
    publishCustomStudioPost,
  };
})(window);
