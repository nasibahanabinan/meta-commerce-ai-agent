/**
 * Clean Meta Business Suite Light-Theme UI Views (Zero Emojis, Crisp Outline & Brand SVGs).
 */
(function (global) {
  const NAV_SVGS = {
    home: '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5"/><path d="M5 10v10h14V10"/></svg>',
    accounts: '<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.5"/><path d="M3 19c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5"/><path d="M17 11c2 0 3.8 1.5 4 4"/><circle cx="17" cy="7" r="2.2"/></svg>',
    agent: '<svg viewBox="0 0 24 24"><rect x="4" y="7" width="16" height="12" rx="4"/><path d="M12 3v4"/><circle cx="9" cy="13" r="1"/><circle cx="15" cy="13" r="1"/><path d="M9.5 16h5"/></svg>',
    content: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 15l3.5-3.5L14 15l3-3 2 2"/><circle cx="8.5" cy="8.5" r="1.2"/></svg>',
    orders: '<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    setup: '<svg viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.6 5.6a1.5 1.5 0 0 0 2.1 2.1l5.6-5.6a4 4 0 0 0 5.4-5.4l-2.3 2.3-2.1-2.1 2.3-2.3z"/></svg>',
    settings: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.65 1.65 0 0 0-1.8-.3 1.65 1.65 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.2a1.65 1.65 0 0 0-1-1.5 1.65 1.65 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.65 1.65 0 0 0 .3-1.8 1.65 1.65 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.2a1.65 1.65 0 0 0 1.5-1 1.65 1.65 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.65 1.65 0 0 0 1.8.3h.1a1.65 1.65 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.2a1.65 1.65 0 0 0 1 1.5 1.65 1.65 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.65 1.65 0 0 0-.3 1.8v.1a1.65 1.65 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.2a1.65 1.65 0 0 0-1.5 1z"/></svg>',
    logs: '<svg viewBox="0 0 24 24"><path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/></svg>',
    more: '<svg viewBox="0 0 24 24"><rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/></svg>',
    refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
  };

  const BRAND_SVGS = {
    facebook: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#0866FF"><path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07c0 6.02 4.39 11.01 10.13 11.93v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.54-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.89v2.26h3.32l-.53 3.49h-2.79v8.44C19.61 23.08 24 18.09 24 12.07z"/></svg>',
    instagram: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#E1306C" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="#E1306C" stroke="none"/></svg>',
    messenger: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#0866FF"><path d="M12 0C5.37 0 0 4.98 0 11.12c0 3.5 1.74 6.62 4.47 8.66V24l4.08-2.24c1.09.3 2.24.47 3.45.47 6.63 0 12-4.98 12-11.11C24 4.98 18.63 0 12 0zm1.19 14.96-3.05-3.26-5.96 3.26 6.55-6.95 3.12 3.26 5.89-3.26-6.55 6.95z"/></svg>',
    threads: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1C1E21"><path d="M12.19 2C6.8 2 3 5.79 3 11.98 3 18.2 6.82 22 12.19 22c3.28 0 5.79-1.08 7.45-3.04l-1.56-1.35c-1.26 1.48-3.28 2.33-5.82 2.33-4.18 0-7.14-3.01-7.14-7.96 0-4.94 2.95-7.92 7.1-7.92 4.34 0 6.83 2.57 6.83 6.71 0 2.32-.93 3.74-2.29 3.74-.86 0-1.39-.58-1.39-1.56v-4.8h-2.06v1.04c-.58-.72-1.45-1.15-2.55-1.15-2.18 0-3.79 1.66-3.79 3.96s1.58 3.96 3.75 3.96c1.21 0 2.16-.51 2.77-1.38.4 1.07 1.37 1.76 2.66 1.76 2.45 0 4.21-2.14 4.21-5.64C21.14 5.5 17.64 2 12.19 2zm-1.1 12.66c-1.16 0-1.97-.86-1.97-2.08s.81-2.08 1.97-2.08 1.97.86 1.97 2.08-.81 2.08-1.97 2.08z"/></svg>',
  };

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function injectNavIcons() {
    document.querySelectorAll("[data-ico]").forEach((el) => {
      const k = el.getAttribute("data-ico");
      if (NAV_SVGS[k]) el.innerHTML = NAV_SVGS[k];
    });
  }

  function pwInput(id, label, value, placeholder = "") {
    return `
      <div class="input-group">
        <label for="${id}">${label}</label>
        <div class="input-row">
          <input id="${id}" type="password" value="${esc(value)}" placeholder="${esc(placeholder)}" />
          <button type="button" class="btn btn-outline btn-sm pw-toggle" data-target="${id}">Show</button>
        </div>
      </div>`;
  }

  function renderHome(state) {
    const { cfg, reportData, products, workflowRuns, logs } = state;
    const connectedSocials = [
      Boolean(cfg.metaPageId && cfg.metaPageToken),
      Boolean(cfg.metaIgId),
      Boolean(cfg.metaMessengerSubscribed),
      Boolean(cfg.metaThreadsId && cfg.metaThreadsToken),
    ].filter(Boolean).length;

    const reactions = Number(reportData.engagement?.total_reactions || 0);
    const comments = Number(reportData.engagement?.total_comments || 0);
    const replies = Number(reportData.engagement?.replies_sent || 0);
    const ordersList = reportData.all_orders || reportData.orders_to_confirm || [];
    const dmLeads = reportData.recent_dm_leads || [];
    const estReach = (reportData.published_posts || []).length * 420 + reactions * 14;
    const demandScore = Number(reportData.market_blueprint?.demand_score || 85);

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title" style="font-size:18px;">${esc(cfg.storeName || reportData.store_name || "Store Overview")}</div>
            <div class="card-sub">${cfg.wpUrl ? esc(cfg.wpUrl) : "Connect your WooCommerce store in Setup"} &middot; ${esc(cfg.ghRepo)}</div>
          </div>
          <span class="status-pill ${connectedSocials > 0 && cfg.wpUrl ? "connected" : "pending"}">
            <span class="status-dot"></span>
            ${connectedSocials > 0 && cfg.wpUrl ? "System Online" : "Setup Pending"}
          </span>
        </div>
        <div class="actions">
          <button class="btn btn-primary btn-sm" data-go="content">Create Campaign</button>
          <button class="btn btn-ai btn-sm" data-action="run-live">Launch AI Agent</button>
          <button class="btn btn-outline btn-sm" data-go="accounts">Connect Accounts</button>
          <button class="btn btn-outline btn-sm" data-go="more" data-sub="setup">Setup Wizard</button>
        </div>
      </div>

      <div class="kpi-grid six">
        <div class="kpi-card">
          <div class="kpi-top">Social Accounts</div>
          <div class="kpi-val">${connectedSocials}/4</div>
          <div class="kpi-meta">Connected channels</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">Active Campaigns</div>
          <div class="kpi-val">${(reportData.published_posts || []).length}</div>
          <div class="kpi-meta">${products.length} synced products</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">Estimated Reach</div>
          <div class="kpi-val">${estReach.toLocaleString()}</div>
          <div class="kpi-meta">Cross-platform reach</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">Total Engagement</div>
          <div class="kpi-val">${reactions + comments}</div>
          <div class="kpi-meta">${reactions} reactions, ${comments} comments</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">Messages Sent</div>
          <div class="kpi-val">${replies + dmLeads.length}</div>
          <div class="kpi-meta">Comment &amp; DM replies</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-top">Generated Leads</div>
          <div class="kpi-val">${ordersList.length + dmLeads.length}</div>
          <div class="kpi-meta">${(reportData.orders_to_confirm || []).length} pending call</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-head">
            <div><div class="card-title">Performance &amp; Market Demand</div><div class="card-sub">Hero Product: ${esc(reportData.hero_product?.name || "-")}</div></div>
            <span class="status-pill blue">Score ${demandScore}/100</span>
          </div>
          <div class="progress-row">
            <div class="progress-head"><span>Market Demand Potential</span><span>${demandScore}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${Math.min(100, demandScore)}%;"></div></div>
          </div>
          <div class="progress-row">
            <div class="progress-head"><span>Channel Readiness (${connectedSocials}/4)</span><span>${connectedSocials * 25}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${connectedSocials * 25}%;background:#31A24C;"></div></div>
          </div>
          <div class="progress-row">
            <div class="progress-head"><span>AI Reply Coverage</span><span>${comments ? Math.min(100, Math.round((replies / comments) * 100)) : 100}%</span></div>
            <div class="progress-track"><div class="progress-fill" style="width:${comments ? Math.min(100, Math.round((replies / comments) * 100)) : 100}%;"></div></div>
          </div>
        </div>

        <div class="card">
          <div class="card-head">
            <div><div class="card-title">Active Automation Workflows</div><div class="card-sub">Scheduled &amp; event-driven jobs</div></div>
            <button class="btn btn-outline btn-sm" data-go="agent">Configure</button>
          </div>
          <div class="clean-row">
            <div><b>Daily Full Marketing Cycle</b><div class="card-sub">Automated daily launch at 09:00 BST</div></div>
            <span class="status-pill ${cfg.automations.campaignScheduler ? "connected" : "disconnected"}">${cfg.automations.campaignScheduler ? "Active" : "Paused"}</span>
          </div>
          <div class="clean-row">
            <div><b>2-Hour Comment &amp; Order Sync</b><div class="card-sub">Replies &amp; DM lead sync</div></div>
            <span class="status-pill ${cfg.automations.autoReply ? "connected" : "disconnected"}">${cfg.automations.autoReply ? "Active" : "Paused"}</span>
          </div>
          <div class="clean-row">
            <div><b>New WooCommerce Product Trigger</b><div class="card-sub">Dispatches campaign on publish</div></div>
            <span class="status-pill ${cfg.ghToken && cfg.wpUrl ? "connected" : "pending"}">${cfg.ghToken && cfg.wpUrl ? "Ready" : "Needs Setup"}</span>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-head">
          <div><div class="card-title">Recent Activities</div><div class="card-sub">Latest agent pipeline &amp; workflow events</div></div>
        </div>
        ${(reportData.agent_timeline || []).map((t) => `
          <div class="timeline-item"><b>${esc(t.step)}</b><span>${esc(t.summary)}</span></div>`).join("")}
        ${workflowRuns.slice(0, 2).map((r) => `
          <div class="timeline-item" style="border-color:#31A24C;"><b>GitHub Action: ${esc(r.name)} (${esc(r.conclusion || r.status)})</b><span>${esc(new Date(r.created_at).toLocaleString())}</span></div>`).join("")}
        ${logs.slice(0, 2).map((l) => `
          <div class="timeline-item"><b>${esc(l.category)}</b><span>${esc(l.message)} &middot; ${esc(new Date(l.at).toLocaleTimeString())}</span></div>`).join("")}
      </div>
    `;
  }

  function renderAccounts(state) {
    const { cfg, discoveredPages, hubStatusMsg } = state;
    const redirectUri = global.MetaControlHub.getOAuthRedirectUri(cfg);
    const fbConnected = Boolean(cfg.metaPageId && cfg.metaPageToken);
    const igConnected = Boolean(cfg.metaIgId);
    const msgConnected = Boolean(cfg.metaMessengerSubscribed);
    const msgReady = fbConnected && !msgConnected;
    const thConnected = Boolean(cfg.metaThreadsId && cfg.metaThreadsToken);

    const statusBadge = (ok, pending = false) =>
      ok ? '<span class="status-pill connected"><span class="status-dot"></span>Connected</span>'
        : pending ? '<span class="status-pill pending"><span class="status-dot"></span>Pending</span>'
          : '<span class="status-pill disconnected"><span class="status-dot"></span>Disconnected</span>';

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Meta Social Accounts</div>
            <div class="card-sub">Manage Facebook Page, Instagram Business, Messenger DM &amp; Threads connections.</div>
          </div>
          <button id="btnMetaOAuthAcc" class="btn btn-primary">Connect via Facebook</button>
        </div>
        <label class="check-row">
          <input id="chkIgEngageAcc" type="checkbox" />
          <span>Include optional <code>instagram_manage_comments</code> / <code>messages</code> scopes</span>
        </label>
        <div class="info-box">
          <b>OAuth Redirect URI:</b> <code>${esc(redirectUri)}</code>
          <button id="btnCopyOAuthAcc" class="btn btn-outline btn-sm" style="margin-left:8px;">Copy URI</button>
        </div>
        ${hubStatusMsg ? `<div class="info-box" style="margin-top:10px;border-color:#B6D4FE;background:var(--primary-soft);">${hubStatusMsg}</div>` : ""}
      </div>

      <div class="grid-2">
        <div class="sub-card">
          <div class="platform-head">
            <div class="platform-id">
              <div class="plat-icon">${BRAND_SVGS.facebook}</div>
              <div><b>Facebook Page</b><div class="card-sub">${esc(cfg.metaPageName || "Not connected")}</div></div>
            </div>
            ${statusBadge(fbConnected, Boolean(cfg.metaUserToken))}
          </div>
          <div class="card-sub">Page ID: <code>${esc(cfg.metaPageId || "N/A")}</code></div>
          <div class="actions">
            <button class="btn btn-primary btn-sm acc-oauth-trigger">${fbConnected ? "Reconnect" : "Connect"}</button>
            ${fbConnected ? `<button class="btn btn-danger-outline btn-sm" data-disconnect="facebook">Disconnect</button>` : ""}
          </div>
        </div>

        <div class="sub-card">
          <div class="platform-head">
            <div class="platform-id">
              <div class="plat-icon">${BRAND_SVGS.instagram}</div>
              <div><b>Instagram Business</b><div class="card-sub">${cfg.metaIgUsername ? `@${esc(cfg.metaIgUsername)}` : (igConnected ? "Linked Account" : "Link via Facebook Page")}</div></div>
            </div>
            ${statusBadge(igConnected, fbConnected)}
          </div>
          <div class="card-sub">Account ID: <code>${esc(cfg.metaIgId || "N/A")}</code></div>
          <div class="actions">
            <button class="btn btn-primary btn-sm acc-refresh-pages">${igConnected ? "Reconnect" : "Connect / Sync"}</button>
            ${igConnected ? `<button class="btn btn-danger-outline btn-sm" data-disconnect="instagram">Disconnect</button>` : ""}
          </div>
        </div>

        <div class="sub-card">
          <div class="platform-head">
            <div class="platform-id">
              <div class="plat-icon">${BRAND_SVGS.messenger}</div>
              <div><b>Messenger DM Closer</b><div class="card-sub">${fbConnected ? esc(cfg.metaPageName || "Page Selected") : "Select a Page first"}</div></div>
            </div>
            ${statusBadge(msgConnected, msgReady)}
          </div>
          <div class="card-sub">Webhook: <code>${esc((cfg.wpUrl || "https://yourstore.com").replace(/\/$/, ""))}/wp-json/meta-ai/v1/meta-webhook</code></div>
          <div class="actions">
            <button id="btnAccSubMessenger" class="btn btn-primary btn-sm">${msgConnected ? "Reconnect Webhook" : "Subscribe Webhook"}</button>
            ${msgConnected ? `<button class="btn btn-danger-outline btn-sm" data-disconnect="messenger">Disconnect</button>` : ""}
          </div>
        </div>

        <div class="sub-card">
          <div class="platform-head">
            <div class="platform-id">
              <div class="plat-icon">${BRAND_SVGS.threads}</div>
              <div><b>Threads</b><div class="card-sub">${cfg.metaThreadsUsername ? `@${esc(cfg.metaThreadsUsername)}` : (thConnected ? "Connected" : "Optional channel")}</div></div>
            </div>
            ${statusBadge(thConnected, false)}
          </div>
          <div class="card-sub">User ID: <code>${esc(cfg.metaThreadsId || "N/A")}</code></div>
          <div class="actions">
            <button class="btn btn-primary btn-sm" data-go="more" data-sub="setup">${thConnected ? "Reconnect" : "Configure Token"}</button>
            ${thConnected ? `<button class="btn btn-danger-outline btn-sm" data-disconnect="threads">Disconnect</button>` : ""}
          </div>
        </div>
      </div>

      ${discoveredPages.length > 0 ? `
        <div class="card">
          <div class="card-head"><div><div class="card-title">Select Facebook Page &amp; Instagram</div><div class="card-sub">Discovered assets from your Meta session</div></div></div>
          <div class="grid-2">
            ${discoveredPages.map((p, idx) => `
              <div class="sub-card ${cfg.metaPageId === p.id ? "active-card" : ""}">
                <div class="platform-head"><b>${esc(p.name)}</b><span class="status-pill blue">ID: ${esc(p.id)}</span></div>
                <div class="card-sub">Instagram: ${p.ig_id ? `@${esc(p.ig_username || "linked")} (${esc(p.ig_id)})` : "Not linked"}</div>
                <button class="btn btn-success btn-sm pick-page-btn" data-idx="${idx}">${cfg.metaPageId === p.id ? "Active Page" : "Select This Page"}</button>
              </div>`).join("")}
          </div>
        </div>` : ""}
    `;
  }

  function renderAgent(state) {
    const { cfg, reportData, workflowRuns, logs, hubStatusMsg } = state;
    const auto = cfg.automations;
    const aiProvider = !cfg.aiKey ? "Not Configured" : cfg.aiKey.startsWith("sk-or-") ? "OpenRouter Ready" : "Gemini Ready";
    const cloudReady = Boolean(cfg.ghToken && cfg.ghRepo && cfg.ghRepo !== "nasibahanabinan/meta-commerce-ai-agent");

    const row = (key, title, desc, checked, extra = "") => `
      <div class="sub-card">
        <div class="platform-head">
          <div>
            <b>${title}</b>
            <div class="card-sub">${desc}</div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span class="status-pill ${checked ? "connected" : "disconnected"}">${checked ? "ON" : "OFF"}</span>
            <label class="switch">
              <input type="checkbox" class="auto-toggle" data-key="${key}" ${checked ? "checked" : ""} />
              <span class="slider"></span>
            </label>
          </div>
        </div>
        ${extra}
      </div>`;

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">AI Marketing Agent</div>
            <div class="card-sub">Direct In-App Engine Active &middot; Hero Product: <b>${esc(reportData.hero_product?.name || "-")}</b></div>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;">
            <span class="status-pill connected">In-App Ready</span>
            <span class="status-pill ${cfg.aiKey ? "blue" : "pending"}">${aiProvider}</span>
          </div>
        </div>
        <div class="actions">
          <button class="btn btn-outline btn-sm" data-action="run-dry">Test Run (Dry)</button>
          <button class="btn btn-primary btn-sm" data-action="run-live">Run Campaign Live</button>
          <button class="btn btn-ai btn-sm" data-action="run-eng">Sync DM &amp; Comments</button>
          ${cloudReady ? `<button class="btn btn-outline btn-sm" data-action="run-cloud">Run Cloud (GitHub)</button>` : ""}
        </div>
        ${hubStatusMsg ? `<div class="info-box" style="margin-top:12px;border-color:#B6D4FE;background:var(--primary-soft);">${hubStatusMsg}</div>` : ""}
      </div>

      <div class="grid-2">
        ${row("autoPosting", "Auto Posting (FB, IG, Threads)", "Generates 1080x1080 branded posters and publishes daily.", auto.autoPosting, `
          <div class="input-row" style="margin-top:2px;">
            <span class="card-sub">Daily limit:</span>
            <select id="selDailyLimit" style="width:96px;padding:5px 8px;border-radius:7px;border:1px solid var(--border-strong);">
              <option value="1" ${Number(auto.dailyPostsLimit) === 1 ? "selected" : ""}>1 / day</option>
              <option value="2" ${Number(auto.dailyPostsLimit) === 2 ? "selected" : ""}>2 / day</option>
              <option value="3" ${Number(auto.dailyPostsLimit) === 3 ? "selected" : ""}>3 / day</option>
            </select>
          </div>`)}
        ${row("autoReply", "Auto Comment Reply", "Natural AI replies to buyer inquiries & comment moderation.", auto.autoReply, `
          <div class="card-sub">Language: <b>${esc(cfg.targetLanguage)}</b> &middot; <a href="#" data-go="more" data-sub="settings" style="color:var(--primary);text-decoration:none;font-weight:600;">Edit</a></div>`)}
        ${row("commentToDm", "Comment-to-DM Automation", "Guides interested commenters directly into Messenger/IG DM.", auto.commentToDm)}
        ${row("leadGeneration", "AI Lead Generation", "Researches competitor pricing & buyer intent before posting.", auto.leadGeneration)}
        ${row("campaignScheduler", "Daily Campaign Scheduler", "Scheduled daily run (09:00 BST) & 2-hour engagement loop.", auto.campaignScheduler)}
        ${row("newProductAutoMarketing", "New WooCommerce Product Trigger", "Starts a campaign automatically when a new product is published.", auto.newProductAutoMarketing)}
      </div>

      <div class="card">
        <div class="card-head">
          <div><div class="card-title">Automation Activity Logs</div><div class="card-sub">Direct in-app runs &amp; optional GitHub cloud status</div></div>
          ${cfg.ghToken ? `<button class="btn btn-outline btn-sm" data-action="refresh-runs">Refresh Cloud Runs</button>` : ""}
        </div>
        ${logs.slice(0, 8).map((l) => `
          <div class="timeline-item"><b>${esc(l.category)}</b><span>${esc(l.message)} &middot; ${esc(new Date(l.at).toLocaleTimeString())}</span></div>`).join("")}
        ${workflowRuns.slice(0, 4).map((r) => `
          <div class="timeline-item" style="border-color:#31A24C;">
            <b>Cloud Action: ${esc(r.name)} &mdash; ${esc(r.conclusion || r.status)}</b>
            <span>${esc(new Date(r.created_at).toLocaleString())}</span>
          </div>`).join("")}
        ${logs.length === 0 && workflowRuns.length === 0 ? `<div class="info-box">Click <b>Run Campaign Live</b> or <b>Test Run (Dry)</b> above to launch your first marketing cycle.</div>` : ""}
      </div>
    `;
  }

  function renderContent(state) {
    const { cfg, reportData, products, contentSubTab, studioDraft, drafts } = state;
    const bp = reportData.market_blueprint || {};

    let body = "";
    if (contentSubTab === "create") {
      const selPlats = studioDraft.platforms || ["facebook", "instagram"];
      body = `
        <div class="grid-2">
          <div class="card">
            <div class="card-head"><div><div class="card-title">Create Post</div><div class="card-sub">Select a WooCommerce product or compose custom copy</div></div></div>
            <div class="input-group">
              <label>WooCommerce Product</label>
              <select id="selStudioProduct">
                <option value="">-- Custom Post / Select Product --</option>
                ${products.map((p) => `<option value="${esc(p.id)}" ${String(studioDraft.productId) === String(p.id) ? "selected" : ""}>#${esc(p.id)} &middot; ${esc(p.name)} (${esc(p.price)} ${esc(p.currency || cfg.currency)})</option>`).join("")}
              </select>
            </div>
            <div class="input-group"><label>Post Title</label><input id="inPostTitle" value="${esc(studioDraft.title)}" placeholder="Product or campaign title" /></div>
            <div class="input-group">
              <label>Caption</label>
              <textarea id="inPostCaption" rows="5" placeholder="Write caption or generate with AI...">${esc(studioDraft.caption)}</textarea>
            </div>
            <div class="actions" style="margin-bottom:12px;">
              <button id="btnGenCaption" class="btn btn-ai btn-sm">Generate AI Caption</button>
              <button id="btnGenHashtags" class="btn btn-outline btn-sm">Generate Hashtags</button>
            </div>
            <div class="input-group"><label>Hashtags</label><input id="inPostTags" value="${esc(studioDraft.hashtags)}" placeholder="#Ecommerce #Deals" /></div>
            <div class="input-group"><label>Media URL or File Upload</label><input id="inPostMediaUrl" value="${esc(studioDraft.mediaUrl)}" placeholder="https://..." /></div>
            <div class="input-group"><input id="inPostFile" type="file" accept="image/*,video/*" /></div>
            <div class="input-group">
              <label>Platforms</label>
              <div class="actions">
                ${["facebook", "instagram", "threads"].map((pl) => `
                  <label class="status-pill ${selPlats.includes(pl) ? "blue" : "pending"}" style="cursor:pointer;">
                    <input type="checkbox" class="studio-plat" value="${pl}" ${selPlats.includes(pl) ? "checked" : ""} /> ${pl.charAt(0).toUpperCase() + pl.slice(1)}
                  </label>`).join("")}
              </div>
            </div>
            <div class="input-group"><label>Schedule Date &amp; Time</label><input id="inScheduleAt" type="datetime-local" value="${esc(studioDraft.scheduleAt || "")}" /></div>
            <div class="actions">
              <button id="btnPublishNow" class="btn btn-success btn-sm">Publish Now</button>
              <button id="btnSaveDraft" class="btn btn-outline btn-sm">Save Draft</button>
              <button id="btnSchedulePost" class="btn btn-primary btn-sm">Schedule Post</button>
              ${studioDraft.productId ? `<button id="btnMarketThisProd" class="btn btn-ai btn-sm">Market via AI Agent</button>` : ""}
            </div>
          </div>

          <div class="card">
            <div class="card-head"><div><div class="card-title">Content Preview</div><div class="card-sub">${selPlats.map((x) => x.charAt(0).toUpperCase() + x.slice(1)).join(" &middot; ") || "No platform selected"}</div></div></div>
            <div class="post-preview">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
                <img src="assets/logo-icon-white.png" style="width:36px;height:36px;border-radius:50%;border:1px solid var(--border);" alt="Brand" />
                <div><b>${esc(cfg.storeName)}</b><div class="card-sub">${studioDraft.scheduleAt ? `Scheduled: ${esc(studioDraft.scheduleAt)}` : "Sponsored preview"}</div></div>
              </div>
              <div style="white-space:pre-wrap;font-size:13.5px;color:var(--text-main);">${esc(studioDraft.caption || "Your post caption preview will appear here.")}</div>
              ${studioDraft.hashtags ? `<div style="margin-top:8px;font-size:12.5px;color:var(--primary);font-weight:600;">${esc(studioDraft.hashtags)}</div>` : ""}
              ${studioDraft.mediaUrl ? (studioDraft.isVideo ? `<video controls src="${esc(studioDraft.mediaUrl)}" style="width:100%;border-radius:8px;margin-top:12px;"></video>` : `<img class="poster-img" src="${esc(studioDraft.mediaUrl)}" alt="Preview" />`) : `<div class="info-box" style="margin-top:12px;text-align:center;">No media selected (AI Agent automatically generates a branded 1080x1080 poster from WooCommerce product images)</div>`}
            </div>
          </div>
        </div>`;
    } else if (contentSubTab === "catalog") {
      body = `
        <div class="card">
          <div class="card-head">
            <div><div class="card-title">WooCommerce Store Products (${products.length})</div><div class="card-sub">Live products synced from your WordPress store</div></div>
            <button id="btnSyncProducts" class="btn btn-primary btn-sm">Sync Products</button>
          </div>
          ${products.length === 0 ? `<div class="info-box">No products loaded yet. Configure your WordPress plugin under <b>Setup &amp; APIs</b>.</div>` : `
          <div class="grid-2">
            ${products.map((p) => `
              <div class="sub-card">
                <div style="display:flex;gap:12px;align-items:flex-start;">
                  <img class="product-thumb" src="${esc(p.image_url || "assets/logo-icon-white.png")}" alt="Product" />
                  <div style="min-width:0;flex:1;">
                    <div class="platform-head"><b>${esc(p.name)}</b><span class="status-pill ${p.stock_status === "instock" ? "connected" : "pending"}">${esc(p.stock_status || "instock")}</span></div>
                    <div class="card-sub">ID #${esc(p.id)} &middot; <b>${esc(p.price)} ${esc(p.currency || cfg.currency)}</b></div>
                    <div class="card-sub" style="margin-top:4px;">${esc((p.short_description || "").slice(0, 110))}</div>
                  </div>
                </div>
                <div class="actions">
                  <button class="btn btn-outline btn-sm load-prod-studio" data-pid="${esc(p.id)}">Open in Studio</button>
                  <button class="btn btn-primary btn-sm market-prod-btn" data-pid="${esc(p.id)}">Market This Product</button>
                </div>
              </div>`).join("")}
          </div>`}
        </div>`;
    } else if (contentSubTab === "drafts") {
      body = `
        <div class="card">
          <div class="card-head"><div><div class="card-title">Drafts &amp; Scheduled Posts (${drafts.length})</div><div class="card-sub">Saved and scheduled posts created in Studio</div></div></div>
          ${drafts.length === 0 ? `<div class="info-box">No drafts saved yet. Create one under <b>Create &amp; Preview</b>.</div>` : drafts.map((d) => `
            <div class="sub-card" style="margin-bottom:10px;">
              <div class="platform-head"><b>${esc(d.title || "Untitled Post")}</b><span class="status-pill ${d.scheduleAt ? "blue" : "pending"}">${d.scheduleAt ? `Scheduled: ${esc(d.scheduleAt)}` : "Draft"}</span></div>
              <div class="card-sub">${esc((d.caption || "").slice(0, 160))}</div>
              <div class="actions">
                <button class="btn btn-outline btn-sm edit-draft-btn" data-did="${esc(d.id)}">Load into Studio</button>
                <button class="btn btn-danger-outline btn-sm del-draft-btn" data-did="${esc(d.id)}">Delete</button>
              </div>
            </div>`).join("")}
        </div>`;
    } else {
      body = `
        <div class="grid-2">
          <div class="card">
            <div class="card-head"><div><div class="card-title">Published Posts &amp; Share Pack</div><div class="card-sub">Market Score: ${esc(bp.demand_score || 85)}/100</div></div></div>
            ${reportData.creative?.public_image_url ? `<img class="poster-img" src="${esc(reportData.creative.public_image_url)}" alt="Poster" />` : ""}
            <div class="info-box" style="margin-bottom:10px;">${esc(reportData.creative?.group_share_pack || "No group share text available yet.")}</div>
            <button id="copyGroupBtn" class="btn btn-primary btn-sm" style="margin-bottom:14px;">Copy Share Text</button>
            ${(reportData.published_posts || []).map((p) => `
              <div class="timeline-item"><b>${esc(String(p.platform).toUpperCase())}</b><span>Post ID: ${esc(p.id)}</span></div>`).join("")}
          </div>
          <div class="card">
            <div class="card-head"><div><div class="card-title">Content Calendar</div><div class="card-sub">Weekly automated campaign schedule</div></div></div>
            ${["Monday - Hero Product Launch (FB & IG)", "Tuesday - Engagement & DM Closer Sync", "Wednesday - Market Blueprint Creative", "Thursday - Featured Discount Promotion", "Friday - Weekend COD Push", "Saturday - Community Group Share Pack", "Sunday - Weekly Performance Audit"].map((day) => `
              <div class="clean-row"><span style="font-size:13px;font-weight:600;">${day}</span></div>`).join("")}
          </div>
        </div>`;
    }

    return `
      <div class="seg-tabs">
        <button class="seg-btn ${contentSubTab === "create" ? "active" : ""}" data-csub="create">Create &amp; Preview</button>
        <button class="seg-btn ${contentSubTab === "catalog" ? "active" : ""}" data-csub="catalog">Store Products (${products.length})</button>
        <button class="seg-btn ${contentSubTab === "drafts" ? "active" : ""}" data-csub="drafts">Drafts (${drafts.length})</button>
        <button class="seg-btn ${contentSubTab === "published" ? "active" : ""}" data-csub="published">Published &amp; Calendar</button>
      </div>
      ${body}`;
  }

  function renderMore(state) {
    const { cfg, reportData, moreSubTab, orderFilter, discoveredPages, workflowRuns, hubStatusMsg, logs } = state;

    let inner = "";
    if (moreSubTab === "orders") {
      const all = reportData.all_orders || reportData.orders_to_confirm || [];
      const filtered = orderFilter === "pending"
        ? all.filter((o) => ["on-hold", "pending"].includes(o.status))
        : orderFilter === "confirmed"
          ? all.filter((o) => ["processing", "completed"].includes(o.status))
          : all;
      inner = `
        <div class="card">
          <div class="card-head">
            <div><div class="card-title">Orders (${filtered.length})</div><div class="card-sub">WooCommerce &amp; Messenger DM orders</div></div>
            <div class="actions">
              <button class="btn btn-sm ${orderFilter === "all" ? "btn-primary" : "btn-outline"}" data-ofilt="all">All (${all.length})</button>
              <button class="btn btn-sm ${orderFilter === "pending" ? "btn-primary" : "btn-outline"}" data-ofilt="pending">Pending</button>
              <button class="btn btn-sm ${orderFilter === "confirmed" ? "btn-primary" : "btn-outline"}" data-ofilt="confirmed">Confirmed</button>
            </div>
          </div>
          ${filtered.length === 0 ? `<div class="info-box">No orders found in this view.</div>` : filtered.map((o) => `
            <div class="sub-card" style="margin-bottom:10px;">
              <div class="platform-head">
                <div><b>Order #${esc(o.id)} &mdash; ${esc(o.customer_name)}</b><div class="card-sub">Source: ${esc(o.source || "website")} &middot; ${esc(o.created_at ? new Date(o.created_at).toLocaleString() : "Recent")}</div></div>
                <span class="status-pill ${["processing", "completed"].includes(o.status) ? "connected" : "pending"}">${esc(o.status)}</span>
              </div>
              <div class="card-sub">Phone: ${esc(o.phone || "N/A")} &middot; Address: ${esc(o.address || "N/A")}</div>
              <div style="font-size:13.5px;font-weight:600;">Items: ${esc(o.items)} &mdash; ${esc(o.total)} ${esc(o.currency || cfg.currency)}</div>
              <div class="actions">
                <a class="btn btn-outline btn-sm" href="tel:${esc(o.phone)}">Call Customer</a>
                ${cfg.metaPageId ? `<a class="btn btn-outline btn-sm" target="_blank" href="https://business.facebook.com/latest/inbox/messenger?asset_id=${esc(cfg.metaPageId)}">Messenger DM</a>` : ""}
                ${["on-hold", "pending"].includes(o.status) ? `<button class="btn btn-success btn-sm confirm-order-btn" data-oid="${Number(o.id)}">Confirm Order</button>` : ""}
              </div>
            </div>`).join("")}
        </div>`;
    } else if (moreSubTab === "setup") {
      const cleanWp = (cfg.wpUrl || "https://yourstore.com").replace(/\/$/, "");
      const webhookUrl = `${cleanWp}/wp-json/meta-ai/v1/meta-webhook`;
      const redirectUri = global.MetaControlHub.getOAuthRedirectUri(cfg);
      const tokenUrl = "https://github.com/settings/tokens/new?scopes=repo,workflow&description=Meta+Marketing+Automation+Suite";

      inner = `
        <div class="card">
          <div class="card-head">
            <div><div class="card-title">Setup &amp; Integrations</div><div class="card-sub">Configure GitHub, WooCommerce, Meta OAuth, AI keys &amp; deployment.</div></div>
            <button id="btnOpenWizard" class="btn btn-ai btn-sm">Launch Guided Wizard</button>
          </div>
          ${hubStatusMsg ? `<div id="hubStatus" class="info-box" style="margin-bottom:12px;border-color:#B6D4FE;background:var(--primary-soft);">${hubStatusMsg}</div>` : `<div id="hubStatus" class="info-box" style="margin-bottom:12px;">Expand any step below to configure, verify, and save.</div>`}

          <details class="wizard-step" open>
            <summary><span>Step 1: WooCommerce API &amp; Store Configuration</span><span class="status-pill ${cfg.wpUrl ? "connected" : "pending"}">${cfg.wpUrl ? "Configured" : "Required"}</span></summary>
            <div class="input-group"><label>WordPress / WooCommerce Store URL</label><input id="inWpUrl" value="${esc(cfg.wpUrl)}" placeholder="https://yourstore.com" /></div>
            <div class="grid-2">
              <div class="input-group"><label>Store Name</label><input id="inStoreName" value="${esc(cfg.storeName)}" /></div>
              <div class="input-group"><label>Currency</label><input id="inCurrency" value="${esc(cfg.currency)}" /></div>
            </div>
            <div class="input-group"><label>Delivery Charges &amp; Policy</label><input id="inDelivery" value="${esc(cfg.deliveryPolicy)}" /></div>
            ${pwInput("inWpApiKey", "Plugin App API Key (X-Meta-AI-Key)", cfg.wpApiKey, "ma_...")}
            <div class="actions">
              <button id="btnVerifyStore" class="btn btn-primary btn-sm">Test WooCommerce</button>
              <button class="btn btn-success btn-sm save-setup-btn">Save Configuration</button>
            </div>
          </details>

          <details class="wizard-step">
            <summary><span>Step 2: Meta OAuth &mdash; Facebook, Instagram, Messenger &amp; Threads</span><span class="status-pill ${cfg.metaPageId ? "connected" : "pending"}">${cfg.metaPageId ? "Connected" : "Required"}</span></summary>
            <div class="actions" style="margin-bottom:10px;">
              <button id="btnMetaOAuth" class="btn btn-primary btn-sm">Connect Facebook + IG + Messenger</button>
              <button id="btnDiscoverPages" class="btn btn-outline btn-sm">Refresh Pages &amp; IG</button>
            </div>
            <label class="check-row"><input id="chkIgEngage" type="checkbox" /> <span>Include optional IG comments / messages scopes</span></label>
            <div class="info-box" style="margin-bottom:12px;">
              <b>OAuth Redirect URI:</b> <code>${esc(redirectUri)}</code>
              <button id="btnCopyOAuthUrl" class="btn btn-outline btn-sm" style="margin-left:8px;">Copy URI</button>
            </div>
            ${discoveredPages.map((p, idx) => `
              <div class="sub-card" style="margin-bottom:8px;">
                <div class="platform-head"><b>${esc(p.name)} (ID: ${esc(p.id)})</b><button class="btn btn-success btn-sm pick-page-btn" data-idx="${idx}">Select</button></div>
              </div>`).join("")}
            <div class="grid-2">
              <div class="input-group"><label>Meta App ID</label><input id="inMetaAppId" value="${esc(cfg.metaAppId)}" /></div>
              ${pwInput("inMetaAppSecret", "Meta App Secret (HMAC)", cfg.metaAppSecret, "Optional")}
            </div>
            ${pwInput("inMetaUserToken", "OAuth / User Access Token", cfg.metaUserToken, "Auto-filled by OAuth")}
            <div class="grid-2">
              <div class="input-group"><label>Selected Page ID</label><input id="inPageId" value="${esc(cfg.metaPageId)}" /></div>
              <div class="input-group"><label>IG Business Account ID</label><input id="inIgId" value="${esc(cfg.metaIgId)}" /></div>
            </div>
            ${pwInput("inPageToken", "Page Access Token", cfg.metaPageToken)}
            <div class="grid-2">
              ${pwInput("inThreadsToken", "Threads Access Token", cfg.metaThreadsToken, "Optional")}
              <div class="input-group"><label>Threads User ID</label><input id="inThreadsId" value="${esc(cfg.metaThreadsId)}" placeholder="Optional" /></div>
            </div>
            <div class="info-box" style="margin-bottom:12px;"><b>Messenger Webhook:</b> <code>${esc(webhookUrl)}</code><br/><b>Verify Token:</b> <code>${esc(cfg.verifyToken)}</code></div>
            <div class="actions">
              <button id="btnSubMessenger" class="btn btn-primary btn-sm">Subscribe Messenger</button>
              <button id="btnDiscoverThreads" class="btn btn-outline btn-sm">Fetch Threads ID</button>
              <button class="btn btn-success btn-sm save-setup-btn">Save</button>
            </div>
          </details>

          <details class="wizard-step">
            <summary><span>Step 3: OpenRouter / Gemini API &amp; Alerts</span><span class="status-pill ${cfg.aiKey ? "connected" : "pending"}">${cfg.aiKey ? "Key Saved" : "Required"}</span></summary>
            ${pwInput("inAiKey", "OpenRouter (sk-or-...) or Gemini (AIza...) API Key", cfg.aiKey, "sk-or-v1-... or AIza...")}
            <div class="grid-2">
              ${pwInput("inImgbbKey", "ImgBB API Key (IG Poster Hosting)", cfg.imgbbKey, "Optional")}
              ${pwInput("inTgToken", "Telegram Bot Token (Order Alerts)", cfg.tgBotToken, "Optional")}
            </div>
            <div class="input-group"><label>Telegram Chat ID</label><input id="inTgChat" value="${esc(cfg.tgChatId)}" placeholder="Optional" /></div>
            <div class="actions">
              <button id="btnTestAiKey" class="btn btn-ai btn-sm">Test AI Key</button>
              <button class="btn btn-success btn-sm save-setup-btn">Save Configuration</button>
            </div>
          </details>

          <details class="wizard-step">
            <summary><span>Step 4: WordPress Deployment &amp; Plugin ZIP</span><span class="status-pill blue">Optional</span></summary>
            <div class="card-sub" style="margin-bottom:12px;">Download your pre-configured WordPress plugin ZIP and verify your WooCommerce connection.</div>
            <div class="actions">
              <button id="btnExportZip" class="btn btn-success btn-sm">Download Plugin (.zip)</button>
              <button id="btnVerifyStore2" class="btn btn-outline btn-sm">Verify WordPress</button>
            </div>
          </details>

          <details class="wizard-step">
            <summary><span>Step 5: 24/7 Cloud Automation (GitHub Auto-Fork)</span><span class="status-pill ${cfg.ghToken ? "connected" : "blue"}">${cfg.ghToken ? "Configured" : "Optional"}</span></summary>
            <div class="info-box" style="margin-bottom:12px;">Optional: Direct in-app AI campaigns work without GitHub. Connect &amp; Auto-Fork your own GitHub repo only if you want daily automated cloud runs while your device is offline.</div>
            ${pwInput("inGhToken", "GitHub Personal Access Token (repo + workflow)", cfg.ghToken, "ghp_...")}
            <div class="input-group"><label>GitHub Repository (auto-forked owner/repo)</label><input id="inGhRepo" value="${esc(cfg.ghRepo)}" /></div>
            <div class="actions">
              <button id="btnGhConnect" class="btn btn-primary btn-sm">Connect &amp; Auto-Fork</button>
              <button id="btnSyncGitHub" class="btn btn-outline btn-sm">Push Secrets to My Fork</button>
              <button id="btnTestGh" class="btn btn-outline btn-sm">Test Connection</button>
              <button class="btn btn-success btn-sm save-setup-btn">Save</button>
              <a class="btn btn-outline btn-sm" target="_blank" href="${tokenUrl}">Create PAT</a>
            </div>
          </details>

          <details class="wizard-step">
            <summary><span>Step 6: Marketing Pipeline Execution</span><span class="status-pill blue">Ready</span></summary>
            <div class="actions" style="margin-bottom:10px;">
              <button id="btnRunDry" class="btn btn-outline btn-sm">Test Run (Dry)</button>
              <button id="btnRunLive" class="btn btn-primary btn-sm">Run Campaign Live</button>
              <button id="btnRunEng" class="btn btn-ai btn-sm">Sync DM &amp; Comments</button>
              ${cfg.ghToken ? `<button id="btnRunCloudLive" class="btn btn-outline btn-sm">Trigger Cloud (GitHub)</button>` : ""}
              <button id="btnRefreshRuns" class="btn btn-outline btn-sm">Refresh Cloud Runs</button>
            </div>
            ${workflowRuns.slice(0, 4).map((r) => `<div class="timeline-item"><b>${esc(r.name)} &mdash; ${esc(r.conclusion || r.status)}</b><span>${esc(new Date(r.created_at).toLocaleString())}</span></div>`).join("")}
          </details>
        </div>`;
    } else if (moreSubTab === "settings") {
      inner = `
        <div class="card">
          <div class="card-head"><div><div class="card-title">Workspace Settings</div><div class="card-sub">Language, brand colors &amp; local activity cache</div></div></div>
          <div class="input-group">
            <label>AI Copy &amp; Sales Reply Language</label>
            <select id="inTargetLang">
              <option value="bilingual" ${cfg.targetLanguage === "bilingual" ? "selected" : ""}>Bilingual (Bangla + English)</option>
              <option value="bangla" ${cfg.targetLanguage === "bangla" ? "selected" : ""}>Bangla</option>
              <option value="english" ${cfg.targetLanguage === "english" ? "selected" : ""}>English</option>
            </select>
          </div>
          <div class="grid-2">
            <div class="input-group"><label>Brand Primary Color</label><input id="inBrandPrimary" type="color" value="${esc(cfg.brandPrimary || "#0866FF")}" style="height:40px;padding:3px;" /></div>
            <div class="input-group"><label>Brand Accent Color</label><input id="inBrandAccent" type="color" value="${esc(cfg.brandAccent || "#0082FB")}" style="height:40px;padding:3px;" /></div>
          </div>
          <div class="actions">
            <button id="btnSaveSettings" class="btn btn-primary btn-sm">Save Preferences</button>
            <button id="btnResetCache" class="btn btn-danger-outline btn-sm">Clear Activity Logs</button>
          </div>
        </div>`;
    } else {
      inner = `
        <div class="card">
          <div class="card-head"><div><div class="card-title">System &amp; DM Activity Logs</div><div class="card-sub">Recent client actions, Messenger leads &amp; CI events</div></div></div>
          ${logs.length === 0 ? `<div class="info-box">No activity logs recorded yet.</div>` : logs.map((l) => `
            <div class="timeline-item"><b>${esc(l.category)}</b><span>${esc(l.message)} &middot; ${esc(new Date(l.at).toLocaleString())}</span></div>`).join("")}
        </div>`;
    }

    return `
      <div class="seg-tabs">
        <button class="seg-btn ${moreSubTab === "orders" ? "active" : ""}" data-msub="orders">Orders</button>
        <button class="seg-btn ${moreSubTab === "setup" ? "active" : ""}" data-msub="setup">Setup &amp; APIs</button>
        <button class="seg-btn ${moreSubTab === "settings" ? "active" : ""}" data-msub="settings">Settings</button>
        <button class="seg-btn ${moreSubTab === "logs" ? "active" : ""}" data-msub="logs">Logs</button>
      </div>
      ${inner}`;
  }

  function renderOnboarding(state) {
    const { cfg, discoveredPages = [], hubStatusMsg = "" } = state;
    const step = Math.max(1, Math.min(6, Number(cfg.onboardingStep || 1)));
    const redirectUri = global.MetaControlHub.getOAuthRedirectUri(cfg);
    const cleanWp = (cfg.wpUrl || "https://yourstore.com").replace(/\/$/, "");
    const webhookUrl = `${cleanWp}/wp-json/meta-ai/v1/meta-webhook`;
    const tokenUrl = "https://github.com/settings/tokens/new?scopes=repo,workflow&description=Meta+Marketing+Automation+Suite";
    const isReq = step <= 3;
    const stepTitles = [
      "WooCommerce Store",
      "Meta Social OAuth",
      "AI Brain (Gemini / OpenRouter)",
      "WordPress Plugin ZIP",
      "24/7 Cloud Scheduler (GitHub)",
      "Automation Preferences",
    ];

    const chips = [1, 2, 3, 4, 5, 6].map((n) => {
      const done = n < step || (n <= 3 && global.MetaControlHub.isStepComplete(cfg, n));
      const cls = n === step ? "active" : done ? "done" : "locked";
      return `<button type="button" class="step-chip ${cls}" data-wiz-jump="${n}">Step ${n}</button>`;
    }).join("");

    let body = "";
    if (step === 1) {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Enter your WordPress / WooCommerce store details so the AI agent can sync your live catalog and orders.</div>
        <div class="input-group"><label>WordPress / WooCommerce Store URL (Required)</label><input id="inWpUrl" value="${esc(cfg.wpUrl)}" placeholder="https://yourstore.com" /></div>
        <div class="grid-2">
          <div class="input-group"><label>Store Name</label><input id="inStoreName" value="${esc(cfg.storeName)}" /></div>
          <div class="input-group"><label>Currency</label><input id="inCurrency" value="${esc(cfg.currency)}" /></div>
        </div>
        <div class="input-group"><label>Delivery Charges &amp; Policy</label><input id="inDelivery" value="${esc(cfg.deliveryPolicy)}" /></div>
        ${pwInput("inWpApiKey", "Plugin App API Key (Required)", cfg.wpApiKey, "ma_...")}
        <div class="actions">
          <button id="btnVerifyStore" class="btn btn-outline btn-sm">Test WooCommerce</button>
          <button id="btnExportZip" class="btn btn-outline btn-sm">Download Plugin (.zip)</button>
        </div>`;
    } else if (step === 2) {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Connect your Facebook Page (Required) to unlock posting, Instagram Business sync, and Messenger DM closing.</div>
        <div class="actions" style="margin-bottom:10px;">
          <button id="btnMetaOAuth" class="btn btn-primary btn-sm">Connect Facebook + IG + Messenger</button>
          <button id="btnDiscoverPages" class="btn btn-outline btn-sm">Fetch Pages &amp; IG</button>
        </div>
        <label class="check-row"><input id="chkIgEngage" type="checkbox" /> <span>Include optional IG comments / messages scopes</span></label>
        <div class="info-box" style="margin-bottom:12px;">
          <b>OAuth Redirect URI:</b> <code>${esc(redirectUri)}</code>
          <button id="btnCopyOAuthUrl" class="btn btn-outline btn-sm" style="margin-left:8px;">Copy URI</button>
        </div>
        ${discoveredPages.map((p, idx) => `
          <div class="sub-card ${cfg.metaPageId === p.id ? "active-card" : ""}" style="margin-bottom:8px;">
            <div class="platform-head"><b>${esc(p.name)} (ID: ${esc(p.id)})</b><button class="btn btn-success btn-sm pick-page-btn" data-idx="${idx}">${cfg.metaPageId === p.id ? "Active" : "Select Page"}</button></div>
            <div class="card-sub">Instagram: ${p.ig_id ? `@${esc(p.ig_username || "linked")}` : "Not linked"}</div>
          </div>`).join("")}
        ${pwInput("inMetaUserToken", "OAuth / User Access Token", cfg.metaUserToken, "Auto-filled after Facebook login")}
        <div class="grid-2">
          <div class="input-group"><label>Selected Facebook Page ID (Required)</label><input id="inPageId" value="${esc(cfg.metaPageId)}" placeholder="Page ID" /></div>
          <div class="input-group"><label>IG Business Account ID (Optional)</label><input id="inIgId" value="${esc(cfg.metaIgId)}" placeholder="Auto-filled if linked" /></div>
        </div>
        ${pwInput("inPageToken", "Page Access Token (Required)", cfg.metaPageToken)}
        <div class="grid-2">
          ${pwInput("inThreadsToken", "Threads Access Token (Optional)", cfg.metaThreadsToken, "Optional")}
          <div class="input-group"><label>Threads User ID (Optional)</label><input id="inThreadsId" value="${esc(cfg.metaThreadsId)}" placeholder="Optional" /></div>
        </div>
        <div class="info-box" style="margin-bottom:10px;"><b>Messenger Webhook:</b> <code>${esc(webhookUrl)}</code><br/><b>Verify Token:</b> <code>${esc(cfg.verifyToken)}</code></div>
        <div class="actions">
          <button id="btnSubMessenger" class="btn btn-outline btn-sm">Subscribe Messenger</button>
          <button id="btnDiscoverThreads" class="btn btn-outline btn-sm">Fetch Threads ID</button>
        </div>`;
    } else if (step === 3) {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Add a Gemini (<code>AIza...</code>) or OpenRouter (<code>sk-or-...</code>) API key for AI copywriting, replies, and sales closing.</div>
        ${pwInput("inAiKey", "OpenRouter or Gemini API Key (Required)", cfg.aiKey, "sk-or-v1-... or AIza...")}
        <div class="grid-2">
          ${pwInput("inImgbbKey", "ImgBB API Key (Optional - IG Hosting)", cfg.imgbbKey, "Optional")}
          ${pwInput("inTgToken", "Telegram Bot Token (Optional Alerts)", cfg.tgBotToken, "Optional")}
        </div>
        <div class="input-group"><label>Telegram Chat ID (Optional)</label><input id="inTgChat" value="${esc(cfg.tgChatId)}" placeholder="Optional" /></div>
        <div class="actions">
          <button id="btnTestAiKey" class="btn btn-ai btn-sm">Test AI Key</button>
        </div>`;
    } else if (step === 4) {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Download and activate the pre-configured WordPress plugin ZIP on your WooCommerce site, or skip if it is already installed.</div>
        <div class="actions">
          <button id="btnExportZip" class="btn btn-success btn-sm">Download Plugin (.zip)</button>
          <button id="btnVerifyStore" class="btn btn-outline btn-sm">Verify WordPress</button>
        </div>`;
    } else if (step === 5) {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Optional: Direct in-app AI campaigns work immediately without GitHub. Only connect &amp; auto-fork your own GitHub repo if you want 24/7 background cloud schedules.</div>
        ${pwInput("inGhToken", "GitHub Personal Access Token (Optional)", cfg.ghToken, "ghp_...")}
        <div class="input-group"><label>Your Forked GitHub Repo (owner/repo)</label><input id="inGhRepo" value="${esc(cfg.ghRepo)}" /></div>
        <div class="actions">
          <button id="btnGhConnect" class="btn btn-primary btn-sm">Connect &amp; Auto-Fork</button>
          <button id="btnSyncGitHub" class="btn btn-outline btn-sm">Push Secrets to Fork</button>
          <a class="btn btn-outline btn-sm" target="_blank" href="${tokenUrl}">Create PAT</a>
        </div>`;
    } else {
      body = `
        <div class="info-box" style="margin-bottom:12px;">Review your automation preferences. You can change any setting later from the Studio.</div>
        <div class="input-group">
          <label>AI Copy &amp; Sales Reply Language</label>
          <select id="inWizLang">
            <option value="bilingual" ${cfg.targetLanguage === "bilingual" ? "selected" : ""}>Bilingual (Bangla + English)</option>
            <option value="bangla" ${cfg.targetLanguage === "bangla" ? "selected" : ""}>Bangla</option>
            <option value="english" ${cfg.targetLanguage === "english" ? "selected" : ""}>English</option>
          </select>
        </div>
        ${[
          ["autoPosting", "Auto Posting (FB, IG, Threads)"],
          ["autoReply", "Auto Comment Reply"],
          ["commentToDm", "Comment-to-DM Automation"],
          ["campaignScheduler", "Daily Campaign Scheduler"],
        ].map(([k, lbl]) => `
          <div class="clean-row">
            <b>${lbl}</b>
            <label class="switch"><input type="checkbox" class="auto-toggle" data-key="${k}" ${cfg.automations[k] ? "checked" : ""} /><span class="slider"></span></label>
          </div>`).join("")}`;
    }

    return `
      <div class="card">
        <div class="card-head">
          <div>
            <div class="card-title">Step ${step} of 6: ${stepTitles[step - 1]}</div>
            <div class="card-sub">Complete required setup steps to unlock Meta Marketing Suite.</div>
          </div>
          <span class="status-pill ${isReq ? "pending" : "blue"}">${isReq ? "Required" : "Optional"}</span>
        </div>
        <div class="stepper-grid">${chips}</div>
        ${hubStatusMsg ? `<div id="hubStatus" class="info-box" style="margin-bottom:14px;border-color:#B6D4FE;background:var(--primary-soft);">${hubStatusMsg}</div>` : ""}
        ${body}
        <div class="clean-row" style="margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
          <div>
            ${step > 1 ? `<button id="btnWizPrev" class="btn btn-outline btn-sm">Back</button>` : ""}
          </div>
          <div class="actions">
            ${!isReq ? `<button id="btnWizSkip" class="btn btn-outline btn-sm">${step === 6 ? "Skip & Finish" : "Skip Step"}</button>` : ""}
            <button id="btnWizNext" class="btn btn-primary btn-sm">${step === 6 ? "Finish & Open Studio" : "Save & Continue"}</button>
          </div>
        </div>
      </div>`;
  }

  global.MetaUIViews = {
    injectNavIcons,
    renderHome,
    renderAccounts,
    renderAgent,
    renderContent,
    renderMore,
    renderOnboarding,
  };
})(window);
