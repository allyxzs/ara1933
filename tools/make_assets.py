#!/usr/bin/env python3
"""Generate print.png and demo.gif (PIL only, offline, deterministic)."""
import math, os
from PIL import Image, ImageDraw, ImageFont
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
ACCENT = "#f472b6"; ACCENT2 = "#4ade80"
TITLE = "ARA 1933 · Pickling Lab"; SUB = "Pickle jar spears"; CARDS = [('VINEGAR', '400 ml'), ('SALT', '20 g'), ('FRIDGE', '60 d')]
def font(size, bold=False):
    p = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    return ImageFont.truetype(p, size) if os.path.exists(p) else ImageFont.load_default()
def hx(c): return tuple(int(c[i:i+2], 16) for i in (1, 3, 5))
def hero(d, t):
    d.rounded_rectangle([238, 250, 510, 656], 36, fill=(255,255,255,26), outline=hx(ACCENT2)+(200,), width=5)
    d.rounded_rectangle([226, 208, 522, 256], 16, fill=hx(ACCENT)+(255,))
    for i, x in enumerate((282, 346, 410)):
        sway = int(10*math.sin(t*6.28 + i*2))
        d.rounded_rectangle([x+sway, 300+i*18, x+44+sway, 624], 22, fill=[(74,222,128),(34,197,94),(134,239,172)][i]+(255,))
        for y in range(340, 600, 52):
            d.ellipse([x+14+sway, y, x+30+sway, y+16], fill=(220,252,231,255))
    for i in range(7):
        bx = 270 + i*34; by = 620 - int((t*300 + i*47) % 300)
        d.ellipse([bx, by, bx+14, by+14], outline=(255,255,255,170), width=3)
def frame(t=0.0):
    W, H = 1200, 750
    img = Image.new("RGB", (W, H), (7, 11, 20)); d = ImageDraw.Draw(img, "RGBA")
    for y in range(H):
        d.line([(0, y), (W, y)], fill=(7+int(8*y/H), 11+int(12*y/H), 20+int(18*y/H)))
    d.ellipse([-200, -240, 440, 300], fill=hx(ACCENT)+(52,))
    d.ellipse([840, 430, 1380, 920], fill=hx(ACCENT2)+(42,))
    d.rounded_rectangle([48, 36, 700, 92], 28, fill=(255,255,255,18), outline=(255,255,255,45))
    d.text((72, 50), TITLE, font=font(25, True), fill=(238,246,255))
    for i, lab in enumerate(["EN", "PT", "ES"]):
        x = 930 + i*72
        d.rounded_rectangle([x, 36, x+60, 92], 28, fill=hx(ACCENT) if i == 0 else (255,255,255,20))
        d.text((x+16, 52), lab, font=font(20, True), fill=(10,14,22) if i == 0 else (220,232,245))
    d.text((52, 118), SUB, font=font(29, True), fill=(240,248,255))
    d.rounded_rectangle([48, 180, 700, 690], 32, fill=(255,255,255,16), outline=(255,255,255,50), width=2)
    hero(d, t)
    for i, (lab, val) in enumerate(CARDS):
        y = 180 + i*132
        d.rounded_rectangle([732, y, 1152, y+112], 28, fill=(255,255,255,18), outline=(255,255,255,45))
        d.text((762, y+18), lab, font=font(19, True), fill=hx(ACCENT))
        d.text((762, y+48), val, font=font(38, True), fill=(255,255,255))
    d.rounded_rectangle([732, 576, 1152, 690], 28, fill=hx(ACCENT)+(230,))
    d.text((762, 606), "127.0.0.1 \u00b7 offline", font=font(26, True), fill=(10,14,22))
    d.text((762, 642), "EN / PT / ES", font=font(22, True), fill=(10,14,22))
    return img
def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    frame(0.35).save(os.path.join(ROOT, "assets", "print.png"))
    frames = [frame(i/11) for i in range(12)]
    frames[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)
    print("assets ok")
if __name__ == "__main__":
    main()
