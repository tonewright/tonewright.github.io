// Smooth only anchored vertices touching the simulation boundary at the ankle.
// Keep UV duplicates together. Only the fixed trim moves, never the solver bindings.
function refine(encoded) {
  const mesh = Buffer.from(encoded, "base64");
  const count = mesh.readUInt32LE(0), faces = mesh.readUInt32LE(4);
  if (mesh.length !== 8 + count*24 + faces*12) throw Error("Unexpected render mesh");
  const p = new Float32Array(mesh.buffer, mesh.byteOffset+8, 3*count);
  const triangles = new Uint32Array(mesh.buffer, mesh.byteOffset+8+20*count, 3*faces);
  const binding = new Uint32Array(mesh.buffer, mesh.byteOffset+8+20*count+12*faces, count);
  const points = new Map(), nodes = [];
  for (let i=0; i<count; i++) {
    const xyz = Array.from(p.subarray(3*i, 3*i+3)), key = xyz.join(",");
    if (!points.has(key)) points.set(key, {xyz, fixed:true, links:new Set()});
    const v = points.get(key);
    v.fixed &&= binding[i] === 0xffffffff;
    nodes.push(v);
  }
  for (let i=0; i<triangles.length; i+=3) {
    for (let j=0; j<3; j++) {
      const a = nodes[triangles[i+j]], b = nodes[triangles[i+(j+1)%3]];
      if (a !== b) { a.links.add(b); b.links.add(a); }
    }
  }
  const rim = [...points.values()].filter(v => v.fixed && [...v.links].some(n => !n.fixed));
  // This is an asset adjustment for the released pair only. Recheck on mesh updates.
  if (rim.length !== 49 || rim.some(v => v.xyz[2] < .233 || v.xyz[2] > .240))
    throw Error("Review the ankle fit for this specimen");
  const band = new Set(rim);
  for (let k = 0; k < 2; k++) {
    for (const v of [...band]) for (const w of v.links) if (w.fixed) band.add(w);
  }
  // Inverse distance weighting limits the influence of the long edges above the trim.
  // Limit total displacement from the authored surface to 0.65 mm.
  for(const v of band) v.start=v.xyz;
  for(let pass=0;pass<3;pass++){
    for (const v of band) {
      const sum=[0,0,0];
      let total=0;
      for (const w of v.links) {
        const d=w.xyz.map((x,j)=>x-v.xyz[j]);
        const weight=1/Math.max(.0001,Math.hypot(...d));
        for(let i=0;i<3;i++)sum[i]+=weight*d[i];
        total+=weight;
      }
      const d=v.xyz.map((x,j)=>x+.55*sum[j]/total-v.start[j]);
      const t=Math.min(1,.00065/(Math.hypot(...d)||1));
      v.next=v.start.map((x,j)=>x+t*d[j]);
    }
    for (const v of band) v.xyz=v.next;
  }
  const before = p.slice();
  nodes.forEach((v, i) => { if (band.has(v)) p.set(v.xyz, i * 3); });
  for (let i = 0; i < triangles.length; i += 3) {
    const [a, b, c] = triangles.subarray(i, i + 3);
    if (![a, b, c].some(j => band.has(nodes[j]))) continue;
    const prev = normal(before, a, b, c);
    const next = normal(p, a, b, c);
    if (prev.reduce((dot, x, j) => dot + x * next[j], 0) <= 0)
      throw Error("Ankle refinement flipped or collapsed a triangle");
  }
  return mesh.toString("base64");
}

function normal(points, a, b, c) {
  const edge = index => [0, 1, 2].map(j => points[3 * index + j] - points[3 * a + j]);
  const [x, y, z] = edge(b), [u, v, w] = edge(c);
  return [y*w - z*v, z*u - x*w, x*v - y*u];
}

export function finishAnkles(html) {
  const surfaces = /"surfaces": (\["[A-Za-z0-9+/=]+", "[A-Za-z0-9+/=]+"\])/;
  const match = html.match(surfaces);
  if (!match) throw Error("Expected two surface bindings from Knit Studio 0.1.0");
  return html.replace(surfaces, () => '"surfaces": ' + JSON.stringify(JSON.parse(match[1]).map(refine)));
}
