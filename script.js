(() => {
  'use strict';

  /* ========================================================================
     Content Data (Zero AI filler — dry, sharp agency voice)
     ======================================================================== */
  const CASES = [
    {
      id: 'oakhurst',
      index: '01',
      year: '2025',
      client: 'Oakhurst Roasters',
      lead: 'Repositioning a 40-year-old Midwest coffee roaster to win national grocery endcaps without alienating regulars.',
      image: 'assets/oakhurst.jpg',
      alt: 'Matte cream and terracotta paper coffee bags beside a ceramic pour-over dripper',
      metrics: [
        { value: '+38%', label: 'Grocery velocity across 240 stores' },
        { value: '14 wks', label: 'Concept to press check' },
        { value: '3 chains', label: 'New regional grocers added' }
      ],
      problem: 'Oakhurst had loyal cafe buyers in Illinois and Wisconsin, but on a supermarket shelf their old gloss bags vanished behind newer VC-backed roasters. Buyers said the coffee tasted better — shoppers simply never picked it up.',
      approach: 'We moved off glossy film onto uncoated cream and terracotta paper with a blind-embossed mark. Instead of tasting-note poetry nobody reads at 7:30 a.m., we put roast weight, grind guidance, and roast date at eye level and backed rollout with commuter transit posters.',
      deliverables: ['Positioning', 'Identity refresh', 'Structural packaging', 'Press check', 'Endcap displays', 'OOH rollout']
    },
    {
      id: 'kestrel',
      index: '02',
      year: '2025',
      client: 'Kestrel Cycling',
      lead: 'Launching a steel commuter bike for people who ride in jeans and rain boots, not racing kits.',
      image: 'assets/kestrel.jpg',
      alt: 'Olive-charcoal steel commuter bicycle leaning against a weathered limestone wall',
      metrics: [
        { value: '11 days', label: 'To sell out first 4,200 frames' },
        { value: '4.1×', label: 'Direct launch return on media spend' },
        { value: '62%', label: 'First-time adult bike buyers' }
      ],
      problem: 'Most bike advertising obsesses over gram weights and aero tubes that mean nothing to someone trying to skip traffic on the way to work. Kestrel needed a launch that felt sturdy, plain-spoken, and mildly funny.',
      approach: 'We shot on 120mm film around regular errands: groceries strapped to the rack, wet fenders, bikes leaning outside bakeries. Transit posters ran near train platforms in Chicago, Minneapolis, and Amsterdam, driving to a page explaining fit in two sentences.',
      deliverables: ['Campaign concept', 'OOH & transit buy', 'Film & still shoot', 'Launch site', 'Paid social sprint']
    },
    {
      id: 'vermeer',
      index: '03',
      year: '2024',
      client: 'Vermeer Hardware',
      lead: 'Stripping back a dense Dutch architectural hardware catalog so architects could actually specify from it.',
      image: 'assets/vermeer.jpg',
      alt: 'Brushed brass and blackened bronze architectural door handles on pale limestone slabs',
      metrics: [
        { value: '2.4×', label: 'Inbound architectural spec requests' },
        { value: '410→168', label: 'Pages cut from print binder' },
        { value: '−32%', label: 'Sample box fulfillment errors' }
      ],
      problem: 'Vermeer builds remarkable machined brass and bronze door hardware, yet their catalog read like a plumbing parts manual from 1998. Studios were emailing screenshots just to ask for quotes.',
      approach: 'We re-photographed every finish in flat daylight on honed limestone so patina reads honestly on paper. Then we cut redundant SKUs, sorted the system by door type instead of factory code, and shipped a linen sample box architects keep on their desks.',
      deliverables: ['Brand architecture', 'Studio photography', 'Print monograph', 'Sample box', 'Spec templates']
    },
    {
      id: 'maren',
      index: '04',
      year: '2024',
      client: 'Maren Skincare',
      lead: 'Replacing pastel clinical sameness with dry wit, shorter copy, and unretouched daylight photography.',
      image: 'assets/maren.jpg',
      alt: 'Frosted amber dropper bottles and ceramic balm jar on raw slate stone',
      metrics: [
        { value: '$44→$27', label: 'Blended Meta & print CPA' },
        { value: '+29%', label: '90-day repeat order rate' },
        { value: '3.2×', label: 'Higher thumb-stop on static ads' }
      ],
      problem: 'Every competitor ran the exact same ad: white marble, dewy macro skin, three-line scientific disclaimer. CPA crept past $44 and creative fatigue hit inside ten days.',
      approach: 'We rebuilt paid social around plain, sharp headlines written like a smart friend talking over coffee. Quiet still-life ads ran alongside print inserts tucked inside independent magazines and apparel parcels.',
      deliverables: ['Paid social strategy', 'Ad creative sprints', 'Still-life direction', 'Print inserts', 'Checkout audit']
    },
    {
      id: 'calder',
      index: '05',
      year: '2023',
      client: 'Calder Audio',
      lead: 'Naming, identity, and pop-up listening rooms for a Detroit turntable maker entering home stereo.',
      image: 'assets/calder.jpg',
      alt: 'Walnut wood and brushed aluminum turntable playing vinyl on a low oak credenza',
      metrics: [
        { value: '61%', label: 'Q1 direct-to-consumer sell-through' },
        { value: '3,800', label: 'Visitors across four listening rooms' },
        { value: '$1,450', label: 'Average launch order value' }
      ],
      problem: 'Audiophile brands usually pick between intimidating oscilloscope specs or sterile luxury hype. Calder wanted a living-room instrument built to be repaired for thirty years.',
      approach: 'We named the brand after the foundry street it began on, etched a restrained mark into the brushed aluminum plate, and hosted four quiet weekend listening rooms with independent record shops instead of a loud launch party.',
      deliverables: ['Naming', 'Visual identity', 'Packaging & manual', 'Listening rooms', 'Launch film']
    },
    {
      id: 'northside',
      index: '06',
      year: '2023',
      client: 'Northside Provisions',
      lead: 'Turning a neighborhood butcher’s pantry line into a national holiday gifting staple.',
      image: 'assets/northside.jpg',
      alt: 'Pantry glass jars, tied butcher paper parcel, and vinegar bottle on a walnut table',
      metrics: [
        { value: '+$1.8M', label: 'Holiday revenue vs. prior season' },
        { value: '48,000', label: 'Direct mail catalogs dropped' },
        { value: '19%', label: 'Catalog-to-order conversion' }
      ],
      problem: 'Northside sold out of chili crunch and olive oil every Saturday in person, but online shoppers couldn’t tell why a $19 jar was worth shipping. Corporate gifting always arrived too late.',
      approach: 'We leaned into what already made the shop charming: brown butcher paper, cotton twine, plain stamped kraft labels, and handwritten recipe cards. A 16-page newsprint catalog dropped in mid-October and turned jar buyers into multi-box gifters.',
      deliverables: ['Packaging system', 'Print catalog', 'Direct mail', 'Gifting page', 'Food photography']
    }
  ];

  const CAPABILITIES = [
    {
      num: '01',
      title: 'Strategy & Positioning',
      time: '4–8 weeks',
      desc: 'Before anyone opens Illustrator or buys a billboard, we figure out why a buyer should pick you over the three other tabs they already have open.',
      items: ['Customer interviews', 'Shelf & category walk', 'Naming', 'Messaging rules']
    },
    {
      num: '02',
      title: 'Identity, Packaging & Print',
      time: '8–14 weeks',
      desc: 'Logos are the easy part. We design the physical and digital kit your brand lives inside — cartons, mailers, catalogs, and working templates.',
      items: ['Visual identity', 'Structural packaging', 'Press supervision', 'Practical guidebooks']
    },
    {
      num: '03',
      title: 'Campaigns & Production',
      time: '6–12 weeks',
      desc: 'Launches, subway posters, direct mail, short films, and studio photography. Lean crews hired directly so the budget shows up in the frame.',
      items: ['Concepting & copy', 'OOH & transit buys', '120mm / motion shoots', 'Launch kits']
    },
    {
      num: '04',
      title: 'Paid Media & Conversion',
      time: 'Quarterly',
      desc: 'Our creative team sits across the table from our media buyers. Pretty work gets seen, and growth ads stop trashing brand equity.',
      items: ['Meta & YouTube buying', 'Ad creative sprints', 'Landing pages', 'Revenue reporting']
    }
  ];

  const NOTES = {
    guidelines: {
      meta: 'Strategy · 5 min read · Oct 2026',
      title: 'Most brand guidelines die in a shared drive by February.',
      byline: 'By Claire Beaumont, Founding Partner',
      html: `
        <p>Every few months a new client sends us a 94-page brand book from their previous agency. Twelve pages on the founder’s spirit animal, a grid explaining the golden ratio of a rounded square, and zero examples of how to lay out a boring price sheet.</p>
        <p>Three months after launch, nobody opens the PDF. The marketing manager grabs an old slide deck, eyeballs a font close enough to what they remember, and moves on.</p>
        <blockquote>A brand system only works if the busiest person on your team can use it right on a Friday at 4:40 p.m.</blockquote>
        <p>When we wrap an identity project, we keep the guidebook short and show the unglamorous pieces first: a real invoice, a shipping box, a cold email, a shelf talker. People learn faster from finished examples than from geometry diagrams.</p>
      `
    },
    'paid-social': {
      meta: 'Media · 4 min read · Aug 2026',
      title: 'Why your paid social stopped pulling its weight last spring.',
      byline: 'By Nikhil Rao, Head of Media & Growth',
      html: `
        <p>Whenever acquisition costs climb, the first instinct is always technical: swap the attribution window, split the ad sets, hire a buyer who promises a smarter bidding structure. Nine times out of ten, the account settings are fine. The ads are just invisible.</p>
        <p>Scroll your own feed for thirty seconds and try to remember a single headline written by a consumer brand. Most sound like the exact same checklist: problem question, bold claim, discount countdown. People glaze right past them.</p>
        <blockquote>You cannot optimize your way out of an ad that gives a stranger no reason to stop thumbing.</blockquote>
        <p>On Maren, we didn’t touch the media structure for six weeks. We changed the photographs, cut the copy in half, and wrote headlines like a person speaking in plain daylight. Blended CPA dropped by seventeen dollars in one quarter.</p>
      `
    },
    'aisle-test': {
      meta: 'Packaging · 6 min read · May 2026',
      title: 'Design for the grocery aisle at six feet, not 400% zoom.',
      byline: 'By David Kowalski, Founding Partner',
      html: `
        <p>Packaging looks remarkably clever on a calibrated 27-inch monitor. Hairline rules, whisper-quiet foil stamps, tiny serif flavor notes in the corner. Then you put it on the third shelf of a brightly lit grocery aisle next to forty competing bags, and it turns into beige wallpaper.</p>
        <p>We still print full-size mockups on cheap paper, glue them onto real cartons, and take them into an actual supermarket before showing a single final render.</p>
        <blockquote>The first job of a package happens before anyone touches it: survive fluorescent light from six feet away.</blockquote>
        <p>Shoppers don’t inspect kerning while holding a basket. They check what the product is, whether it looks trustworthy, and the price tag. Everything charming earns its spot after those three beats are solved.</p>
      `
    }
  };

  /* ========================================================================
     Scroll Timeline & Critically Damped Spring Engine
     (Modeled directly on orchard-pie-scroll-pu20gu.html)
     ======================================================================== */
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const UNITS = 400;        // 0 -> 400 normalized timeline units
  const PXF = 11.5;         // design px of scroll per unit (crisp theatrical pace)
  const ACT_STOPS = [0, 100, 200, 300, 400];
  const OM = 7.4;           // spring natural frequency
  const VMAX = 220;         // velocity clamp so fast flicks feel silky, not teleported

  const $ = (id) => document.getElementById(id);
  const root = document.documentElement;
  const spacer = $('spacer');
  const bgLinen = $('bgLinen');
  const bgInk = $('bgInk');
  const heroObjWrap = $('heroObjWrap');
  const darkObjWrap = $('darkObjWrap');
  const actHero = $('actHero');
  const actCraft = $('actCraft');
  const proofCluster = $('proofCluster');
  const craftCopy = $('craftCopy');
  const actWork = $('actWork');
  const reelTrack = $('reelTrack');
  const workCounter = $('workCounter');
  const workBarFill = $('workBarFill');
  const actStudio = $('actStudio');
  const actFinale = $('actFinale');
  const finaleUi = $('finaleUi');
  const nav = $('nav');
  const rail = $('rail');
  const dots = [...rail.querySelectorAll('button')];
  const chevL = $('chevL');
  const chevR = $('chevR');
  const helpBtn = $('helpBtn');

  let W = 0, H = 0, mobile = false, u = 1, vu = 1;
  let cur = 0, vel = 0, last = performance.now(), need = true;

  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const seg = (t, a, b) => clamp01((t - a) / (b - a));
  const easeOut = (x) => 1 - Math.pow(1 - x, 3);
  const easeInOut = (x) => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  function layout() {
    H = innerHeight;
    W = root.clientWidth;
    mobile = !(W >= 820 && W / H >= 1.0);
    root.classList.toggle('m', mobile);
    u = Math.min(W / 1440, H / 900);
    vu = H / 900;
    root.style.setProperty('--u', u + 'px');
    root.style.setProperty('--nu', (W < 1100 && !mobile ? Math.min(W / 1440, H / 900) * 1.15 : u) + 'px');
    root.style.setProperty('--vh', H + 'px');
    root.style.setProperty('--s', Math.min(W / 390, H / 844, 1.55) + 'px');
    nav.classList.toggle('compact', !mobile && W < 1100);
    spacer.style.height = Math.round(H + UNITS * PXF * vu) + 'px';
    need = true;
  }

  function targetU() {
    return Math.max(0, Math.min(UNITS, (scrollY || root.scrollTop || 0) / (PXF * vu)));
  }

  function scrollToUnit(unit) {
    const y = Math.round(Math.max(0, Math.min(UNITS, unit)) * PXF * vu);
    window.scrollTo({ top: y, behavior: RM ? 'auto' : 'smooth' });
  }

  function getActiveAct(t) {
    if (t < 52) return 0;
    if (t < 152) return 1;
    if (t < 252) return 2;
    if (t < 352) return 3;
    return 4;
  }

  function apply(t) {
    const k = mobile ? vu : u;

    // ----------------------------------------------------------------------
    // ACT 1: HERO (0 -> 78 exit upward cleanly)
    // ----------------------------------------------------------------------
    const heroOut = easeInOut(seg(t, 0, 74));
    actHero.style.transform = `translate3d(0,${-heroOut * 560 * k}px,0)`;
    actHero.style.opacity = String(1 - seg(t, 24, 68));
    actHero.classList.toggle('is-interactive', t < 48);

    // Seamless foreground cutout rises & eases gently off-stage like Wildroot branch
    const objExit = easeInOut(seg(t, 0, 76));
    heroObjWrap.style.transform = `translate3d(0,${-objExit * 72 * vu * 10}px,0) scale(${1 + objExit * 0.1})`;
    heroObjWrap.style.opacity = String(1 - seg(t, 26, 72));

    // ----------------------------------------------------------------------
    // ACT 2: CRAFT / "It all sells together." (enters 36->92, exits 122->172)
    // ----------------------------------------------------------------------
    const craftIn = easeOut(seg(t, 34, 96));
    const craftOut = easeInOut(seg(t, 124, 174));
    const craftY = (1 - craftIn) * 620 * k - craftOut * 660 * k;
    actCraft.style.transform = `translate3d(0,${craftY}px,0)`;
    actCraft.style.opacity = String(seg(t, 36, 72) * (1 - seg(t, 134, 170)));
    actCraft.classList.toggle('is-interactive', t >= 58 && t <= 150);

    // Individual proof plates float with gentle parallax stagger & zero label collision
    const p1 = proofCluster.querySelector('.proof-1');
    const p2 = proofCluster.querySelector('.proof-2');
    const p3 = proofCluster.querySelector('.proof-3');
    const drift = (1 - craftIn) - craftOut;
    if (p1) p1.style.transform = `translate3d(0,${drift * 52 * k}px,0) rotate(${(-3.8 + craftIn * 1.2 - craftOut * 1.5).toFixed(2)}deg)`;
    if (p2) p2.style.transform = `translate3d(0,${drift * 88 * k}px,0) rotate(${(4.4 - craftIn * 1.4 + craftOut * 1.5).toFixed(2)}deg)`;
    if (p3) p3.style.transform = `translate3d(0,${drift * 110 * k}px,0) rotate(${(-1.8 + craftIn * 0.9).toFixed(2)}deg)`;
    craftCopy.style.transform = `translate3d(0,${(1 - craftIn) * 110 * k}px,0)`;

    // ----------------------------------------------------------------------
    // ACT 3: WORK FILMSTRIP (enters 154->186, pans horizontally 176->234, exits 242->280)
    // ----------------------------------------------------------------------
    const workIn = easeOut(seg(t, 152, 188));
    const workOut = easeInOut(seg(t, 242, 284));
    actWork.style.transform = `translate3d(0,${((1 - workIn) * 520 - workOut * 520) * k}px,0)`;
    actWork.style.opacity = String(seg(t, 154, 178) * (1 - seg(t, 246, 276)));
    actWork.classList.toggle('is-interactive', t >= 166 && t <= 258);

    const panProg = easeInOut(seg(t, 176, 234));
    const maxPan = Math.max(0, reelTrack.scrollWidth - W + 40);
    reelTrack.style.transform = `translate3d(${-panProg * maxPan}px,0,0)`;
    const activeCard = Math.min(CASES.length, Math.max(1, Math.round(panProg * (CASES.length - 1)) + 1));
    workCounter.textContent = `0${activeCard} — 0${CASES.length}`;
    workBarFill.style.transform = `scaleX(${(0.16 + panProg * 0.84).toFixed(3)})`;

    // ----------------------------------------------------------------------
    // ACT 4: RISING WARM LINEN CURTAIN + STUDIO & FIELD NOTES (254->296, exits 330->376)
    // ----------------------------------------------------------------------
    const linenIn = easeInOut(seg(t, 252, 296));
    const linenY = (1 - linenIn) * H;
    bgLinen.style.transform = `translate3d(0,${linenY}px,0)`;

    const studioOut = easeInOut(seg(t, 330, 376));
    actStudio.style.transform = `translate3d(0,${((1 - linenIn) * 480 - studioOut * 540) * k}px,0)`;
    actStudio.style.opacity = String(seg(t, 260, 286) * (1 - seg(t, 334, 370)));
    actStudio.classList.toggle('is-interactive', t >= 270 && t <= 348);

    // ----------------------------------------------------------------------
    // ACT 5: RISING ESPRESSO INK CURTAIN + AUTO-INVERTING CHROME (334->388)
    // ----------------------------------------------------------------------
    const inkIn = easeInOut(seg(t, 330, 386));
    const inkY = (1 - inkIn) * H;
    bgInk.style.transform = `translate3d(0,${inkY}px,0)`;

    // Seamless brass printing loupe floats up inside the dark curtain
    darkObjWrap.style.opacity = String(seg(t, 344, 382));
    darkObjWrap.style.transform = `translate3d(0,${(1 - inkIn) * 260 * vu}px,0)`;

    actFinale.style.transform = `translate3d(0,${(1 - inkIn) * H * 0.82}px,0)`;
    actFinale.style.opacity = String(seg(t, 340, 374));
    actFinale.classList.toggle('is-interactive', t >= 352);

    const uiLift = easeOut(seg(t, 356, 396));
    finaleUi.style.transform = `translate3d(0,${(1 - uiLift) * 80 * k}px,0)`;

    // Exact pixel-threshold chrome inversion (signature orchard-pie-scroll technique!)
    nav.classList.toggle('on-dark', inkY < 46);
    const rr = rail.getBoundingClientRect();
    rail.classList.toggle('on-dark', inkY < rr.top + rr.height / 2);
    const cy = H / 2;
    chevL.classList.toggle('on-dark', inkY < cy);
    chevR.classList.toggle('on-dark', inkY < cy);
    helpBtn.classList.toggle('on-dark', inkY < H - 40);

    // Active act indicators & chevron visibility
    const act = getActiveAct(t);
    dots.forEach((d, i) => d.classList.toggle('on', i === act));
    chevL.classList.toggle('hide', act === 0);
    chevR.classList.toggle('hide', act === ACT_STOPS.length - 1);

    // Morph ? -> ↑ in finale
    const isEnd = t >= 360;
    helpBtn.classList.toggle('up', isEnd);
    helpBtn.setAttribute('aria-label', isEnd ? 'Back to top' : 'Studio info');
  }

  function tick(now) {
    const dt = Math.min(0.08, Math.max(0, (now - last) / 1000));
    last = now;
    const t = targetU();
    const d = t - cur;

    if (RM) {
      cur = t;
      vel = 0;
    } else {
      const a = OM * OM * d - 2 * OM * vel;
      vel += a * dt;
      vel = Math.max(-VMAX, Math.min(VMAX, vel));
      cur += vel * dt;
      if (Math.abs(d) < 0.04 && Math.abs(vel) < 0.25) {
        cur = t;
        vel = 0;
      }
    }

    if (Math.abs(d) > 0.01 || Math.abs(vel) > 0 || need) {
      need = false;
      apply(cur);
    }
    requestAnimationFrame(tick);
  }

  /* ========================================================================
     Navigation, Chevrons & Help/Top controls
     ======================================================================== */
  const mnav = $('mnav');
  const menuBtn = $('menuBtn');

  function closeMobileNav() {
    mnav.classList.remove('open');
    mnav.setAttribute('aria-hidden', 'true');
    menuBtn.setAttribute('aria-expanded', 'false');
  }

  menuBtn.addEventListener('click', () => {
    const open = mnav.classList.toggle('open');
    mnav.setAttribute('aria-hidden', String(!open));
    menuBtn.setAttribute('aria-expanded', String(open));
  });

  document.querySelectorAll('[data-jump-act]').forEach((el) => {
    el.addEventListener('click', () => {
      closeMobileNav();
      scrollToUnit(ACT_STOPS[Number(el.dataset.jumpAct)] || 0);
    });
  });

  $('heroScrollBtn').addEventListener('click', () => scrollToUnit(200));

  chevL.addEventListener('click', () => {
    const act = getActiveAct(cur);
    scrollToUnit(ACT_STOPS[Math.max(0, act - 1)]);
  });

  chevR.addEventListener('click', () => {
    const act = getActiveAct(cur);
    scrollToUnit(ACT_STOPS[Math.min(ACT_STOPS.length - 1, act + 1)]);
  });

  helpBtn.addEventListener('click', () => {
    if (helpBtn.classList.contains('up')) {
      window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    } else {
      openDrawer($('infoDrawer'), helpBtn);
    }
  });

  /* ========================================================================
     Live Office Clocks (Chicago & Amsterdam)
     ======================================================================== */
  const chiFmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', hour12: false });
  const amsFmt = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Amsterdam', hour: '2-digit', minute: '2-digit', hour12: false });

  function updateClocks() {
    const now = new Date();
    document.querySelectorAll('[data-clock="chicago"]').forEach((el) => (el.textContent = chiFmt.format(now)));
    document.querySelectorAll('[data-clock="amsterdam"]').forEach((el) => (el.textContent = amsFmt.format(now)));
  }
  updateClocks();
  setInterval(updateClocks, 15000);

  /* ========================================================================
     Drawers System
     ======================================================================== */
  let lastFocused = null;
  let activeCaseIdx = 0;

  // Populate Capabilities Drawer once
  $('capList').innerHTML = CAPABILITIES.map(
    (c) => `
      <div class="cap-item">
        <div class="cap-item-top">
          <h3>${c.num}. ${c.title}</h3>
          <span class="mono-meta">${c.time}</span>
        </div>
        <p>${c.desc}</p>
        <ul>${c.items.map((it) => `<li>${it}</li>`).join('')}</ul>
      </div>`
  ).join('');

  function openDrawer(drawerEl, triggerEl) {
    closeMobileNav();
    lastFocused = triggerEl || null;
    drawerEl.hidden = false;
    document.body.classList.add('no-scroll');
    requestAnimationFrame(() => {
      drawerEl.classList.add('is-open');
      const sheet = drawerEl.querySelector('.drawer-sheet');
      if (sheet) sheet.focus();
    });
  }

  function closeDrawer(drawerEl) {
    if (!drawerEl || drawerEl.hidden) return;
    drawerEl.classList.remove('is-open');
    document.body.classList.remove('no-scroll');
    setTimeout(() => {
      drawerEl.hidden = true;
      if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
    }, 320);
  }

  function populateCase(idx) {
    const c = CASES[idx];
    if (!c) return;
    activeCaseIdx = idx;
    $('caseIdx').textContent = `Case ${c.index} / 0${CASES.length}`;
    $('caseYear').textContent = c.year;
    $('caseTitle').textContent = c.client;
    $('caseLead').textContent = c.lead;
    $('caseImg').src = c.image;
    $('caseImg').alt = c.alt;
    $('caseMetrics').innerHTML = c.metrics.map((m) => `<div class="m-item"><strong>${m.value}</strong><span>${m.label}</span></div>`).join('');
    $('caseProblem').textContent = c.problem;
    $('caseApproach').textContent = c.approach;
    $('caseDeliverables').innerHTML = c.deliverables.map((d) => `<li>${d}</li>`).join('');
    $('caseDrawer').querySelector('.drawer-scroll').scrollTop = 0;
  }

  document.querySelectorAll('[data-open-case]').forEach((el) => {
    el.addEventListener('click', () => {
      const idx = CASES.findIndex((c) => c.id === el.dataset.openCase);
      if (idx >= 0) {
        populateCase(idx);
        openDrawer($('caseDrawer'), el);
      }
    });
  });

  $('prevCaseBtn').addEventListener('click', () => populateCase((activeCaseIdx - 1 + CASES.length) % CASES.length));
  $('nextCaseBtn').addEventListener('click', () => populateCase((activeCaseIdx + 1) % CASES.length));

  $('caseToBrief').addEventListener('click', () => {
    closeDrawer($('caseDrawer'));
    setTimeout(() => openDrawer($('briefDrawer')), 260);
  });

  document.querySelectorAll('[data-open-cap]').forEach((el) => {
    el.addEventListener('click', () => openDrawer($('capDrawer'), el));
  });

  document.querySelectorAll('[data-open-note]').forEach((el) => {
    el.addEventListener('click', () => {
      const n = NOTES[el.dataset.openNote];
      if (!n) return;
      $('noteMeta').textContent = n.meta;
      $('noteTitle').textContent = n.title;
      $('noteByline').textContent = n.byline;
      $('noteBody').innerHTML = n.html;
      $('noteDrawer').querySelector('.drawer-scroll').scrollTop = 0;
      openDrawer($('noteDrawer'), el);
    });
  });

  document.querySelectorAll('[data-open-drawer]').forEach((el) => {
    el.addEventListener('click', () => openDrawer($(el.dataset.openDrawer), el));
  });

  document.querySelectorAll('[data-close-drawer]').forEach((el) => {
    el.addEventListener('click', () => closeDrawer($(el.dataset.closeDrawer)));
  });

  document.querySelectorAll('[data-switch-drawer]').forEach((el) => {
    el.addEventListener('click', () => {
      const [from, to] = el.dataset.switchDrawer.split(':');
      closeDrawer($(from));
      setTimeout(() => openDrawer($(to)), 260);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.drawer-backdrop:not([hidden])').forEach(closeDrawer);
      closeMobileNav();
    }
    if (!$('caseDrawer').hidden) {
      if (e.key === 'ArrowRight') populateCase((activeCaseIdx + 1) % CASES.length);
      if (e.key === 'ArrowLeft') populateCase((activeCaseIdx - 1 + CASES.length) % CASES.length);
    }
  });

  /* ========================================================================
     Copy Email
     ======================================================================== */
  const copyBtn = $('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.copy);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = copyBtn.dataset.copy;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }
      copyBtn.textContent = 'Copied';
      copyBtn.classList.add('is-copied');
      setTimeout(() => {
        copyBtn.textContent = 'Copy';
        copyBtn.classList.remove('is-copied');
      }, 2200);
    });
  }

  /* ========================================================================
     Brief Form Validation & Confirmation (Cleanly hides form on submit!)
     ======================================================================== */
  const briefForm = $('briefForm');
  const briefDone = $('briefDone');

  briefForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('bName').value.trim();
    const email = $('bEmail').value.trim();
    const msg = $('bMsg').value.trim();
    const scopes = [...briefForm.querySelectorAll('input[name="scope"]:checked')].map((i) => i.value);

    let ok = true;
    if (name.length < 2) { $('errName').textContent = 'Tell us who we are writing back to.'; ok = false; } else { $('errName').textContent = ''; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { $('errEmail').textContent = 'That doesn’t look like a valid email.'; ok = false; } else { $('errEmail').textContent = ''; }
    if (msg.length < 12) { $('errMsg').textContent = 'Give us a sentence or two on what you need.'; ok = false; } else { $('errMsg').textContent = ''; }
    if (!ok) return;

    const scopeStr = scopes.length ? ` about ${scopes.join(', ').toLowerCase()}` : '';
    $('doneSummary').textContent = `Logged your note from ${name} (${email})${scopeStr}. No drip campaigns — just a real reply from our desk.`;
    briefForm.style.display = 'none';
    briefDone.hidden = false;
  });

  $('resetBriefBtn').addEventListener('click', () => {
    briefForm.reset();
    briefForm.style.display = 'grid';
    briefDone.hidden = true;
  });

  /* ========================================================================
     Boot & Font-Ready Entrance
     ======================================================================== */
  addEventListener('resize', layout);
  if (window.ResizeObserver) {
    new ResizeObserver(() => {
      if (root.clientWidth !== W) layout();
    }).observe(root);
  }

  layout();
  cur = targetU();
  apply(cur);
  requestAnimationFrame(tick);

  const ready = () => root.classList.add('ready');
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(ready);
  setTimeout(ready, 1400);
})();
