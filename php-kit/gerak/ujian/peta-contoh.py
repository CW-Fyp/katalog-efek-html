# Jana data contoh berformat Overpass (BUKAN peta sebenar) untuk menguji import.
import json, math, random
random.seed(4)
LAT, LON = 3.0000, 101.5000
def g(x, y): return {'lat': round(LAT - y / 110540, 7), 'lon': round(LON + x / (111320 * math.cos(math.radians(LAT))), 7)}
N, S = 11, 220  # grid 11x11, jarak 220 m, dibengkokkan sikit
P = [[((i - N // 2) * S + 60 * math.sin(j * .7) + random.uniform(-25, 25), (j - N // 2) * S + 50 * math.sin(i * .6) + random.uniform(-25, 25)) for j in range(N)] for i in range(N)]
els = []
def way(pts, tags): els.append({'type': 'way', 'id': len(els) + 1, 'tags': tags, 'geometry': [g(*p) for p in pts]})
for i in range(N): way([P[i][j] for j in range(N)], {'highway': 'residential'})
for j in range(N): way([P[i][j] for i in range(N)], {'highway': 'tertiary' if j == 5 else 'residential'})
for i in range(N - 1):
    for j in range(N - 1):
        if (i, j) in ((7, 2), (7, 3), (8, 2), (8, 3)): continue
        cx = sum(P[a][b][0] for a in (i, i + 1) for b in (j, j + 1)) / 4; cy = sum(P[a][b][1] for a in (i, i + 1) for b in (j, j + 1)) / 4
        for dx in (-45, 45):
            for dy in (-45, 45):
                w, h, x, y = random.uniform(45, 70), random.uniform(40, 65), cx + dx, cy + dy
                way([(x - w/2, y - h/2), (x + w/2, y - h/2), (x + w/2, y + h/2), (x - w/2, y + h/2), (x - w/2, y - h/2)], {'building': 'yes', 'building:levels': str(random.choice([1, 2, 2, 3, 4, 8, 12]))})
way([(360, -720), (740, -700), (700, -340), (400, -380), (360, -720)], {'natural': 'water'})
for n, x, y in [('Taman Contoh Utara', -500, -600), ('Taman Contoh Timur', 600, 200), ('Kampung Contoh', -600, 500), ('Pekan Contoh', 0, 0)]:
    els.append({'type': 'node', 'id': len(els) + 1, 'tags': {'place': 'neighbourhood', 'name': n}, **g(x, y)})
json.dump({'elements': els}, open(__file__.rsplit('/', 1)[0] + '/peta-contoh.json', 'w'), separators=(',', ':'))
print(len(els), 'elemen')
