// Builds the static basemaps used by company-profile.html (assets/map-sea.svg, assets/map-world.svg)
// and prints the Mercator parameters the page uses to place project markers.
// One-off: npm i d3-geo@3 topojson-client@3 world-atlas@2 (in any folder), then
//   NODE_PATH=<that folder>/node_modules node tools/build-profile-maps.js
const fs = require('fs'), path = require('path');
const d3 = require('d3-geo'), topo = require('topojson-client');
const out = path.resolve(__dirname, '..', 'assets');
function build(file, world, W, H, bbox, hi, opts) {
  const countries = topo.feature(world, world.objects.countries);
  let proj;
  if (opts.manual) proj = d3.geoMercator().rotate(opts.manual.rotate).scale(opts.manual.k).translate([opts.manual.tx, opts.manual.ty]);
  else proj = d3.geoMercator().fitExtent([[0, 0], [W, H]], { type: 'MultiPoint', coordinates: [[bbox[0], bbox[1]], [bbox[2], bbox[3]]] });
  const pathGen = d3.geoPath(proj).digits(1);
  let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${opts.sea}"/>`;
  for (const f of countries.features) {
    const d = pathGen(f); if (!d) continue;
    const b = pathGen.bounds(f); if (b[1][0] < 0 || b[0][0] > W || b[1][1] < 0 || b[0][1] > H) continue;
    const on = hi.includes(f.properties.name);
    svg += `<path d="${d}" fill="${on ? opts.hi : opts.land}" stroke="${opts.stroke}" stroke-width="${opts.sw}"/>`;
  }
  svg += '</svg>';
  fs.writeFileSync(path.join(out, file), svg);
  console.log(file, Math.round(svg.length / 1024) + 'KB', JSON.stringify({ k: +proj.scale().toFixed(3), tx: +proj.translate()[0].toFixed(2), ty: +proj.translate()[1].toFixed(2), rot: proj.rotate()[0] }));
}
const w50 = require('world-atlas/countries-50m.json'), w110 = require('world-atlas/countries-110m.json');
build('map-sea.svg', w50, 1000, 560, [92, -12, 142, 22], ['Indonesia', 'Malaysia', 'Philippines', 'Cambodia'],
  { sea: '#F7F3EA', land: '#E4DCCB', hi: '#D8C69C', stroke: '#FBF8F2', sw: 0.8 });
build('map-world.svg', w110, 1000, 460, null,
  ['Indonesia', 'Malaysia', 'Philippines', 'Cambodia', 'Australia', 'Taiwan', 'China', 'New Zealand', 'United States of America', 'Switzerland'],
  { sea: '#16233A', land: '#2A3A55', hi: '#C5A15A', stroke: '#16233A', sw: 0.5, manual: { rotate: [-10, 0], k: 159.155, tx: 500, ty: 296 } });
