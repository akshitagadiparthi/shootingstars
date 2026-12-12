"""Night salt flat, filmmaker with a camera, shooting stars. Blue-to-violet horizon glow.
Usage: python3 hero_scene.py W H figure_x(0-1) horizon(0-1) out.png seed
"""
import sys, math
import numpy as np, cv2, cairocffi as cairo

W, H = int(sys.argv[1]), int(sys.argv[2])
FX, HZ = float(sys.argv[3]), float(sys.argv[4])
OUT = sys.argv[5]
rng = np.random.default_rng(int(sys.argv[6]) if len(sys.argv) > 6 else 7)
G = int(H * HZ)  # horizon line

def hexrgb(h): h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) for i in (0, 2, 4)], np.float32)
TOP, MID, BLUE, VIOLET, DEEP = hexrgb('#03050c'), hexrgb('#0a1430'), hexrgb('#2b80bd'), hexrgb('#6b5ce7'), hexrgb('#060a18')

# ---------- sky ----------
y = np.linspace(0, 1, G, dtype=np.float32)[:, None]
x = np.linspace(0, 1, W, dtype=np.float32)[None, :]
t = y ** 1.6
sky = TOP * (1 - t[..., None]) + MID * t[..., None]
# horizon glow: blue on the left, violet on the right, strongest just above the horizon
mix = np.clip((x - 0.15) / 0.8, 0, 1)[..., None]
glow_col = BLUE * (1 - mix) + VIOLET * mix
g = np.exp(-((1 - y) / 0.2) ** 2)[..., None] * (0.6 + 0.4 * np.exp(-((x - FX) / 0.45) ** 2))[..., None]
sky = sky * (1 - 0.75 * g) + glow_col * 0.75 * g + np.array([200, 215, 255], np.float32) * 0.42 * np.exp(-((1 - y) / 0.06) ** 2)[..., None] * np.exp(-((x - FX) / 0.28) ** 2)[..., None]

# faint milky band: blurred noise along a diagonal
n = rng.random((G // 4 + 1, W // 4 + 1)).astype(np.float32)
n = cv2.GaussianBlur(n, (0, 0), 6)
n = cv2.resize(n, (W, G))
yy, xx = np.mgrid[0:G, 0:W].astype(np.float32)
band = np.exp(-(((yy / G) - (0.75 - 0.6 * xx / W)) / 0.22) ** 2)
sky += (n - n.mean())[..., None] * 90 * band[..., None] * np.array([0.7, 0.8, 1.0], np.float32)
sky += band[..., None] * np.array([6, 9, 16], np.float32)

# ---------- stars ----------
stars = np.zeros((G, W), np.float32)
count = int(W * G / 900)
sx = rng.integers(0, W, count); sy = (rng.random(count) ** 1.3 * G * 0.97).astype(int)
sb = rng.random(count) ** 6 * 255
np.maximum.at(stars, (sy, sx), sb)
big = rng.random(count) > 0.985
stars_soft = cv2.GaussianBlur(stars, (0, 0), 0.7) * 2.2
for i in np.where(big)[0]:
    cv2.circle(stars_soft, (int(sx[i]), int(sy[i])), 1, float(180 + 75 * rng.random()), -1, cv2.LINE_AA)
halo = cv2.GaussianBlur(stars_soft, (0, 0), 3) * 1.4
fade = (1 - np.exp(-((1 - y) / 0.10) ** 2))  # stars fade into the glow
starlight = np.clip(stars_soft + halo, 0, 255) * fade
tint = np.array([0.92, 0.96, 1.0], np.float32)
sky = sky + starlight[..., None] * tint

# ---------- shooting stars (thin, tapered, no neon) ----------
surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, G)
cx = cairo.Context(surf)
S = W / 2400
meteors = [(0.24, 0.22, 560), (0.50, 0.30, 360), (0.74, 0.16, 520), (0.64, 0.46, 220), (0.12, 0.44, 300), (0.90, 0.36, 300), (0.40, 0.12, 240)]
RX, RY = W * 1.15, -G * 0.45  # radiant
for mx, my, L in meteors:
    L *= S
    ang = math.atan2(my * G - RY, mx * W - RX)
    hx, hy = mx * W, my * G
    tx, ty = hx - math.cos(ang) * L, hy - math.sin(ang) * L
    grad = cairo.LinearGradient(tx, ty, hx, hy)
    grad.add_color_stop_rgba(0, 0.55, 0.70, 1.0, 0)
    grad.add_color_stop_rgba(0.7, 0.75, 0.82, 1.0, 0.35)
    grad.add_color_stop_rgba(1, 1, 1, 1, 0.95)
    # tapered tail: thin triangle-ish quad
    w0, w1 = 0.3 * S, 2.2 * S
    nx, ny = -math.sin(ang), math.cos(ang)
    cx.move_to(tx + nx * w0, ty + ny * w0); cx.line_to(hx + nx * w1, hy + ny * w1)
    cx.line_to(hx - nx * w1, hy - ny * w1); cx.line_to(tx - nx * w0, ty - ny * w0); cx.close_path()
    cx.set_source(grad); cx.fill()
    cx.arc(hx, hy, 2.4 * S, 0, 2 * math.pi); cx.set_source_rgba(1, 1, 1, 1); cx.fill()
buf = np.frombuffer(surf.get_data(), np.uint8).reshape(G, W, 4).astype(np.float32)
alpha = buf[..., 3:4] / 255
met = buf[..., [2, 1, 0]]  # premultiplied BGRA -> RGB
small = cv2.resize(alpha[..., 0], (W // 4, G // 4), interpolation=cv2.INTER_AREA)
glow = cv2.resize(cv2.GaussianBlur(small, (0, 0), 2.5), (W, G))[..., None]
sky = sky * (1 - alpha) + met + glow * np.array([120, 150, 230], np.float32) * 0.35

sky = np.clip(sky, 0, 255)

# ---------- ground: wet reflective salt flat ----------
GH = H - G
refl = sky[::-1][:GH] if GH <= G else np.vstack([sky[::-1], np.repeat(sky[:1], GH - G, 0)])
refl = refl.copy()
# ripple: horizontal displacement that grows towards the viewer
gy = np.linspace(0, 1, GH, dtype=np.float32)
mapy, mapx = np.mgrid[0:GH, 0:W].astype(np.float32)
noise = cv2.resize(rng.random((GH // 6 + 2, W // 40 + 2)).astype(np.float32), (W, GH), interpolation=cv2.INTER_CUBIC)
mapx += (noise - 0.5) * (2 + 30 * gy[:, None])
refl = cv2.remap(refl, mapx, mapy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
refl = cv2.GaussianBlur(refl, (0, 0), sigmaX=1.2, sigmaY=3)
dark = (0.92 - 0.72 * gy ** 0.6)[:, None, None]
ground = refl * dark + DEEP * (1 - dark) * 0.6
# salt crust: faint cracked texture fading in towards the viewer
cr = rng.random((GH // 3 + 1, W // 3 + 1)).astype(np.float32)
cr = cv2.resize(cv2.GaussianBlur(cr, (0, 0), 1.5), (W, GH))
edges = np.abs(cv2.Laplacian(cr, cv2.CV_32F, ksize=3))
edges = cv2.GaussianBlur(edges, (0, 0), 0.8)
ground += (edges / (edges.max() + 1e-6))[..., None] * 40 * (gy ** 1.5)[:, None, None] * np.array([0.6, 0.7, 0.9], np.float32)
img = np.vstack([sky, np.clip(ground, 0, 255)])

# mist on the horizon
my_ = np.arange(H, dtype=np.float32)[:, None]
mist = np.exp(-((my_ - G) / (H * 0.025)) ** 2) * (0.5 + 0.5 * np.exp(-((x - FX) / 0.5) ** 2))
img = img * (1 - 0.35 * mist[..., None]) + np.array([150, 165, 215], np.float32) * 0.35 * mist[..., None]

# ---------- silhouette: filmmaker at a cinema camera on a tripod ----------
sil = cairo.ImageSurface(cairo.FORMAT_A8, W, H)
c = cairo.Context(sil)
h = H * 0.17  # person height
px, py = FX * W, G + H * 0.012  # feet
P = lambda ux, uy: (px + ux * h, py + uy * h)
def poly(pts):
    c.move_to(*P(*pts[0]))
    for q in pts[1:]: c.line_to(*P(*q))
    c.close_path(); c.fill()
c.set_source_rgba(0, 0, 0, 1)
# legs and shoes
poly([(-0.075, -0.50), (0.0, -0.50), (-0.035, -0.26), (-0.06, -0.02), (-0.092, -0.01), (-0.08, -0.26)])
poly([(-0.01, -0.50), (0.075, -0.50), (0.06, -0.26), (0.056, -0.01), (0.024, -0.02), (0.012, -0.26)])
poly([(-0.12, -0.03), (-0.055, -0.03), (-0.055, 0.0), (-0.135, 0.0)])
poly([(0.0, -0.03), (0.06, -0.03), (0.06, 0.0), (-0.015, 0.0)])
# torso (jacket), leaning slightly towards the camera
poly([(-0.085, -0.85), (0.0, -0.87), (0.05, -0.84), (0.075, -0.74), (0.085, -0.60), (0.08, -0.45), (-0.075, -0.44), (-0.085, -0.60), (-0.11, -0.78)])
# neck + head (leaning to the viewfinder)
poly([(-0.07, -0.84), (-0.03, -0.85), (-0.05, -0.90), (-0.09, -0.89)])
c.save(); c.translate(*P(-0.095, -0.925)); c.rotate(-0.35); c.scale(0.05 * h, 0.064 * h); c.arc(0, 0, 1, 0, 2 * math.pi); c.restore(); c.fill()
# arms to the camera
c.set_line_cap(cairo.LINE_CAP_ROUND); c.set_line_join(cairo.LINE_JOIN_ROUND)
c.set_line_width(0.042 * h)
c.move_to(*P(-0.06, -0.80)); c.line_to(*P(-0.13, -0.63)); c.line_to(*P(-0.215, -0.70)); c.stroke()
c.set_line_width(0.038 * h)
c.move_to(*P(0.01, -0.80)); c.line_to(*P(-0.05, -0.62)); c.line_to(*P(-0.20, -0.66)); c.stroke()
# camera: body, lens, matte box, handle, viewfinder
poly([(-0.38, -0.80), (-0.22, -0.80), (-0.22, -0.68), (-0.38, -0.68)])
poly([(-0.50, -0.785), (-0.38, -0.785), (-0.38, -0.695), (-0.50, -0.695)])
poly([(-0.55, -0.81), (-0.50, -0.785), (-0.50, -0.695), (-0.55, -0.67)])
poly([(-0.34, -0.85), (-0.25, -0.85), (-0.25, -0.835), (-0.34, -0.835)])
poly([(-0.33, -0.835), (-0.32, -0.835), (-0.32, -0.80), (-0.33, -0.80)])
poly([(-0.27, -0.835), (-0.26, -0.835), (-0.26, -0.80), (-0.27, -0.80)])
poly([(-0.22, -0.78), (-0.17, -0.79), (-0.17, -0.75), (-0.22, -0.74)])
# tripod head and legs
poly([(-0.33, -0.68), (-0.27, -0.68), (-0.28, -0.64), (-0.32, -0.64)])
c.set_line_width(0.016 * h)
for fx_ in (-0.47, -0.30, -0.15):
    c.move_to(*P(-0.30, -0.64)); c.line_to(*P(fx_, 0.0 if fx_ != -0.30 else 0.012)); c.stroke()
c.set_line_width(0.01 * h)
c.move_to(*P(-0.40, -0.30)); c.line_to(*P(-0.22, -0.30)); c.stroke()
sil.flush()
m = np.frombuffer(sil.get_data(), np.uint8).reshape(H, sil.get_stride())[:, :W].astype(np.float32) / 255
m = cv2.GaussianBlur(m, (0, 0), max(0.8, h * 0.006))
m = np.clip((m - 0.35) / 0.3, 0, 1); m = m * m * (3 - 2 * m)
# reflection of the figure in the wet ground
feet = int(py)
rm = np.zeros_like(m)
up = m[:feet][::-1]
rm[feet:feet + up.shape[0]] = up[:H - feet]
rm = cv2.GaussianBlur(rm, (0, 0), sigmaX=1.5, sigmaY=4) * 0.55
rm *= np.clip(1 - (np.arange(H)[:, None] - feet) / (h * 1.3), 0, 1)
SILC = np.array([3, 4, 9], np.float32)
img = img * (1 - rm[..., None]) + SILC * rm[..., None]
# soft rim light on the figure from the horizon glow
rim = cv2.GaussianBlur(m, (0, 0), 2.0) - m
rim = np.clip(rim, 0, 1)[..., None] * (np.arange(H)[:, None, None] < G)
img = img * (1 - m[..., None]) + SILC * m[..., None] + rim * np.array([90, 120, 200], np.float32) * 0.5

# ---------- finishing: vignette + film grain ----------
vy, vx = np.mgrid[0:H, 0:W].astype(np.float32)
vig = 1 - 0.35 * (((vx - W / 2) / (W / 1.4)) ** 2 + ((vy - H * 0.55) / (H / 1.1)) ** 2)
img *= np.clip(vig, 0.5, 1)[..., None]
img += rng.normal(0, 3.2, (H, W, 1)).astype(np.float32)
cv2.imwrite(OUT, np.clip(img, 0, 255).astype(np.uint8)[..., ::-1])
print(OUT, W, H)
