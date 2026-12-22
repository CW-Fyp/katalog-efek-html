// Tukar data OpenStreetMap (jawapan JSON Overpass) kepada peta Gerak. Tiada DOM.
const OSM = (() => {
  const URL_API = 'https://overpass-api.de/api/interpreter';
  const JALAN = 'motorway|trunk|primary|secondary|tertiary|unclassified|residential|living_street|service|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link';
  const query = (lat, lon, r) => `[out:json][timeout:60];(way["highway"~"^(${JALAN})$"](around:${r},${lat},${lon});way["building"](around:${r},${lat},${lon});way["natural"="water"](around:${r},${lat},${lon});node["place"~"^(suburb|neighbourhood|village|quarter)$"](around:${r},${lat},${lon}););out body geom;`;

  // pusat = {lat, lon, r}; tanpa pusat (fail dimuat naik) dikira daripada data. Jejari = 120 unit peta.
  function baca(json, pusat) {
    const els = Array.isArray(json?.elements) ? json.elements : [];
    const semua = els.flatMap(e => e.geometry || []);
    if (!semua.length) throw new Error('Fail itu tiada jalan. Pastikan ia hasil Overpass dengan "out geom".');
    if (!pusat) {
      let a = 90, b = -90, c = 180, d = -180;
      for (const g of semua) { a = Math.min(a, g.lat); b = Math.max(b, g.lat); c = Math.min(c, g.lon); d = Math.max(d, g.lon); }
      pusat = { lat: (a + b) / 2, lon: (c + d) / 2, r: Math.max(300, (b - a) * 110540 / 2, (d - c) * 111320 * Math.cos((a + b) / 2 * Math.PI / 180) / 2) };
    }
    const skala = 120 / pusat.r, kx = 111320 * Math.cos(pusat.lat * Math.PI / 180) * skala, kz = 110540 * skala;
    const xy = g => [+((g.lon - pusat.lon) * kx).toFixed(1), +((pusat.lat - g.lat) * kz).toFixed(1)];
    const out = { roads: [], buildings: [], water: [], areas: [] };
    for (const e of els) {
      const t = e.tags || {};
      if (e.type === 'node' && t.place && t.name) { const [x, z] = xy(e); out.areas.push({ nama: t.name, x, z }); continue; }
      if (e.type !== 'way' || !e.geometry || e.geometry.length < 2) continue;
      const p = e.geometry.flatMap(xy);
      if (t.highway) out.roads.push(p);
      else if (t.building && p.length >= 8) out.buildings.push({ p: p.slice(0, -2), h: +Math.min(30, (parseFloat(t.height) || (parseFloat(t['building:levels']) || 2) * 3.2) * Math.max(skala, .12)).toFixed(1) });
      else if (t.natural === 'water' && p.length >= 8) out.water.push(p.slice(0, -2));
    }
    out.buildings.length = Math.min(out.buildings.length, 6000);
    if (!out.roads.length) throw new Error('Tiada jalan dijumpai di kawasan itu.');
    return out;
  }

  async function muat(lat, lon, r) {
    const res = await fetch(URL_API, { method: 'POST', body: new URLSearchParams({ data: query(lat, lon, r) }) });
    if (!res.ok) throw new Error(`OpenStreetMap menjawab ${res.status}. Cuba sebentar lagi.`);
    return baca(await res.json(), { lat, lon, r });
  }
  return { query, baca, muat };
})();
