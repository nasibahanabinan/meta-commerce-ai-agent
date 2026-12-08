# App-First Setup Guide (WordPress & Mobile Studio)

Users generate their pre-configured WordPress plugin `.zip` directly **inside the App** — no manual key editing or GitHub Release ZIP downloads are required.

## 1. Open the Studio (`MetaCommerceAgent.apk` or Web App)
1. **Web App:** Open `https://nasibahanabinan.github.io/meta-commerce-ai-agent/` in any browser.
2. **Android APK:** Download `MetaCommerceAgent.apk` from **GitHub Releases** (or the `Build Android APK` workflow artifacts) and install it on Android.

## 2. Complete the Guided Setup Wizard
When opening the app for the first time, follow Steps 1–6:

1. **Step 1 — WooCommerce Store (Required):** Enter your WordPress Store URL (`https://...`), Store Name, Currency, Delivery Policy, and Plugin App API Key (`X-Meta-AI-Key`).
2. **Step 2 — Meta Social OAuth (Required):** Tap **Connect Facebook + IG + Messenger** to authorize your Facebook Page and linked Instagram Business account (on Android APK, Chrome returns the token cleanly via `metaai://oauth`). Subscribe Messenger DM webhook and optionally add Threads credentials.
3. **Step 3 — AI Brain (Required):** Enter your **Gemini (`AIza...`)** or **OpenRouter (`sk-or-...`)** API Key (plus optional ImgBB key for IG poster hosting and Telegram bot alerts).
4. **Step 4 — WordPress Plugin ZIP (Optional / Skippable if already installed):** Tap **Download Plugin (.zip)** right inside the app to export **`meta-ai-marketing-connector.zip`** with your keys pre-embedded.
5. **Step 5 — 24/7 Cloud Scheduler via GitHub (Optional):** Normal users can run campaigns directly in-app without GitHub. If you also want automated daily cloud runs while your device is offline, paste a GitHub PAT (`repo` + `workflow` scopes), tap **Connect & Auto-Fork**, and push your encrypted secrets to your fork.
6. **Step 6 — Automation Preferences (Optional):** Choose AI copy language (`Bilingual Bangla + English`, `Bangla`, or `English`) and ON/OFF switches, then tap **Finish & Open Studio**.

## 3. Install the Exported Plugin ZIP in WordPress
1. In WordPress Admin, open **Plugins → Add New → Upload Plugin**.
2. Upload the **`meta-ai-marketing-connector.zip`** exported from inside your App and click **Activate**.
3. Return to the App and tap **Verify WordPress** — your live catalog, Messenger DM Sales Closer webhook, and WooCommerce order endpoints are now active!
