"""Draws the homepage hero scene (dusk transmission corridor) as SVG.
Usage: python3 tools/hero/build_hero.py OUT_DIR  -> scene.svg, wires.txt
Render scene.svg at 2400x1350 and save it as assets/hero-grid.webp."""
import math, random, sys
out = sys.argv[1]; random.seed(11)
W, H = 1600, 900

def ridge(base, amp, seed, step=8, rough=1.0):
    r = random.Random(seed); ks = [(r.uniform(.6, 1.4)*f, r.uniform(0, 6.28), 1/f**.95) for f in (1, 2, 3.3, 5.1, 8.7, 15, 27)]
    n = sum(k[2] for k in ks); p = []
    for x in range(-20, W+21, step):
        v = sum(a*math.sin(f*x/W*6.28*rough+ph) for f, ph, a in ks)/n
        p.append((x, base-amp*v))
    return "M-20 %d L" % (H+20) + " ".join("%.1f %.1f" % q for q in p) + " L%d %d Z" % (W+20, H+20)

def tower(x, y, h):
    """Lattice suspension tower; returns (path, conductor attachment points)."""
    P = []; line = lambda *q: P.append("M" + "L".join("%.2f %.2f" % (x+a*h, y-b*h) for a, b in q))
    half = lambda t: .115*(1-t/.56)+.03 if t < .56 else .03*(1-(t-.56)/.44*.55)
    lv = [0, .15, .28, .39, .48, .56, .63, .70, .77, .84, .91]
    for s in (-1, 1): line(*[(s*half(t), t) for t in lv], (0, 1))
    for a, b in zip(lv, lv[1:]):
        line((-half(a), a), (half(b), b)); line((half(a), a), (-half(b), b)); line((-half(b), b), (half(b), b))
    pts = []
    for t, w in ((.62, .20), (.755, .245), (.89, .175)):
        for s in (-1, 1):
            line((s*half(t), t), (s*w, t+.012), (s*half(t+.05), t+.05))
            for f in (.35, .68):
                hx = half(t)+(w-half(t))*f; line((s*hx, t+.012*f), (s*(hx-.02), t+.05-.038*f))
            line((s*w, t+.012), (s*w, t-.035)); pts.append((x+s*w*h, y-(t-.035)*h))
    pts.append((x, y-h)); return "".join(P), pts

T = [(1338, 872, 742), (948, 742, 330), (782, 690, 186), (694, 664, 116), (641, 649, 77), (606, 640, 54)]
tw = [tower(*t) for t in T]
far = [(2050, 1000, 1500)]; start = tower(*far[0])[1]
def wire(a, b, sag): return "M%.1f %.1fQ%.1f %.1f %.1f %.1f" % (*a, (a[0]+b[0])/2, (a[1]+b[1])/2+sag, *b)
wires = []; flow = []
for i, pts in enumerate([start]+[t[1] for t in tw[:-1]]):
    nx = tw[i][1]; s = T[i][2]*.17
    for k in range(7): wires.append((wire(pts[k], nx[k], s*(.6 if k == 6 else 1)), max(.35, 1.5*T[i][2]/742)))
for k in (1, 2, 5):
    chain = [start]+[t[1] for t in tw]; d = "M%.1f %.1f" % chain[0][k]
    for i, (p, q) in enumerate(zip(chain, chain[1:])):
        a, b = p[k], q[k]; d += "Q%.1f %.1f %.1f %.1f" % ((a[0]+b[0])/2, (a[1]+b[1])/2+T[i][2]*.17, *b)
    flow.append(d)
lights = "".join('<circle cx="%.1f" cy="%.1f" r="%.2f" opacity="%.2f"/>' % (random.gauss(330, 170), 655+random.random()**1.5*26, random.uniform(.5, 1.5), random.uniform(.35, 1)) for _ in range(150))
S = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">
<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0B1424"/><stop offset=".28" stop-color="#1B2D4A"/><stop offset=".5" stop-color="#4F5F78"/><stop offset=".62" stop-color="#A78F72"/><stop offset=".72" stop-color="#E0B26A"/><stop offset="1" stop-color="#E9C68A"/></linearGradient>
<radialGradient id="sun" cx="1010" cy="612" r="620" gradientUnits="userSpaceOnUse" gradientTransform="translate(0 214) scale(1 .65)"><stop offset="0" stop-color="#FFE9BC"/><stop offset=".08" stop-color="#FBD48C" stop-opacity=".9"/><stop offset=".35" stop-color="#E3A95A" stop-opacity=".45"/><stop offset="1" stop-color="#C5A15A" stop-opacity="0"/></radialGradient>
<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6BE80" stop-opacity="0"/><stop offset=".5" stop-color="#E6BE80" stop-opacity=".5"/><stop offset="1" stop-color="#E6BE80" stop-opacity="0"/></linearGradient>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0A1220" stop-opacity="0"/><stop offset="1" stop-color="#0A1220" stop-opacity=".8"/></linearGradient>
<filter id="b2" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.4"/></filter><filter id="b20" x="-30%" y="-80%" width="160%" height="260%"><feGaussianBlur stdDeviation="26 7"/></filter>
</defs>
<rect width="{W}" height="{H}" fill="url(#sky)"/>
<g filter="url(#b20)">''' + "".join('<ellipse cx="%d" cy="%d" rx="%d" ry="%d" fill="%s" opacity="%.2f"/>' % (random.randint(-50, 1650), y, random.randint(120, 420), random.randint(3, 13), c, o) for y, c, o in [(random.randint(150, 330), "#7F8CA3", random.uniform(.12, .3)) for _ in range(13)]+[(random.randint(340, 560), "#F0C48A", random.uniform(.15, .5)) for _ in range(22)]) + f'''</g>
<rect width="{W}" height="{H}" fill="url(#sun)"/><circle cx="1010" cy="612" r="25" fill="#FFF3D6" filter="url(#b2)"/>
<path d="{ridge(612, 62, 3)}" fill="#8E7D70" opacity=".75" filter="url(#b2)"/><rect y="560" width="{W}" height="120" fill="url(#mist)"/>
<path d="{ridge(640, 40, 8)}" fill="#5D5B62" opacity=".9"/><rect y="600" width="{W}" height="110" fill="url(#mist)" opacity=".7"/>
<path d="{ridge(664, 20, 21)}" fill="#343D4E"/><g fill="#FFDD9C">{lights}</g>
<g fill="none" stroke="#1C2536" stroke-linejoin="round">''' + "".join('<path d="%s" stroke-width="%.2f"/>' % (d, w) for d, w in wires) + '</g>'
for i in range(5, -1, -1):
    col = ["#0A111D", "#111A29", "#1A2333", "#262E3D", "#333947", "#414450"][i]
    S += '<path d="%s" fill="none" stroke="%s" stroke-width="%.2f" stroke-linejoin="round"/>' % (tw[i][0], col, max(.5, 3.1*T[i][2]/742))
    if i == 3: S += '<path d="%s" fill="#232C3B"/>' % ridge(692, 14, 33)
    if i == 1: S += '<path d="%s" fill="#131C2B"/>' % ridge(760, 24, 41)
S += f'<path d="{ridge(856, 20, 57)}" fill="#0A111D"/><rect y="560" width="{W}" height="340" fill="url(#shade)"/></svg>'
open(out+"/scene.svg", "w").write(S); open(out+"/wires.txt", "w").write("\n".join(flow))
