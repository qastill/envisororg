/* Projects: the slideshow and the detail dialog shared by index.html and portfolio.html.
   Project records live in experts.js. This file adds, by title, the footage, a one-sentence
   summary and the homepage groups. Footage is illustrative stock, credited in the footer. */
(function () {
  function esc(t) { var d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML.replace(/"/g, '&quot;'); }
  function dash(t) { return esc(t).replace(/(\d)-(\d)/g, '$1\u2013$2'); }

  // Homepage selection: group, then [title starts with, footage, summary]
  var GROUPS = [
    ['Islands & storage', [
      ['Diesel-to-Renewables Pre-Feasibility Study, Sabu', 'village', 'How solar PV and batteries could replace diesel power on the island of Sabu, from demand and sites to the business model.'],
      ['Diesel-to-Renewables Pre-Feasibility Study, Rote', 'island', 'Solar and battery options for the Rote and Ndao island grids, with a roadmap to move away from diesel.'],
      ['Hybrid PV 85 MWp + BESS 350 MWh', 'battery', 'Sizing, design and yield simulation for a solar plant with large-scale battery storage, plus support through the EPC tender.'],
      ['Project Encore', 'homes', 'Solar PV, batteries and major appliances run together as one virtual power plant, within limits set by simulating the network.']]],
    ['Solar power', [
      ['Floating PV 425 MWp', 'floating', 'Plant sizing, design and yield simulation for a large floating solar plant in Lampung.'],
      ['Ground-Mounted PV 65 MWp', 'solar', 'Design and yield simulation for a ground-mounted solar plant, with engineering support through to EPC selection.'],
      ['Rooftop PV 1 MWp', 'rooftop', 'Design and yield simulation for a megawatt-scale rooftop system at a commercial and industrial site, with tender support.'],
      ['100 GW Solar PV', 'install', 'Support for PLN\u2019s roadmap to bring 100 GW of solar power into the Indonesian grid.']]],
    ['Wind, water & heat', [
      ['Wind Farm 60 MW + BESS 13 MWh', 'wind', 'Grid interconnection study, electrical design and tender support for a wind farm with battery storage.'],
      ['Sulbagsel Hydropower Plant (PLTA) 1,400 MW', 'dam', 'Review of the feasibility study for a 1,400 MW hydropower plant: how it would run in the power system, and whether it makes financial sense.'],
      ['Kotamobagu Geothermal', 'geothermal', 'Review of the feasibility study for an 80 MW geothermal plant, covering both operation and finance.'],
      ['Sulbagut Biomass', 'palm', 'Review of the feasibility study for a 50 MW biomass plant, covering both operation and finance.']]],
    ['Grid & transport', [
      ['Sumatra-Java and Sumatra-Batam HVDC', 'towers', 'Planning and financing materials for high-voltage links between Sumatra, Java and Batam.'],
      ['Kalimantan 500 kV', 'grid', 'Feasibility, structuring and technical gap analysis for a 500 kV transmission backbone in Kalimantan.'],
      ['HDV Operational Behaviour', 'port', 'How heavy trucks really operate, and which substations could power the depots when freight goes electric.'],
      ['Power System Modelling for Nickel Smelter', 'smelter', 'How large smelters and variable renewables affect grid stability, and which equipment can keep it steady.']]],
    ['Transformers & metering', [
      ['MR OLTC Field Service', 'crew', 'Inspection, repair and retrofit of on-load tap changers, the moving part that keeps transformer voltage steady.'],
      ['Power Transformer FAT', 'bushing', 'High-voltage testing of power transformers, from factory acceptance to site acceptance, with the customer watching.'],
      ['MAGNETO', 'town', 'A ranking system that shows inspection teams where electricity theft is most likely, so the strongest cases are checked first.'],
      ['Outage Management System', 'pylon', 'A command centre with automatic dispatch for outages on the distribution network.']]],
    ['Energy efficiency', [
      ['Investment Grade Audits', 'panel', 'On-site measurements and financial analysis that show agro-processors which energy savings are worth the investment.'],
      ['Circular Economy in the Garment', 'sewing', 'Energy, materials, water and waste assessed in 10 garment factories, with action plans for each.'],
      ['Water Audits of Garment', 'water', 'Water use and wastewater treatment benchmarked in five garment factories, with recycling opportunities identified.'],
      ['Sustainable Biomass for the Garment', 'logs', 'How garment factories can source wood fuel responsibly, from plantation supply to boiler compatibility.']]],
    ['Policy & strategy', [
      ['Low-Emission Growth', 'jakarta', 'Policy and incentive advice for low-emission growth in Indonesia\u2019s energy and infrastructure sectors.'],
      ['Electricity Market Design', 'cebu', 'Policy studies on the spot, capacity, derivatives and retail electricity markets of the Philippines.'],
      ['Downstream Business Value Chain', 'tanks', 'Analysis of value-chain integration and market position across Pertamina\u2019s downstream business.'],
      ['Integrated Policy Review', 'rice', 'Research leadership for a UN-funded review that connects food systems, energy and rural development.']]]
  ];

  // Footage for the other projects, one clip each: [title starts with, footage]. A title that
  // appears twice uses its rows in turn.
  var FOOTAGE = [
    ['Floating PV 130 MWp + 10', 'reservoir'], ['Floating PV 130 MWp', 'valley'], ['Floating PV 348', 'lagoon'], ['Floating PV 114', 'lake'], ['Floating PV 135', 'basin'],
    ['Floating PV 37', 'panels'], ['Floating PV 60', 'dusk'], ['Floating PV 125', 'riverside'], ['Floating PV 16', 'panels2'], ['Ground-Mounted PV 16 MWp', 'solar3'],
    ['Sulbagsel Solar Power Plant (PLTS) 50', 'solar2'], ['Sulbagsel Solar Power Plant (PLTS) 73', 'solar4'], ['Sulbagut Solar Power Plant (PLTS) 32', 'solar5'],
    ['Sulbagsel Solar Power Plant (PLTS) 168', 'solar6'], ['Ground-Mounted PV 50', 'solar7'], ['Ground-Mounted PV 70', 'solar8'], ['Ground-Mounted PV 2 MWp', 'solar9'],
    ['Ground-Mounted PV 20', 'solar10'], ['Rooftop PV 100', 'rooftop2'], ['Cluster-Based', 'hamlet'], ['Hybrid PV 77', 'plain'], ['BESS Initial', 'racks'], ['Hybrid PV 12.8', 'coast'],
    ['Hybrid PV 6.7', 'atoll'], ['System Performance', 'boats'], ['Hybrid System Model', 'laptops'], ['Pre-Feasibility Study of 1 GW', 'windsolar'], ['Hybrid Microgrid', 'sea'],
    ['Nusa Penida', 'cliffs'], ['Hybrid PV 100', 'savanna'], ['Hybrid PV 1.2', 'shed'], ['3 Wind Farm', 'wind3'], ['Sulbagut Wind', 'wind2'], ['Sulbagsel Wind', 'wind4'],
    ['Wind Farm 55', 'wind5'], ['Wind Farm 66', 'ridge'], ['Sulbagsel Hydropower Plant (PLTA) 500', 'spillway'], ['Sulbagsel Hydropower Plant (PLTA) 400', 'dam2'],
    ['Sulbagsel Hydropower Plant (PLTA) 600', 'dam3'], ['Mini Hydro 14', 'weir'], ['Mini Hydro 4', 'rapids'], ['Mini Hydro 4', 'hillside'], ['Permian', 'nightplant'],
    ['Sulbagut Geothermal Power Plant (PLTP) 30', 'geyser'], ['Sulbagut Geothermal Power Plant (PLTP) 40', 'steam'], ['Baubau', 'plant'], ['Geothermal Working', 'crater'],
    ['Geothermal Well', 'wellhead'], ['Fuel Terminal', 'tanker'], ['RUPTL', 'corridor'], ['Master Plan', 'station'], ['Energy Transition Management', 'highland'],
    ['Sumatra and Kalimantan', 'lines'], ['ASEAN', 'citynight'], ['Energy Transaction', 'poles'], ['Small Modular', 'cooling'], ['Western Region', 'transformer'],
    ['Bali Distribution', 'terraces2'], ['AQORTA', 'telecom'], ['Huaming', 'yard'], ['Transformer Factory Audit', 'factory'], ['Energy Audit and ESCO', 'engineers'], ['SWITCH', 'garment'],
    ['Clean Energy', 'refinery'], ['ESG', 'charts'], ['Electric Cooperative', 'bay'], ['Legislative', 'team'], ['Climate Funding', 'terraces'], ['Sustainable Endowment', 'forest'],
    ['Causer-Pays', 'sunset'], ['Pertamina Downstream', 'tankersea'], ['Subholding', 'table'], ['Corporate Planning', 'planning']];

  // Practice areas in the order the Projects page shows them
  var CATS = [['Floating PV', 'Floating solar'], ['Solar PV', 'Solar'], ['Hybrid & BESS', 'Hybrid & storage'], ['Wind', 'Wind'], ['Hydro', 'Hydro'], ['Geothermal & O&G', 'Geothermal, oil & gas'], ['Bioenergy', 'Bioenergy'],
    ['Grid, Metering & Analytics', 'Grid & metering'], ['Transformer & OLTC', 'Transformers'], ['Energy Efficiency & Audit', 'Energy efficiency'], ['Policy, Regulation & ESG', 'Policy & ESG'], ['Strategy & Transformation', 'Strategy']];

  function cat(p) {
    if (p.cat) return p.cat;
    var t = p.t;
    if (/Floating PV/i.test(t)) return 'Floating PV';
    if (/Hybrid|BESS Initial/i.test(t)) return 'Hybrid & BESS';
    if (/Wind/i.test(t)) return 'Wind';
    if (/Hydro/i.test(t)) return 'Hydro';
    if (/Transformer/i.test(t)) return 'Transformer & OLTC';
    return 'Solar PV';
  }
  function year(p) { var m = String(p.y).match(/\d{4}/); return m ? +m[0] : 0; }
  function find(rows, t) { for (var i = 0; i < rows.length; i++) if (t.indexOf(rows[i][0]) === 0) return rows[i]; }
  function summary(p) {
    var m = p.t.match(/([\d,]+) MW \u2014 Feasibility Study Evaluation/), k = p.t.match(/Hydropower|Geothermal|Gas Engine|Solar|Wind|Biomass/);
    if (m && k) return 'Review of the feasibility study for a ' + m[1] + ' MW ' + k[0].toLowerCase() + (k[0] === 'Hydropower' ? '' : ' power') + ' plant, covering how it would run in the power system and whether it makes financial sense.';
    return (p.scope || [p.d]).slice(0, 2).join(' ');
  }
  function size(p) {
    var o = [];
    if (p.pv) o.push((p.pv < 1 ? Math.round(p.pv * 1000) + ' kWp' : p.pv + ' MWp') + ' solar');
    if (p.mw) o.push(p.mw.toLocaleString('en') + ' MW ' + (/Wind/i.test(p.t) ? 'wind' : 'hydro'));
    if (p.bess) o.push(p.bess + ' MWh storage');
    if (!o.length) { var m = p.t.match(/([\d,.]+ (?:MW|GW))\b/); if (m) o.push(m[1]); }
    return o.join(', ');
  }

  var picks = [];
  GROUPS.forEach(function (g) { g[1].forEach(function (r) { picks.push(r); }); });
  var all = [], left = FOOTAGE.slice();
  EXPERT_ORDER.forEach(function (id) {
    (EXPERTS[id].projects || []).forEach(function (p) {
      var c = cat(p), s = find(picks, p.t), b = s || find(left, p.t);
      if (b && !s) left.splice(left.indexOf(b), 1);
      all.push({ p: p, c: c, pick: !!s, team: p.team || [[id, p.role]], d: s ? s[2] : summary(p), v: b ? b[1] : 'grid' });
    });
  });
  function byTitle(t) { return all.filter(function (r) { return r.p.t.indexOf(t) === 0; })[0]; }

  var selected = GROUPS.map(function (g) { return { name: g[0], items: g[1].map(function (r) { return byTitle(r[0]); }).filter(Boolean) }; });
  var categories = CATS.map(function (c) {
    return { id: c[0], name: c[1], items: all.filter(function (r) { return r.c === c[0]; }).sort(function (a, b) { return b.pick - a.pick || year(b.p) - year(a.p); }) };
  }).filter(function (g) { return g.items.length; });

  // One project per field at a time, so neighbours look different. Every field gets a slide in the
  // first round; after that the field with the largest share left goes next, and the three solar
  // fields never follow each other.
  var mixed = (function () {
    var q = ['Floating PV', 'Grid, Metering & Analytics', 'Geothermal & O&G', 'Policy, Regulation & ESG', 'Wind', 'Energy Efficiency & Audit', 'Solar PV', 'Transformer & OLTC', 'Hydro', 'Strategy & Transformation', 'Hybrid & BESS', 'Bioenergy']
      .map(function (id) { var g = categories.filter(function (c) { return c.id === id; })[0]; return { name: g.name, items: g.items.slice(), n: g.items.length, sun: /PV|BESS/.test(id) }; });
    var out = [], last;
    q.forEach(function (g) { out.push({ r: g.items.shift(), field: g.name }); last = g; });
    while (out.length < all.length) {
      var open = q.filter(function (g) { return g.items.length && g !== last && !(g.sun && last.sun); });
      if (!open.length) open = q.filter(function (g) { return g.items.length; });
      last = open.reduce(function (a, b) { return b.items.length / b.n > a.items.length / a.n ? b : a; });
      out.push({ r: last.items.shift(), field: last.name });
    }
    return out;
  })();

  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches, small = innerWidth < 800;
  var lean = calm || !!(navigator.connection && navigator.connection.saveData);
  function still(k, t) { return 'assets/projects/' + k + (t ? '-t' : '') + '.webp'; }
  function clip(k) { return 'assets/projects/' + k + (small ? '-s' : '') + '.mp4'; }
  function run(v) { var q = v.play(); if (q) q.catch(function () {}); }

  /* ---------- Detail dialog ---------- */
  var GLOSS = [
    [/yield simulation/i, 'Plant sizing and yield', 'Choosing capacity and equipment, laying out the plant and simulating its output to estimate annual production.'],
    [/interconnection (study|assessment)|grid connection|grid assessment/i, 'Grid connection', 'Checking power flow, faults, voltage and frequency, and the line or substation upgrades needed to connect.'],
    [/grid impact/i, 'Grid impact', 'How the plant affects the surrounding network in normal operation and when something fails.'],
    [/bidding tender|EPC tender/i, 'Tender and contractor selection', 'Writing the technical specification and scope, then evaluating the bids.'],
    [/Feasibility/i, 'Feasibility', 'Whether a project works technically and financially, before money is committed.'],
    [/hybrid (system )?model|hybrid power plant modelling|sizing tool/i, 'Hybrid modelling', 'How solar, batteries, wind and generators share the load to find a reliable mix at the lowest cost.'],
    [/BESS integration/i, 'Battery integration', 'Sizing storage and checking its effect on the distribution network before it connects.'],
    [/\baudits?\b/i, 'Audit', 'Baselines and on-site measurements that turn into savings worth investing in.'],
    [/tap.changer|OLTC/i, 'On-load tap changers', 'Inspection, maintenance, retrofit and training for the part that regulates transformer voltage.'],
    [/high-voltage testing|impulse/i, 'Transformer testing', 'Electrical, thermal and diagnostic tests that prove a transformer is fit for service.'],
    [/expansion planning|RUPTL|master plan/i, 'System planning', 'Long-term plans for power plants and transmission lines as demand grows.'],
    [/policy|regulat|market design/i, 'Policy and regulation', 'Evidence-based advice on rules, markets and incentives for decision makers.']];
  var dlg, onDlg = function () {};
  function row(k, v) { return v ? '<dt>' + k + '</dt><dd>' + dash(v) + '</dd>' : ''; }
  function face(e) { return e.img ? '<img loading="lazy" src="' + esc(e.img) + '" alt="" width="640" height="640">' : esc(e.ini || ''); }
  function fill(list, i, team) {
    var r = list[i], p = r.p, txt = (p.scope || [p.d]).join(' ') + ' ' + p.t;
    var inv = GLOSS.filter(function (g) { return g[0].test(txt); }).slice(0, 3);
    dlg.innerHTML = '<button class="cl" type="button" aria-label="Close project">&times;</button><div class="im"><img src="' + still(r.v) + '" alt="">' + (lean ? '' : '<video src="' + clip(r.v) + '" muted loop playsinline aria-hidden="true" tabindex="-1"></video>') + '</div>'
      + '<div class="bd" tabindex="0"><span class="yr">' + esc(r.c) + '</span><h2 id="dt">' + esc(p.t) + '</h2>' + (r.pick ? '<p class="ld">' + esc(r.d) + '</p>' : '')
      + '<dl>' + row('Client', p.client) + row('Location', p.loc) + row('Period', p.y) + row('Capacity', size(p)) + row('Technology', (p.tech || []).join(', ')) + row('Organisation', p.org) + (team ? '' : row('Our role', p.role)) + '</dl>'
      + '<h3>Scope of work</h3><ul class="sco">' + (p.scope || [p.d]).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'
      + (inv.length ? '<h3>What this involved</h3><dl class="inv">' + inv.map(function (g) { return '<dt>' + g[1] + '</dt><dd>' + g[2] + '</dd>'; }).join('') + '</dl>' : '')
      + (team ? '<h3>Carried out by</h3><div class="tm">' + r.team.map(function (m) { var e = EXPERTS[m[0]]; return '<a href="expert.html?id=' + m[0] + '"><i>' + face(e) + '</i><span><b>' + esc(e.short) + '</b>' + esc(m[1] || e.card) + '</span></a>'; }).join('') + '</div>'
        : '<p class="nt">Carried out by Envisor\u2019s experts in their professional roles, including with current and previous employers and as independent consultants.</p>')
      + (list.length > 1 ? '<div class="sw"><button type="button" data-d="-1">Previous</button><span>' + (i + 1) + ' of ' + list.length + '</span><button type="button" data-d="1">Next</button></div>' : '') + '</div>';
    var v = dlg.querySelector('video'); if (v) { v.muted = true; run(v); }
    dlg.scrollTop = 0;
    dlg.at = [list, i, team];
  }
  function open(list, i, team) {
    if (!dlg) {
      dlg = document.createElement('dialog'); dlg.className = 'dlg'; dlg.setAttribute('aria-labelledby', 'dt'); document.body.appendChild(dlg);
      dlg.addEventListener('close', function () { var v = dlg.querySelector('video'); if (v) v.pause(); document.documentElement.style.overflow = ''; onDlg(false); });
      dlg.addEventListener('click', function (e) {
        if (e.target === dlg || e.target.closest('.cl')) return dlg.close();
        var b = e.target.closest('[data-d]'); if (!b) return;
        var a = dlg.at, d = +b.getAttribute('data-d'); fill(a[0], (a[1] + d + a[0].length) % a[0].length, a[2]);
        dlg.querySelector('[data-d="' + d + '"]').focus({ preventScroll: true }); dlg.querySelector('.bd').scrollTop = 0; dlg.scrollTop = 0;
      });
    }
    fill(list, i, team); onDlg(true); dlg.showModal(); document.documentElement.style.overflow = 'hidden';
  }

  /* ---------- Slideshow: one project at a time over its footage ----------
     groups: [{name, items}] shows the names on top as buttons.
     opt.mixed: rows of {r, field} play as one run, without the buttons. */
  function slides(box, groups, opt) {
    var flat = [], mix = opt.mixed, round = 12;
    if (mix) for (groups = []; groups.length * round < mix.length;) groups.push({ items: mix.slice(groups.length * round, (groups.length + 1) * round).map(function (m) { return m.r; }) });
    groups.forEach(function (g, n) { g.items.forEach(function (r, i) { flat.push({ r: r, g: n, i: i }); }); });
    var I = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
    box.innerHTML = (mix ? '' : '<div class="chips" role="group" aria-label="Project categories">' + groups.map(function (g, n) { return '<button type="button" data-g="' + n + '">' + esc(g.name) + ' <small>' + g.items.length + '</small></button>'; }).join('') + '</div>')
      + '<div class="sld" role="group" aria-roledescription="carousel" aria-label="Projects"><div class="vs"><video muted playsinline loop aria-hidden="true" tabindex="-1"></video><video muted playsinline loop aria-hidden="true" tabindex="-1"></video></div>'
      + '<div class="tx"></div><div class="ctl"><div class="bars"></div><span class="cn"></span><div class="ar">'
      + '<button type="button" class="pp" aria-label="Pause slides"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path class="i-pause" d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z"/><path class="i-play" d="M8 5l11 7-11 7z"/></svg></button>'
      + '<button type="button" data-s="-1" aria-label="Previous project">' + I('M15 5l-7 7 7 7') + '</button><button type="button" data-s="1" aria-label="Next project">' + I('M9 5l7 7-7 7') + '</button></div></div></div>';
    var q = function (s) { return box.querySelector(s); }, sld = q('.sld'), tx = q('.tx'), bars = q('.bars'), cn = q('.cn'), chips = q('.chips'), vs = sld.querySelectorAll('video');
    var cur = -1, top = 0, holds = { off: true }, stop = calm, ahead;

    function set(v, k) { if (v.k === k) return; v.k = k; v.poster = still(k); if (lean) { v.removeAttribute('src'); return; } v.src = clip(k); }
    function go() { if (!lean) { if (stop || holds.off || holds.dlg) vs[top].pause(); else run(vs[top]); } }
    function to(n) {
      n = (n + flat.length) % flat.length; if (n === cur) return;
      var s = flat[n], g = groups[s.g], r = s.r, p = r.p, fresh = cur < 0 || flat[cur].g !== s.g; cur = n;
      if (vs[top].k !== r.v) { top = 1 - top; set(vs[top], r.v); if (!lean && vs[top].readyState) vs[top].currentTime = 0; vs[top].classList.add('on'); vs[1 - top].classList.remove('on'); }
      go();
      clearTimeout(ahead); ahead = setTimeout(function () { vs[1 - top].pause(); if (!holds.off) set(vs[1 - top], flat[(cur + 1) % flat.length].r.v); }, 1300);
      tx.innerHTML = '<div class="tl"><p class="mt">' + (mix ? '<b>' + esc(mix[cur].field) + '</b>' : '') + dash(p.loc) + ', ' + dash(p.y) + '</p><h3>' + esc(p.t) + '</h3><p>' + esc(r.d) + '</p><button type="button" class="btn btn-o" data-o aria-haspopup="dialog">View details</button></div>'
        + (opt.facts ? '<dl>' + row('Client', p.client) + row('Capacity', size(p)) + row('Technology', (p.tech || []).slice(0, 4).join(', ')) + row('Our role', p.role) + '</dl>' : '');
      if (fresh) {
        bars.innerHTML = g.items.map(function (x, i) { return '<button type="button" data-n="' + i + '" aria-label="' + esc(x.p.t) + '"><span><i></i></span></button>'; }).join('');
        if (chips) [].forEach.call(chips.children, function (c, i) { c.setAttribute('aria-pressed', i === s.g); });
        var c = chips && chips.children[s.g]; if (c) chips.scrollTo({ left: c.offsetLeft - parseFloat(getComputedStyle(chips).paddingLeft), behavior: calm ? 'auto' : 'smooth' });
      }
      [].forEach.call(bars.children, function (b, i) { b.className = i < s.i ? 'done' : i === s.i ? 'on' : ''; if (i === s.i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      cn.textContent = mix ? (cur + 1) + ' / ' + flat.length : (s.i + 1) + ' / ' + g.items.length;
    }
    function first(g) { for (var i = 0; i < flat.length; i++) if (flat[i].g === g) return i; }
    function hold(k, v) { holds[k] = v; sld.classList.toggle('hold', Object.keys(holds).some(function (x) { return holds[x]; })); go(); }
    function pause(v) { stop = v; sld.classList.toggle('still', v); q('.pp').setAttribute('aria-label', v ? 'Play slides' : 'Pause slides'); go(); }

    // Autoplay follows the progress bar. It waits while someone is reading (pointer on the text,
    // keyboard focus, open dialog) and while the slides are off screen.
    bars.addEventListener('animationend', function () { to(cur + 1); });
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-g')) { to(first(+b.getAttribute('data-g'))); }
      else if (b.hasAttribute('data-n')) to(first(flat[cur].g) + +b.getAttribute('data-n'));
      else if (b.hasAttribute('data-s')) to(cur + +b.getAttribute('data-s'));
      else if (b.hasAttribute('data-o')) { onDlg = function (v) { hold('dlg', v); if (!v) { hold('foc', false); hold('ptr', false); } }; if (mix) open(mix.map(function (m) { return m.r; }), cur, opt.team); else open(groups[flat[cur].g].items, flat[cur].i, opt.team); }
      else if (b.classList.contains('pp')) pause(!stop);
    });
    tx.addEventListener('pointerover', function (e) { if (e.pointerType === 'mouse') hold('ptr', !!e.target.closest('.tl,dl')); });
    tx.addEventListener('pointerleave', function () { hold('ptr', false); });
    sld.addEventListener('focusin', function (e) { hold('foc', e.target.matches(':focus-visible')); });
    sld.addEventListener('focusout', function () { hold('foc', false); });
    sld.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') to(cur + 1); else if (e.key === 'ArrowLeft') to(cur - 1); });
    var x0 = null;
    sld.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    sld.addEventListener('touchend', function (e) { if (x0 === null) return; var d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) to(cur + (d < 0 ? 1 : -1)); });
    new IntersectionObserver(function (e) { var on = e[e.length - 1].isIntersecting; if (on && cur < 0) to(0); hold('off', !on); }, { threshold: .25 }).observe(sld);
    sld.classList.add('hold'); if (calm) pause(true);
  }

  window.Projects = { all: all, selected: selected, categories: categories, mixed: mixed, slides: slides, open: open, still: still, size: size, esc: esc, dash: dash };
})();
