"""Generate white-background Android launcher icons from mobile-app/www/assets/logo-transparent.png."""
import os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
LOGO_TRANS = os.path.join(ROOT, "mobile-app", "www", "assets", "logo-transparent.png")
RES_DIR = os.path.join(ROOT, "mobile-app", "android", "app", "src", "main", "res")

DENSITIES = {
    "mipmap-mdpi": (48, 108),
    "mipmap-hdpi": (72, 162),
    "mipmap-xhdpi": (96, 216),
    "mipmap-xxhdpi": (144, 324),
    "mipmap-xxxhdpi": (192, 432),
}


def make_square_white(logo: Image.Image, size: int, scale: float = 0.78) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (255, 255, 255, 255))
    inner = int(size * scale)
    resized = logo.resize((inner, inner), Image.Resampling.LANCZOS)
    off = (size - inner) // 2
    canvas.paste(resized, (off, off), resized)
    return canvas


def make_foreground(logo: Image.Image, size: int) -> Image.Image:
    canvas = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    inner = int(size * 0.56)
    resized = logo.resize((inner, inner), Image.Resampling.LANCZOS)
    off = (size - inner) // 2
    canvas.paste(resized, (off, off), resized)
    return canvas


def main() -> None:
    if not os.path.exists(LOGO_TRANS) or not os.path.exists(RES_DIR):
        print("Skipping Android icon sync (assets or android res dir not present).")
        return
    logo = Image.open(LOGO_TRANS).convert("RGBA")
    for folder, (legacy_px, fg_px) in DENSITIES.items():
        d = os.path.join(RES_DIR, folder)
        os.makedirs(d, exist_ok=True)
        icon_sq = make_square_white(logo, legacy_px)
        icon_sq.save(os.path.join(d, "ic_launcher.png"))
        icon_sq.save(os.path.join(d, "ic_launcher_round.png"))
        make_foreground(logo, fg_px).save(os.path.join(d, "ic_launcher_foreground.png"))

    values_dir = os.path.join(RES_DIR, "values")
    os.makedirs(values_dir, exist_ok=True)
    with open(os.path.join(values_dir, "ic_launcher_background.xml"), "w", encoding="utf-8") as f:
        f.write('<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#FFFFFF</color>\n</resources>\n')
    print("Applied white-background Android launcher icons successfully.")


if __name__ == "__main__":
    main()
