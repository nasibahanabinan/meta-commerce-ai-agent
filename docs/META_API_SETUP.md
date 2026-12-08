# Meta OAuth & App Setup Guide

Users connect their **Facebook Page, Instagram Business, Messenger DM & Threads** directly from the **Guided Setup Wizard** or **Accounts** / **More → Setup & APIs** tabs inside the App.

## 1. Enable 1-Click OAuth on Your Central Meta App (One-Time Developer Setup)
1. Open [developers.facebook.com](https://developers.facebook.com/) → open your Business App (`App ID`).
2. Add **Facebook Login for Business** (plus **Messenger**, **Instagram**, and **Threads** use cases).
3. Enable **GitHub Pages** in your repo (**Settings → Pages → Source: GitHub Actions**) so `.github/workflows/deploy_pages.yml` publishes the web app at `https://<your-username>.github.io/meta-commerce-ai-agent/`.
4. Under **Facebook Login → Settings → Valid OAuth Redirect URIs**, paste that exact HTTPS GitHub Pages URL (also shown in the App's **OAuth Redirect URI** box). Android APK builds automatically handle the `metaai://oauth` deep-link return bridge from GitHub Pages back into the app.
5. Once tested in **Development Mode**, complete **Business Verification** & **App Review** (`pages_show_list`, `pages_read_engagement`, `pages_manage_posts`, `pages_manage_engagement`, `pages_manage_metadata`, `pages_messaging`, `instagram_basic`, `instagram_content_publish`, `instagram_manage_comments`, `instagram_manage_messages`) and switch the App to **Live Mode** so any store owner can sign in with 1 tap.

## 2. Connect Messenger Sales Closer Webhook
1. Open **Messenger → Webhooks**, paste your WordPress store's **Webhook Callback URL** (`https://yourstore.com/wp-json/meta-ai/v1/meta-webhook`) and **Verify Token** (shown in the App & WordPress Plugin), and subscribe `messages` + `messaging_postbacks`.
2. Inside the App, tapping **Select Page** or **Subscribe Messenger** subscribes your Page automatically via `/{page_id}/subscribed_apps`.

## 3. Threads Connection
Inside Meta App → **Access the Threads API**, generate a Threads User Token (`threads_basic`, `threads_content_publish`, `threads_manage_replies`), paste it into the App, and tap **Fetch Threads ID**.
