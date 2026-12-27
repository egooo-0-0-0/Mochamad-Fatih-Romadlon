import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';

/** Natural Earth outlines (public domain), drawn at build time so no map library reaches the browser. */
const load = (res: '10m' | '50m') =>
  JSON.parse(
    readFileSync(join(process.cwd(), `node_modules/world-atlas/countries-${res}.json`), 'utf8'),
  ) as Topology<{ countries: GeometryCollection<{ name: string }> }>;

const cache = new Map<string, ReturnType<typeof read>>();

function read(res: '10m' | '50m') {
  const topology = load(res);
  return feature(topology, topology.objects.countries).features.flatMap((country) => {
    const g = country.geometry;
    const polygons =
      g.type === 'Polygon' ? [g.coordinates] : g.type === 'MultiPolygon' ? g.coordinates : [];
    return polygons.map((rings) => ({ home: country.properties.name === 'Indonesia', ring: rings[0]! }));
  });
}

export interface Box {
  west: number;
  east: number;
  north: number;
  south: number;
}

/** Returns SVG path data for Indonesia and its neighbours inside the box. One degree is `scale` units. */
export function landPaths(box: Box, scale: number, res: '10m' | '50m') {
  if (!cache.has(res)) cache.set(res, read(res));
  const paths = { indonesia: '', neighbours: '' };
  for (const { home, ring } of cache.get(res)!) {
    const xs = ring.map((p) => p[0]!);
    const ys = ring.map((p) => p[1]!);
    if (Math.max(...xs) < box.west || Math.min(...xs) > box.east) continue;
    if (Math.max(...ys) < box.south || Math.min(...ys) > box.north) continue;
    let last = '';
    const points: string[] = [];
    for (const [lon, lat] of ring) {
      const x = Math.max(-40, Math.min((box.east - box.west) * scale + 40, (lon! - box.west) * scale));
      const y = Math.max(-40, Math.min((box.north - box.south) * scale + 40, (box.north - lat!) * scale));
      const point = `${x.toFixed(1)} ${y.toFixed(1)}`;
      if (point !== last) points.push(point);
      last = point;
    }
    if (points.length < 3) continue;
    paths[home ? 'indonesia' : 'neighbours'] += `M${points.join('L')}Z`;
  }
  return paths;
}
