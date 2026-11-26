#!/usr/bin/env python3
"""Build the small, fast images the page actually shows.

    python3 tools/build-images.py           build or refresh everything
    python3 tools/build-images.py --check   only report problems, change nothing

Run it after adding or replacing a logo in logos/, or replacing Profile.png.
The originals are never changed. It does three things:

1. Logo tiles. Every logo in logos/ becomes a solid square tile in
   logos/tiles/. On the page a logo sits in a small rounded tile on a glass
   card; if a white backing sits under it, or part of the file is see-through,
   a thin white line shows around the rounded corners. A tile is solid from
   edge to edge, so there is nothing behind it to leak out. Each logo is
   handled as one of:

     solid    No see-through pixels. A photo is cropped to a square; a logo on
              a flat background is padded out to a square with that background.
     shape    A shape that fills its frame with see-through corners, such as an
              app icon. Its own edge colours are spread out into the corners.
     cut-out  Artwork on a see-through background, such as a product shot. It
              is placed on white, with its framing left as it was.

   To force a kind for one file, add it to OVERRIDES below.

2. Profile photo. Profile.png becomes a small photo for the page and two
   icons (browser tab and phone home screen) in assets/.

3. Version stamps. Each image address in app.js and index.html ends in
   ?v=<code>, where the code is taken from the image's contents. A changed
   image gets a new address, so browsers can keep images for a year and still
   pick up a replacement straight away.

Needs Pillow and numpy (pip install pillow numpy). SVG files are drawn with
the Mac's built-in Quick Look, which always gives them a white background.
"""

import hashlib
import io
import re
import subprocess
import sys
import tempfile
from pathlib import Path

import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "logos"
TILES = SOURCES / "tiles"
TILE_SIZE = 192  # px; the page shows tiles at 44px, so this stays sharp on 3x screens
SOURCE_TYPES = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}

PROFILE = ROOT / "Profile.png"
ASSETS = ROOT / "assets"
PROFILE_SIZE = 480  # px; shown at up to 152px, so this stays sharp on 3x screens
PAGES = [ROOT / "app.js", ROOT / "index.html"]  # files that hold image addresses

# File name -> "solid", "shape" or "cutout", for a logo the script reads wrongly.
OVERRIDES = {}


def load(path):
    if path.suffix.lower() == ".svg":
        with tempfile.TemporaryDirectory() as folder:
            subprocess.run(
                ["qlmanage", "-t", "-s", "768", "-o", folder, str(path)],
                check=True,
                capture_output=True,
                timeout=60,
            )
            return Image.open(Path(folder) / f"{path.name}.png").convert("RGBA")
    image = ImageOps.exif_transpose(Image.open(path)).convert("RGBA")
    image.thumbnail((1024, 1024), Image.LANCZOS)  # plenty for a 192px tile, and much faster
    return image


def classify(image):
    """Return (kind, image); a shape is returned trimmed to its outline."""
    alpha = np.asarray(image)[..., 3]
    if alpha.min() >= 250:
        return "solid", image

    rows = np.where((alpha > 8).any(axis=1))[0]
    columns = np.where((alpha > 8).any(axis=0))[0]
    if not len(rows):
        return "cutout", image  # fully see-through file
    box = (columns[0], rows[0], columns[-1] + 1, rows[-1] + 1)
    trimmed = image.crop(box)
    inner = np.asarray(trimmed)[..., 3]
    height, width = inner.shape
    inset_y, inset_x = max(1, round(height * 0.02)), max(1, round(width * 0.02))

    squarish = abs(width - height) / max(width, height) <= 0.06
    reaches_every_side = all(
        value >= 250
        for value in (
            inner[inset_y, width // 2],
            inner[height - 1 - inset_y, width // 2],
            inner[height // 2, inset_x],
            inner[height // 2, width - 1 - inset_x],
        )
    )
    mostly_filled = (inner >= 250).mean() >= 0.75
    if squarish and reaches_every_side and mostly_filled:
        return "shape", trimmed
    return "cutout", image


def on_square(image, fill):
    """Centre the image on a square canvas of the given RGBA colour."""
    side = max(image.size)
    if image.size == (side, side):
        return image
    canvas = Image.new("RGBA", (side, side), fill)
    canvas.paste(image, ((side - image.width) // 2, (side - image.height) // 2))
    return canvas


def resize(image):
    side = min(TILE_SIZE, image.width)
    # Resize with colour weighted by opacity, so see-through edges stay clean.
    return image.convert("RGBa").resize((side, side), Image.LANCZOS).convert("RGBA")


def solid_tile(image):
    pixels = np.asarray(image.convert("RGB")).astype(int)
    border = np.concatenate([pixels[0], pixels[-1], pixels[:, 0], pixels[:, -1]])
    flat_background = (border.max(axis=0) - border.min(axis=0)).max() <= 12
    if flat_background:
        colour = tuple(int(value) for value in border.mean(axis=0).round()) + (255,)
        return resize(on_square(image, colour)).convert("RGB")
    side = min(image.size)  # a photo: crop the longer side evenly
    left, top = (image.width - side) // 2, (image.height - side) // 2
    return resize(image.crop((left, top, left + side, top + side))).convert("RGB")


def cutout_tile(image):
    square = resize(on_square(image, (255, 255, 255, 0)))
    tile = Image.new("RGBA", square.size, (255, 255, 255, 255))
    tile.alpha_composite(square)
    return tile.convert("RGB")


def shape_tile(image):
    """Spread the shape's own edge colours outward until the square is full."""
    square = np.asarray(resize(on_square(image, (0, 0, 0, 0)))).astype(float)
    colour, alpha = square[..., :3], square[..., 3]
    known = alpha >= 250
    spread = colour * known[..., None]

    while not known.all():
        padded_colour = np.pad(spread, ((1, 1), (1, 1), (0, 0)))
        padded_known = np.pad(known, 1).astype(float)
        total = np.zeros_like(spread)
        count = np.zeros_like(alpha)
        size_y, size_x = alpha.shape
        for dy in (0, 1, 2):
            for dx in (0, 1, 2):
                total += padded_colour[dy : dy + size_y, dx : dx + size_x]
                count += padded_known[dy : dy + size_y, dx : dx + size_x]
        newly = ~known & (count > 0)
        spread[newly] = total[newly] / count[newly][:, None]
        known |= newly

    opacity = (alpha / 255)[..., None]
    filled = np.where(alpha[..., None] >= 250, colour, colour * opacity + spread * (1 - opacity))
    return Image.fromarray(filled.round().clip(0, 255).astype(np.uint8), "RGB")


def encode(tile):
    """WebP bytes: exact or high-quality compressed, whichever is smaller."""
    exact, compressed = io.BytesIO(), io.BytesIO()
    tile.save(exact, "WEBP", lossless=True, method=6)
    tile.save(compressed, "WEBP", quality=92, method=6)
    return min(exact.getvalue(), compressed.getvalue(), key=len)


def source_files():
    files = sorted(path for path in SOURCES.iterdir() if path.suffix.lower() in SOURCE_TYPES)
    names = [path.stem for path in files]
    clashes = sorted({name for name in names if names.count(name) > 1})
    if clashes:
        sys.exit(f"Two logo files share a name, so their tiles would collide: {', '.join(clashes)}")
    return files


def logo_outputs():
    """Tile path -> (file bytes, kind) for every logo in logos/."""
    makers = {"solid": solid_tile, "shape": shape_tile, "cutout": cutout_tile}
    outputs = {}
    for path in source_files():
        kind, image = classify(load(path))
        kind = OVERRIDES.get(path.name, kind)
        outputs[TILES / f"{path.stem}.webp"] = (encode(makers[kind](image)), kind)
    return outputs


def profile_outputs():
    """The page photo and the two icons, all cut from Profile.png."""
    photo = ImageOps.exif_transpose(Image.open(PROFILE)).convert("RGB")
    side = min(photo.size)
    left, top = (photo.width - side) // 2, (photo.height - side) // 2
    photo = photo.crop((left, top, left + side, top + side))

    def png(size):
        data = io.BytesIO()
        photo.resize((size, size), Image.LANCZOS).save(data, "PNG", optimize=True)
        return data.getvalue()

    page_photo = io.BytesIO()
    photo.resize((PROFILE_SIZE, PROFILE_SIZE), Image.LANCZOS).save(page_photo, "WEBP", quality=88, method=6)
    return {
        ASSETS / "profile.webp": (page_photo.getvalue(), "photo"),
        ASSETS / "favicon.png": (png(64), "icon"),
        ASSETS / "apple-touch-icon.png": (png(180), "icon"),
    }


def stamped(text, outputs):
    """The text with every image address ending in the ?v= code for its contents."""
    for path, (data, _) in outputs.items():
        address = path.relative_to(ROOT).as_posix()
        code = hashlib.sha1(data).hexdigest()[:8]
        text = re.sub(re.escape(address) + r"(\?v=[\w-]*)?", lambda _match: f"{address}?v={code}", text)
    return text


def build():
    outputs = {**logo_outputs(), **profile_outputs()}
    TILES.mkdir(exist_ok=True)
    for target, (data, kind) in outputs.items():
        changed = not target.exists() or target.read_bytes() != data
        if changed:
            target.write_bytes(data)
        print(f"{'wrote' if changed else 'same '}  {kind:7s} {len(data) / 1024:5.1f} KB  {target.relative_to(ROOT)}")
    for stale in set(TILES.glob("*.webp")) - set(outputs):
        stale.unlink()
        print(f"removed  {stale.relative_to(ROOT)} (its original is gone)")
    for page in PAGES:
        text = page.read_text()
        updated = stamped(text, outputs)
        if updated != text:
            page.write_text(updated)
            print(f"updated image addresses in {page.name}")


def check():
    """Every image the page shows must be built, current and correctly stamped."""
    outputs = {**logo_outputs(), **profile_outputs()}
    problems = []
    for target, (data, _) in outputs.items():
        name = target.relative_to(ROOT).as_posix()
        if not target.exists():
            problems.append(f"{name}: not built yet.")
        elif target.read_bytes() != data:
            problems.append(f"{name}: out of date; its original has changed.")
    used = set(re.findall(r'image:\s*"([^"?]+)', (ROOT / "app.js").read_text()))
    for name in sorted(used):
        if ROOT / name not in outputs:
            problems.append(f"{name}: app.js shows a file that is not a tile. Use logos/tiles/{Path(name).stem}.webp")
    for page in PAGES:
        text = page.read_text()
        if stamped(text, outputs) != text:
            problems.append(f"{page.name}: an image address has a stale ?v= code.")
    if problems:
        print("\n".join(problems))
        sys.exit("Run python3 tools/build-images.py to fix.")
    print(f"All {len(used)} logos on the page are solid square tiles; photo, icons and ?v= codes are current.")


if __name__ == "__main__":
    check() if "--check" in sys.argv else build()
