# Meta Commerce AI Agent (App-First 7-Agent E-Commerce Studio)

An open-source, **App-First Meta AI E-Commerce Marketing & Sales System** that connects any **WooCommerce** store with **Facebook Page**, **Instagram Business**, **Threads**, and **Messenger DM Auto-Sales Closer**.

Everything is managed from the **Meta Marketing Studio App** (**Web PWA** or **Android APK `MetaCommerceAgent.apk`**): run live campaigns directly inside the app with zero server/GitHub admin requirements, generate your **pre-configured WooCommerce Plugin `.zip`** right inside the app, and optionally connect **GitHub Auto-Fork** for 24/7 scheduled cloud automation and daily bio-data reports.

---

## Quick Links

- **Live Web App:** https://nasibahanabinan.github.io/meta-commerce-ai-agent/
- **Android APK Download (Releases):** https://github.com/nasibahanabinan/meta-commerce-ai-agent/releases
- **GitHub Actions (APK Build & Automated Runs):** https://github.com/nasibahanabinan/meta-commerce-ai-agent/actions
- **Daily Reports & State Folder:** https://github.com/nasibahanabinan/meta-commerce-ai-agent/tree/main/state
- **Detailed Setup Docs:** [WordPress Setup Guide](docs/WORDPRESS_SETUP.md) | [Meta OAuth & Webhook Guide](docs/META_API_SETUP.md)

---

## Complete System Architecture

| Component | Location | What It Does |
| :--- | :--- | :--- |
| **Mobile & Web Control Studio (`APK` + `PWA`)** | [`mobile-app/www/`](mobile-app/www/index.html) | **All-in-One Control Hub:** Mandatory 6-step onboarding wizard, direct in-app 7-agent campaign engine, Content Studio (`Create`, `Publish Now`, `Schedule`, `Catalog`, `Drafts`), live Meta OAuth (`metaai://oauth` APK return bridge), in-app pre-configured Plugin `.zip` generator, optional GitHub Auto-Fork & Secrets sync, and `Call Customer` / `Confirm Order` workflows |
| **Pre-Configured WordPress / WooCommerce Plugin** | [`wordpress-plugin/meta-ai-marketing-connector`](wordpress-plugin/meta-ai-marketing-connector/meta-ai-marketing-connector.php) | Bundled inside the App and exported as a personalized `.zip`; auto-applies store & API credentials on activation, syncs WooCommerce products, hosts the live **Messenger Sales Closer Webhook**, creates `wc_create_order` orders (`on-hold`), and serves CORS-enabled mobile dashboard APIs |
| **Agent 1: `CatalogAnalystAgent`** | [`agents/catalog_agent.py`](agents/catalog_agent.py) | Syncs WooCommerce catalog, scores stock/discounts/recency, and picks hero product(s) |
| **Agent 2: `MarketBlueprintAgent`** | [`agents/market_intel_agent.py`](agents/market_intel_agent.py) | Analyzes marketplaces & communities to build a target buyer and pricing Blueprint |
| **Agent 3: `CreativeStudioAgent`** | [`agents/creative_studio_agent.py`](agents/creative_studio_agent.py) | Renders **1080×1080** branded product posters + FB, IG, Threads & Group Share copies |
| **Agent 4: `MetaPublisherAgent`** | [`agents/meta_publisher_agent.py`](agents/meta_publisher_agent.py) | Publishes campaigns to **Facebook Page**, **Instagram Business**, and **Threads** |
| **Agent 5: `EngagementAgent`** | [`agents/engagement_agent.py`](agents/engagement_agent.py) | Monitors reactions/comments and posts humanized AI replies inviting buyers to Messenger/DM |
| **Agent 6: `SalesCloserAgent`** | [`agents/sales_closer_agent.py`](agents/sales_closer_agent.py) + WP Webhook | Chats naturally with buyers in DM, collects Name/Phone/Address, creates WooCommerce Orders, and syncs leads |
| **Agent 7: `DailyBioReportAgent`** | [`agents/reporter_agent.py`](agents/reporter_agent.py) | Compiles `state/daily_report.json` daily bio-data reports + optional Telegram summary |

---

## Setup & Usage Guide (English)

### 1. Open the App or Install Android APK
- **Web App:** Open [https://nasibahanabinan.github.io/meta-commerce-ai-agent/](https://nasibahanabinan.github.io/meta-commerce-ai-agent/).
- **Android App:** Download **`MetaCommerceAgent.apk`** from [**Releases**](https://github.com/nasibahanabinan/meta-commerce-ai-agent/releases) and install it on your phone. *(Note: The WooCommerce plugin `.zip` is generated dynamically inside the App with your credentials pre-loaded — do not look for a generic plugin `.zip` on the Releases page.)*

### 2. Complete the 6-Step Guided Setup Wizard
On first launch, the studio locks main navigation until required connections are saved (**Steps 1–3 Required**, **Steps 4–6 Optional / Skippable**):

1. **Step 1 — WooCommerce Store (Required):**
   - Enter your **WordPress / WooCommerce Store URL** (`https://yourstore.com`), **Store Name**, **Currency**, **Delivery Policy**, and **Plugin App API Key** (`ma_...`).
2. **Step 2 — Meta Social OAuth (Required):**
   - Tap **Connect Facebook + IG + Messenger** to sign in via Facebook OAuth. On Android APK, Chrome automatically passes the token back into the app via `metaai://oauth`.
   - Select your **Facebook Page** (auto-links connected Instagram Business account) and tap **Subscribe Messenger** for live DM webhook automation. Optionally fetch your **Threads** account ID.
3. **Step 3 — AI Brain: Gemini or OpenRouter (Required):**
   - Enter your **Gemini (`AIza...`)** or **OpenRouter (`sk-or-...`)** API key and verify it with **Test AI Key**.
   - Optionally enter an **ImgBB API Key** (for public HTTPS Instagram poster hosting) and **Telegram Bot Token / Chat ID** for order alerts.
4. **Step 4 — WordPress Plugin ZIP (Optional — Skip if already installed):**
   - Tap **Download Plugin (.zip)** right inside the app to export **`meta-ai-marketing-connector.zip`** with all your saved keys embedded.
   - Upload and activate it in **WordPress Admin → Plugins → Add New → Upload Plugin**, then tap **Verify WordPress** in the app to sync your live WooCommerce products.
5. **Step 5 — 24/7 Cloud Scheduler via GitHub Auto-Fork (Optional — Skip for Direct Mode):**
   - Normal users do **not** need a GitHub account or admin rights—direct campaigns run right inside the app.
   - If you also want automated daily 09:00 BST campaigns & 2-hour background engagement sync via GitHub Actions when your app is closed: create a GitHub Personal Access Token (`repo` + `workflow` scope), tap **Connect & Auto-Fork** (automatically creates `<your-username>/meta-commerce-ai-agent`), and tap **Push Secrets to Fork**.
6. **Step 6 — Automation Preferences (Optional):**
   - Select your AI copy/reply language (**Bilingual Bangla + English**, **Bangla**, or **English**) and toggle Auto Posting, Auto Comment Reply, Comment-to-DM, and Campaign Scheduler, then tap **Finish & Open Studio**.

### 3. Run Campaigns, Content Studio & Manage Orders
- **AI Agent Tab:**
  - **Test Run (Dry):** Generates a live AI preview without posting to Meta.
  - **Run Campaign Live:** Selects a WooCommerce product, writes AI copy, renders a `1080×1080` branded poster, publishes to Facebook Page / Instagram / Threads directly from the app, replies to comments, and saves the campaign report.
  - **Sync DM & Comments:** Checks latest Facebook Page posts and posts AI replies to new buyer inquiries.
- **Content Studio:** Pick any WooCommerce product or write custom copy, click **Generate AI Caption** / **Generate Hashtags**, upload media, and use **Publish Now**, **Save Draft**, **Schedule Post**, or **Market via AI Agent**.
- **More → Orders / Setup & APIs / Settings / Logs:** Filter pending/confirmed orders, **Call Customer** or jump to **Messenger DM**, **Confirm Order** directly into WooCommerce (`processing`), or re-open the **Guided Wizard** anytime.

### 4. How GitHub Reports (`state/daily_report.json`) Work
When running the cloud workflow (`.github/workflows/daily_marketing.yml`), the 7-Agent pipeline saves its output to `state/daily_report.json`, `state/published_posts.json`, `state/replied_comments.json`, and `state/orders.json`. Both the Web App and Android APK automatically pull your store's live WooCommerce orders plus direct/cloud campaign reports into **Overview**, **Published & Calendar**, and **Orders**.

---

## Meta Platform Policy Notes
- **Facebook Pages, Instagram Business, Threads & Messenger:** Uses official Meta Graph API v21.0 and Threads API v1.0. For public third-party store owners to sign in with 1 tap without creating their own Meta App, your central Meta App ID must complete Meta Business Verification & App Review (`Live Mode`).
- **Facebook Groups Notice:** Meta permanently deprecated the official Groups API (`publish_to_groups`) in April 2024. The **Content Studio → Published & Calendar** view generates a **Group Share Pack** so store owners can copy and share safely in one tap.

---

# বাংলা গাইড — Meta Commerce AI Agent (সম্পূর্ণ সেটআপ ও ব্যবহারবিধি)

**Meta Commerce AI Agent** হলো একটি ওপেন-সোর্স **App-First মার্কেটিং ও সেলস অটোমেশন সিস্টেম**, যা আপনার **WooCommerce** স্টোরের সাথে **Facebook Page, Instagram Business, Messenger DM এবং Threads**-কে কানেক্ট করে।

একটি **Web App** অথবা **Android APK (`MetaCommerceAgent.apk`)** থেকেই সবকিছু নিয়ন্ত্রণ করা যায়। নরমাল ইউজাররা কোনো GitHub অ্যাকাউন্ট বা অ্যাডমিন পারমিশন ছাড়াই সরাসরি অ্যাপের ভেতর থেকে লাইভ মার্কেটিং ক্যাম্পেইন চালাতে পারবেন, অ্যাপ থেকেই প্রি-কনফিগার্ড **WordPress Plugin `.zip`** ডাউনলোড করতে পারবেন এবং চাইলে ২৪/৭ অটো-শিডিউলের জন্য **GitHub Auto-Fork** ব্যবহার করতে পারবেন।

---

## গুরুত্বপূর্ণ লিংকসমূহ

- **লাইভ ওয়েব অ্যাপ:** https://nasibahanabinan.github.io/meta-commerce-ai-agent/
- **Android APK ডাউনলোড (Releases):** https://github.com/nasibahanabinan/meta-commerce-ai-agent/releases
- **GitHub Actions (APK বিল্ড ও অটোমেশন রান):** https://github.com/nasibahanabinan/meta-commerce-ai-agent/actions
- **ডেইলি রিপোর্ট ও স্টেট ফোল্ডার:** https://github.com/nasibahanabinan/meta-commerce-ai-agent/tree/main/state
- **বিস্তারিত ডকুমেন্টেশন:** [WordPress সেটআপ গাইড](docs/WORDPRESS_SETUP.md) | [Meta OAuth ও Webhook গাইড](docs/META_API_SETUP.md)

---

## সিস্টেম আর্কিটেকচার (৭টি AI এজেন্ট ও অ্যাপ)

| অংশ | অবস্থান | কাজ |
| :--- | :--- | :--- |
| **কন্ট্রোল স্টুডিও অ্যাপ (`APK` + `Web PWA`)** | [`mobile-app/www/`](mobile-app/www/index.html) | **অল-ইন-ওয়ান হাব:** ৬-ধাপের গাইডেড সেটআপ উইজার্ড, ডাইরেক্ট ইন-অ্যাপ ক্যাম্পেইন ইঞ্জিন, কনটেন্ট স্টুডিও (`Publish Now`, `Schedule`, `Drafts`), লাইভ Meta OAuth (`metaai://oauth` APK ডিপ-লিংক ব্রিজ), অ্যাপের ভেতরেই প্রি-কনফিগার্ড Plugin `.zip` জেনারেটর, অপশনাল GitHub Auto-Fork ও অর্ডার কনফার্মেশন |
| **WordPress / WooCommerce প্লাগইন** | [`wordpress-plugin/meta-ai-marketing-connector`](wordpress-plugin/meta-ai-marketing-connector/meta-ai-marketing-connector.php) | অ্যাপ থেকে জেনারেটেড `.zip` আপলোড করে অ্যাক্টিভেট করলে স্বয়ংক্রিয়ভাবে সব API কী সেট হয়ে যায়, WooCommerce প্রোডাক্ট সিঙ্ক করে, **Messenger Sales Closer Webhook** চালায় এবং DM থেকে অর্ডার তৈরি করে |
| **১. `CatalogAnalystAgent`** | [`agents/catalog_agent.py`](agents/catalog_agent.py) | WooCommerce ক্যাটালগ থেকে সেরা প্রোডাক্ট বাছাই করে |
| **২. `MarketBlueprintAgent`** | [`agents/market_intel_agent.py`](agents/market_intel_agent.py) | মার্কেটপ্লেস ও ক্রেতাদের ডিমান্ড অ্যানালাইজ করে মার্কেটিং ব্লুপ্রিন্ট তৈরি করে |
| **৩. `CreativeStudioAgent`** | [`agents/creative_studio_agent.py`](agents/creative_studio_agent.py) | প্রোডাক্টের ছবি দিয়ে **1080×1080** ব্র্যান্ডেড পোস্টার ও FB/IG/Threads ক্যাপশন তৈরি করে |
| **৪. `MetaPublisherAgent`** | [`agents/meta_publisher_agent.py`](agents/meta_publisher_agent.py) | **Facebook Page, Instagram Business ও Threads**-এ লাইভ পোস্ট পাবলিশ করে |
| **৫. `EngagementAgent`** | [`agents/engagement_agent.py`](agents/engagement_agent.py) | পোস্টের রিয়্যাকশন ও কমেন্ট চেক করে AI দিয়ে ন্যাচারাল রিপ্লাই দেয় ও ইনবক্সে ডাকে |
| **৬. `SalesCloserAgent`** | [`agents/sales_closer_agent.py`](agents/sales_closer_agent.py) + WP Webhook | Messenger DM-এ ক্রেতার সাথে চ্যাট করে নাম, ফোন ও ঠিকানা নিয়ে WooCommerce-এ অর্ডার বুক করে |
| **৭. `DailyBioReportAgent`** | [`agents/reporter_agent.py`](agents/reporter_agent.py) | প্রতিদিন `state/daily_report.json` রিপোর্ট তৈরি করে ও চাইলে Telegram অ্যালার্ট পাঠায় |

---

## সম্পূর্ণ সেটআপ ও ব্যবহারের নিয়ম (বাংলা)

### ধাপ ১: ওয়েব অ্যাপ ওপেন করুন অথবা Android APK ইনস্টল করুন
- **ওয়েব ভার্সন:** সরাসরি ভিজিট করুন [https://nasibahanabinan.github.io/meta-commerce-ai-agent/](https://nasibahanabinan.github.io/meta-commerce-ai-agent/)।
- **Android APK:** GitHub [**Releases**](https://github.com/nasibahanabinan/meta-commerce-ai-agent/releases) থেকে **`MetaCommerceAgent.apk`** ডাউনলোড করে ফোনে ইনস্টল করুন। *(বিঃদ্রঃ WordPress প্লাগইন `.zip` ফাইলটি Releases পেজে থাকবে না—ইউজারদের নিজের অ্যাপের ভেতর থেকেই ব্যক্তিগত কী-সহ প্লাগইন `.zip` তৈরি ও ডাউনলোড করতে হবে।)*

### ধাপ ২: ৬-ধাপের গাইডেড সেটআপ উইজার্ড সম্পন্ন করুন
প্রথমবার অ্যাপ ওপেন করলে ধাপে ধাপে সেটআপ উইজার্ড চালু হবে (**Step 1–3 বাধ্যতামূলক (Required)** এবং **Step 4–6 ঐচ্ছিক (Optional / Skip করা যাবে)**):

1. **Step 1 — WooCommerce Store (Required):**
   - আপনার WordPress সাইটের **Store URL** (`https://yourstore.com`), **Store Name**, **Currency**, **Delivery Policy** এবং **Plugin App API Key** (`ma_...`) দিয়ে সেভ করুন।
2. **Step 2 — Meta Social OAuth (Required):**
   - **Connect Facebook + IG + Messenger** বাটনে ক্লিক করে Facebook লগইন করুন। Android APK ব্যবহার করলে Chrome-এ লগইন শেষে `metaai://oauth` এর মাধ্যমে স্বয়ংক্রিয়ভাবে APK-তে টোকেন ফিরে আসবে।
   - আপনার **Facebook Page** সিলেক্ট করুন (সাথে থাকা Instagram Business অ্যাকাউন্ট স্বয়ংক্রিয়ভাবে যুক্ত হবে) এবং **Subscribe Messenger** চাপুন। চাইলে Threads টোকেন ও আইডি যুক্ত করতে পারবেন।
3. **Step 3 — AI Brain: Gemini / OpenRouter (Required):**
   - আপনার **Gemini (`AIza...`)** বা **OpenRouter (`sk-or-...`)** API Key বসিয়ে **Test AI Key** দিয়ে যাচাই করুন।
   - চাইলে IG পোস্টার হোস্টিংয়ের জন্য **ImgBB API Key** এবং অর্ডার অ্যালার্টের জন্য **Telegram Bot Token / Chat ID** দিতে পারেন।
4. **Step 4 — WordPress Plugin ZIP (Optional — আগে ইনস্টল করা থাকলে Skip করুন):**
   - অ্যাপের ভেতরের **Download Plugin (.zip)** বাটনে ক্লিক করলে আপনার সব সেভ করা API কী-সহ **`meta-ai-marketing-connector.zip`** তৈরি ও ডাউনলোড হবে।
   - আপনার WordPress অ্যাডমিন প্যানেলের **Plugins → Add New → Upload Plugin** থেকে ফাইলটি আপলোড করে **Activate** করুন এবং অ্যাপে ফিরে **Verify WordPress** বাটনে ক্লিক করুন।
5. **Step 5 — ২৪/৭ গিটহাব ক্লাউড অটোমেশন (Optional — ডাইরেক্ট মোডে Skip করুন):**
   - নরমাল ইউজারদের GitHub অ্যাকাউন্ট বা কোনো অ্যাডমিন পারমিশনের প্রয়োজন নেই—অ্যাপের ভেতর থেকেই সরাসরি সব ক্যাম্পেইন চালানো যায়।
   - শুধু ফোন বা ব্রাউজার বন্ধ থাকলেও প্রতিদিন সকাল ০৯:০০ (BST)-এ ও প্রতি ২ ঘণ্টা পরপর স্বয়ংক্রিয়ভাবে ক্লাউডে কাজ চালাতে চাইলে GitHub Personal Access Token (`repo` + `workflow` scope) দিয়ে **Connect & Auto-Fork** (অটোমেটিক আপনার অ্যাকাউন্টে ফর্ক হবে) এবং **Push Secrets to Fork** চাপুন।
6. **Step 6 — Automation Preferences (Optional):**
   - AI ক্যাপশন ও চ্যাট রিপ্লাইয়ের ভাষা (**Bilingual Bangla + English**, **Bangla**, বা **English**) এবং অটোমেশন টগলগুলো ঠিক করে **Finish & Open Studio** চাপুন। সেটআপ শেষ হলে পুরো স্টুডিও আনলক হয়ে যাবে (পরে যেকোনো সময় **More → Setup & APIs → Launch Guided Wizard** থেকে আবার এডিট করা যাবে)।

### ধাপ ৩: মার্কেটিং ক্যাম্পেইন ও অর্ডার ম্যানেজমেন্ট
- **AI Agent ট্যাব:**
  - **Test Run (Dry):** লাইভ পোস্ট না করেই ডেমো পোস্টার ও ক্যাপশন প্রিভিউ চেক করুন।
  - **Run Campaign Live:** কোনো GitHub অ্যাডমিন রাইট ছাড়াই সরাসরি অ্যাপের ভেতর থেকে WooCommerce প্রোডাক্ট বাছাই করে, AI ক্যাপশন ও `1080×1080` পোস্টার বানিয়ে Facebook Page, Instagram ও Threads-এ লাইভ পোস্ট করে এবং কমেন্টে AI রিপ্লাই দেয়।
  - **Sync DM & Comments:** ফেসবুক পেজের পোস্টের নতুন কমেন্টে AI দিয়ে অটো-রিপ্লাই পাঠায়।
- **Content Studio:** WooCommerce প্রোডাক্ট সিলেক্ট করে বা নিজে লিখে **Generate AI Caption** / **Generate Hashtags** ব্যবহার করুন এবং সরাসরি **Publish Now**, **Save Draft**, **Schedule Post**, অথবা **Market via AI Agent** চালান।
- **Orders (More → Orders):** Messenger DM ও ওয়েবসাইটের অর্ডারগুলো দেখুন, সরাসরি **Call Customer** বা **Messenger DM**-এ কথা বলুন এবং **Confirm Order** চেপে WooCommerce-এ `Processing` অবস্থায় কনফার্ম করুন।

### ধাপ ৪: GitHub Report (`state/daily_report.json`) কীভাবে কাজ করে?
- ক্লাউড অটোমেশন চালু থাকলে `.github/workflows/daily_marketing.yml` প্রতিটি ক্যাম্পেইন শেষে প্রোডাক্ট, ডিমান্ড স্কোর, প্রকাশিত পোস্ট, এনগেজমেন্ট ও অর্ডারের সারসংক্ষেপ আপনার ফর্ক করা রেপোর `state/daily_report.json` ফাইলে সংরক্ষণ করে। অ্যাপের **Overview** ও **Published & Calendar** অংশে এই রিপোর্ট ও ডাইরেক্ট ক্যাম্পেইনের ডেটা স্বয়ংক্রিয়ভাবে প্রদর্শিত হয়।
