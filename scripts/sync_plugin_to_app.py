"""Sync WordPress plugin template, build metadata, and brand assets into mobile-app/www/."""
import base64
import json
import os
from datetime import datetime, timezone
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PLUGIN_DIR = os.path.join(ROOT, "wordpress-plugin", "meta-ai-marketing-connector")
OUT_PATH = os.path.join(ROOT, "mobile-app", "www", "plugin_bundle.js")
B64_DIR = os.path.join(ROOT, "mobile-app", "assets_b64")
ASSETS_OUT_DIR = os.path.join(ROOT, "mobile-app", "www", "assets")


def render_orbital_logo(size: int = 512) -> Image.Image:
    """Render crisp 3D blue orbital logo with transparent background."""
    S = size
    y, x = np.mgrid[0:S, 0:S].astype(np.float32)
    u = (x - S * 0.5) / (S * 0.5)
    v = (y - S * 0.5) / (S * 0.5)

    R = 0.44
    d2 = u * u + v * v
    dist_s = np.sqrt(np.maximum(d2, 1e-8)) - R
    px_eps = 2.2 / S
    sphere_alpha = np.clip(0.5 - dist_s / px_eps, 0.0, 1.0)
    nz = np.sqrt(np.maximum(R * R - d2, 0.0)) / R
    nx, ny = u / R, v / R

    ld = np.array([-0.28, -0.58, 0.76], dtype=np.float32)
    ld /= np.linalg.norm(ld)
    diff = np.clip(nx * ld[0] + ny * ld[1] + nz * ld[2], 0.0, 1.0)
    spec = np.power(diff, 8.0) * 0.28

    sr = 16 + 44 * np.power(diff, 0.85) + 120 * spec
    sg = 84 + 68 * np.power(diff, 0.85) + 110 * spec
    sb = 200 + 55 * np.power(diff, 0.75) + 55 * spec
    sph_rgba = np.stack([sr, sg, sb, sphere_alpha * 255.0], axis=-1)

    ang = np.radians(-13.0)
    ca, sa = np.cos(ang), np.sin(ang)
    ts = np.linspace(0, 2 * np.pi, 260, endpoint=False)

    back_d = np.full((S, S), 1e9, dtype=np.float32)
    back_t = np.zeros((S, S), dtype=np.float32)
    front_d = np.full((S, S), 1e9, dtype=np.float32)
    front_t = np.zeros((S, S), dtype=np.float32)

    for k in ts:
        x0 = 0.70 * np.cos(k)
        y0 = 0.21 * np.sin(k) - 0.065 * np.exp(-((k - 0.52 * np.pi) ** 2) / 0.85)
        rx_p = x0 * ca - y0 * sa
        ry_p = x0 * sa + y0 * ca
        z_depth = np.sin(k)
        hw = 0.036 + 0.046 * (0.5 + 0.5 * np.sin(k - 0.35))
        pad = hw * 1.25 + 0.02
        x1 = max(0, int((rx_p - pad + 1.0) * 0.5 * S))
        x2 = min(S, int((rx_p + pad + 1.0) * 0.5 * S) + 2)
        y1 = max(0, int((ry_p - pad + 1.0) * 0.5 * S))
        y2 = min(S, int((ry_p + pad + 1.0) * 0.5 * S) + 2)
        if x2 <= x1 or y2 <= y1:
            continue
        dx = u[y1:y2, x1:x2] - rx_p
        dy = (v[y1:y2, x1:x2] - ry_p) * 1.16
        dist = np.sqrt(dx * dx + dy * dy) - hw
        target_d = front_d if z_depth >= 0 else back_d
        target_t = front_t if z_depth >= 0 else back_t
        sub_d = target_d[y1:y2, x1:x2]
        m = dist < sub_d
        sub_d[m] = dist[m]
        target_t[y1:y2, x1:x2][m] = k

    def shade_ring(d_arr, t_arr):
        alpha = np.clip(0.5 - d_arr / px_eps, 0.0, 1.0)
        c = np.cos(t_arr)
        left_mix = np.clip((-c + 0.12) / 1.12, 0.0, 1.0)
        right_mix = np.clip((c + 0.12) / 1.12, 0.0, 1.0)
        r = 68 * (1 - left_mix - right_mix * 0.82) + 185 * left_mix + 16 * right_mix
        g = 54 * (1 - left_mix - right_mix * 0.65) + 142 * left_mix + 19 * right_mix
        b = 253 * (1 - right_mix * 0.68) + 252 * left_mix * 0.15 + 76 * right_mix
        edge = np.exp(-((d_arr + 0.014) ** 2) / 0.00022) * np.clip(np.sin(t_arr), 0.0, 1.0)
        r = np.clip(r + 65 * edge, 0, 255)
        g = np.clip(g + 75 * edge, 0, 255)
        b = np.clip(b + 20 * edge, 0, 255)
        return np.stack([r, g, b, alpha * 255.0], axis=-1)

    def over(bg, fg):
        fa = fg[..., 3:4] / 255.0
        ba = bg[..., 3:4] / 255.0
        oa = fa + ba * (1.0 - fa)
        safe_oa = np.maximum(oa, 1e-6)
        orgb = (fg[..., :3] * fa + bg[..., :3] * ba * (1.0 - fa)) / safe_oa
        return np.concatenate([orgb, oa * 255.0], axis=-1)

    out = over(shade_ring(back_d, back_t), sph_rgba)
    out = over(out, shade_ring(front_d, front_t))
    return Image.fromarray(np.clip(out, 0, 255).astype(np.uint8), "RGBA")


os.makedirs(ASSETS_OUT_DIR, exist_ok=True)
if os.path.isdir(B64_DIR):
    for fname in os.listdir(B64_DIR):
        if fname.endswith(".b64"):
            target_name = fname[:-4]
            with open(os.path.join(B64_DIR, fname), "r", encoding="ascii") as src:
                raw = base64.b64decode(src.read().strip())
            with open(os.path.join(ASSETS_OUT_DIR, target_name), "wb") as dst:
                dst.write(raw)

logo_trans_path = os.path.join(ASSETS_OUT_DIR, "logo-transparent.png")
if not os.path.exists(logo_trans_path):
    render_orbital_logo(512).save(logo_trans_path, optimize=True)

trans = Image.open(logo_trans_path).convert("RGBA")
white_512 = Image.new("RGBA", (512, 512), (255, 255, 255, 255))
inner = trans.resize((440, 440), Image.Resampling.LANCZOS)
white_512.paste(inner, (36, 36), inner)
white_rgb = white_512.convert("RGB")
white_rgb.save(os.path.join(ASSETS_OUT_DIR, "logo-icon-white.png"), optimize=True)
white_rgb.resize((192, 192), Image.Resampling.LANCZOS).save(os.path.join(ASSETS_OUT_DIR, "icon-192.png"), optimize=True)

with open(os.path.join(PLUGIN_DIR, "meta-ai-marketing-connector.php"), "r", encoding="utf-8") as f:
    php_src = f.read()

with open(os.path.join(PLUGIN_DIR, "readme.txt"), "r", encoding="utf-8") as f:
    readme_src = f.read()

default_repo = os.environ.get("GITHUB_REPOSITORY", "").strip() or "nasibahanabinan/meta-commerce-ai-agent"
build_info = {
    "defaultRepo": default_repo,
    "builtAt": datetime.now(timezone.utc).isoformat(),
}

payload = {"php": php_src, "readme": readme_src}
with open(OUT_PATH, "w", encoding="utf-8") as f:
    f.write("// Auto-generated from wordpress-plugin/meta-ai-marketing-connector\n")
    f.write("window.META_AI_BUILD_INFO = ")
    json.dump(build_info, f, ensure_ascii=False)
    f.write(";\n")
    f.write("window.META_AI_PLUGIN_TEMPLATE = ")
    json.dump(payload, f, ensure_ascii=False)
    f.write(";\n")

print(f"Synced plugin template, assets & repo ({default_repo}) -> {OUT_PATH}")
