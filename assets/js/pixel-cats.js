(() => {
  const park = document.querySelector('.pixel-cat-park');
  if (!park) return;

  const content = document.querySelector('.site-page');
  const header = document.querySelector('.site-header');
  const portalLayer = park.querySelector('.pixel-cat-portals');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const random = (min, max) => min + Math.random() * (max - min);
  const WARP = 450;

  const cats = Array.from(park.querySelectorAll('.pixel-cat'), (element, index) => ({
    element,
    direction: element.querySelector('.pixel-cat__direction'),
    x: 16 + index * 80,
    y: 0,
    lift: 0,
    zone: 0,
    targetX: 16 + index * 80,
    targetY: 0,
    facing: index === 0 ? 1 : -1,
    state: 'idle',
    until: performance.now() + 1800 + index * 1200,
    hop: null,
    warped: false,
    blinkAt: performance.now() + random(2500, 6000),
    blinkEnd: 0,
    speed: random(26, 38),
    hovered: false,
    focused: false,
    reactionTimer: null
  }));

  // A zone is a rectangle the cats may roam in. With wide margins there are
  // two, one on each side of the content column, each as tall as the window.
  // Without margins there is a single strip along the bottom edge.
  // x is measured from the park's left edge, y upwards from its bottom edge.
  let zones = [];
  let layoutKey = '';
  let frame = null;
  let lastTime = 0;
  let trip = null;
  let nextTrip = performance.now() + random(6000, 11000);

  const size = () => cats[0].element.offsetWidth;
  const held = cat => cat.hovered || cat.focused;
  const busy = cat => held(cat) || cat.state === 'playing' || cat.state === 'entering' || cat.state === 'emerging';
  const clampX = (x, zone) => Math.max(zones[zone].minX, Math.min(zones[zone].maxX, x));
  const clampY = (y, zone) => Math.max(zones[zone].minY, Math.min(zones[zone].maxY, y));
  const pointIn = zone => ({ x: random(zone.minX, zone.maxX), y: random(zone.minY, zone.maxY) });
  const setState = (cat, state, until) => {
    cat.state = state;
    cat.until = until;
    cat.element.dataset.state = state;
  };
  const paint = cat => {
    cat.element.style.left = `${Math.round(cat.x)}px`;
    cat.element.style.bottom = `${Math.round(cat.y + cat.lift)}px`;
    cat.direction.style.transform = `scaleX(${cat.facing})`;
  };
  const walkTo = (cat, x, y, now) => {
    cat.targetX = clampX(x, cat.zone);
    cat.targetY = clampY(y, cat.zone);
    if (Math.abs(cat.targetX - cat.x) > 1) cat.facing = cat.targetX >= cat.x ? 1 : -1;
    if (Math.hypot(cat.targetX - cat.x, cat.targetY - cat.y) < 2) setState(cat, 'idle', now + 1500);
    else setState(cat, 'walking', Infinity);
  };
  const wander = (cat, now) => {
    if (Math.random() < 0.2) {
      cat.hop = { start: now, duration: 520 };
      setState(cat, 'jumping', Infinity);
      return;
    }
    const zone = zones[cat.zone];
    const tall = zone.maxY - zone.minY > 1;
    const angle = tall ? random(0, Math.PI * 2) : (Math.random() < 0.5 ? 0 : Math.PI);
    const distance = random(60, tall ? 260 : 190);
    walkTo(cat, cat.x + Math.cos(angle) * distance, cat.y + Math.sin(angle) * distance, now);
  };

  const makePortal = (x, y) => {
    const portal = document.createElement('span');
    portal.className = 'pixel-portal';
    portal.style.left = `${Math.round(x)}px`;
    portal.style.bottom = `${Math.round(y)}px`;
    portalLayer.appendChild(portal);
    requestAnimationFrame(() => portal.classList.add('is-open'));
    return portal;
  };
  const closeTrip = () => {
    if (!trip) return;
    [trip.entry, trip.exit].forEach(portal => {
      portal.classList.remove('is-open');
      setTimeout(() => portal.remove(), 400);
    });
    trip = null;
  };
  // Open a pair of small black holes: one near a cat, one somewhere else.
  const openTrip = now => {
    // Black holes only make sense when there are two margins to cross between.
    if (zones.length < 2) return false;
    const free = cats.filter(cat => !busy(cat) && cat.state !== 'jumping');
    if (!free.length) return false;
    const leader = free[Math.floor(Math.random() * free.length)];
    const toIndex = 1 - leader.zone;
    const toZone = zones[toIndex];
    // The entry opens within a short walk of the cat.
    const from = {
      x: clampX(leader.x + random(-180, 180), leader.zone),
      y: clampY(leader.y + random(-180, 180), leader.zone)
    };
    const to = pointIn(toZone);
    const half = size() / 2;
    trip = {
      from,
      to,
      toIndex,
      entry: makePortal(from.x + half, from.y + 6),
      exit: makePortal(to.x + half, to.y + 6),
      riders: [leader],
      followAt: null,
      closeAt: now + 12000
    };
    leader.hop = null;
    leader.lift = 0;
    walkTo(leader, from.x, from.y, now);
    // Sometimes the other cat decides to follow.
    const other = cats.find(cat => cat !== leader);
    if (other && other.zone === leader.zone && !busy(other) && Math.random() < 0.45) {
      trip.riders.push(other);
      trip.followAt = now + random(700, 1600);
    }
    return true;
  };

  const resize = () => {
    const cat = size();
    const top = header ? Math.max(0, header.getBoundingClientRect().bottom) + 8 : 8;
    const bottom = parseFloat(getComputedStyle(park).bottom) || 10;
    const width = window.innerWidth - 24;
    const height = Math.max(cat + 28, window.innerHeight - top - bottom);
    const rect = content && content.getBoundingClientRect();
    const next = [];
    if (rect) {
      const maxY = Math.max(0, height - cat - 22);
      const left = { minX: 0, maxX: rect.left - 12 - cat - 10, minY: 0, maxY };
      const right = { minX: rect.right - 12 + 10, maxX: width - cat, minY: 0, maxY };
      if (left.maxX - left.minX >= 24 && right.maxX - right.minX >= 24) next.push(left, right);
    }
    if (!next.length) next.push({ minX: 0, maxX: Math.max(0, width - cat), minY: 0, maxY: 0 });
    const key = next.map(zone => [zone.minX, zone.maxX, zone.maxY].map(Math.round).join(':')).join('|') + `:${cat}`;
    if (key === layoutKey) return;
    const firstLayout = !layoutKey;
    layoutKey = key;
    zones = next;
    park.style.left = '12px';
    park.style.right = 'auto';
    park.style.width = `${width}px`;
    park.style.height = `${next.length > 1 ? height : cat + 28}px`;
    closeTrip();
    nextTrip = performance.now() + random(6000, 11000);
    cats.forEach((item, index) => {
      if (firstLayout) {
        // Start on different sides and heights so the page opens looking alive.
        item.zone = Math.min(index, zones.length - 1);
        const start = pointIn(zones[item.zone]);
        item.x = zones.length > 1 ? start.x : zones[0].minX + 8 + index * (cat + 16);
        item.y = zones.length > 1 ? start.y * 0.5 : 0;
      } else if (zones.length === 1) {
        item.zone = 0;
      } else {
        // Keep each cat on the side it is closest to.
        const centre = item.x + cat / 2;
        item.zone = centre > (zones[0].maxX + cat + zones[1].minX) / 2 ? 1 : 0;
      }
      item.x = clampX(item.x, item.zone);
      item.y = clampY(item.y, item.zone);
      item.lift = 0;
      item.hop = null;
      item.warped = false;
      item.targetX = item.x;
      item.targetY = item.y;
      setState(item, 'idle', performance.now() + 1200 + index * 900);
      paint(item);
    });
  };

  cats.forEach(cat => {
    cat.element.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') cat.hovered = true;
    });
    cat.element.addEventListener('pointerleave', () => { cat.hovered = false; });
    cat.element.addEventListener('focus', () => { cat.focused = true; });
    cat.element.addEventListener('blur', () => { cat.focused = false; });
    cat.element.addEventListener('click', () => {
      if (cat.state === 'entering' || cat.state === 'emerging') return;
      if (trip) trip.riders = trip.riders.filter(rider => rider !== cat);
      clearTimeout(cat.reactionTimer);
      cat.hop = null;
      cat.lift = 0;
      setState(cat, 'playing', performance.now() + 1800);
      cat.reactionTimer = setTimeout(() => setState(cat, 'idle', performance.now() + 2000), 1800);
    });
  });

  const tick = now => {
    const elapsed = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!trip && now >= nextTrip) {
      if (!openTrip(now)) nextTrip = now + 3000;
    }

    if (trip) {
      if (trip.followAt && now >= trip.followAt) {
        const follower = trip.riders[1];
        if (follower && !busy(follower)) {
          follower.hop = null;
          follower.lift = 0;
          walkTo(follower, trip.from.x, trip.from.y, now);
        }
        trip.followAt = null;
      }
      trip.riders.forEach(cat => {
        const arrived = Math.hypot(cat.x - trip.from.x, cat.y - trip.from.y) < 2;
        if (cat.state === 'idle' && arrived && !cat.warped) {
          cat.warped = true;
          setState(cat, 'entering', now + WARP);
        }
      });
      const waiting = trip.riders.some(cat => !cat.warped || cat.state === 'entering' || cat.state === 'emerging');
      if (!waiting || now >= trip.closeAt) {
        cats.forEach(cat => { cat.warped = false; });
        closeTrip();
        nextTrip = now + random(9000, 20000);
      }
    }

    cats.forEach(cat => {
      const riding = trip && trip.riders.includes(cat) && !cat.warped;
      if (cat.state === 'entering') {
        if (now >= cat.until && trip) {
          cat.zone = trip.toIndex;
          cat.x = clampX(trip.to.x, cat.zone);
          cat.y = clampY(trip.to.y, cat.zone);
          cat.targetX = cat.x;
          cat.targetY = cat.y;
          cat.facing = Math.random() < 0.5 ? 1 : -1;
          setState(cat, 'emerging', now + WARP);
        } else if (now >= cat.until) {
          setState(cat, 'idle', now + 1200);
        }
      } else if (cat.state === 'emerging') {
        if (now >= cat.until) setState(cat, 'idle', now + random(1200, 2600));
      } else if (cat.state === 'jumping' && cat.hop) {
        const progress = Math.min(1, (now - cat.hop.start) / cat.hop.duration);
        cat.lift = Math.sin(progress * Math.PI) * 26;
        if (progress === 1) {
          cat.hop = null;
          cat.lift = 0;
          setState(cat, 'idle', now + random(900, 2200));
        }
      } else if (!held(cat) && cat.state === 'walking') {
        const dx = cat.targetX - cat.x;
        const dy = cat.targetY - cat.y;
        const distance = Math.hypot(dx, dy);
        const step = Math.min(distance, (riding ? cat.speed + 24 : cat.speed) * elapsed);
        if (distance > 0) {
          cat.x = clampX(cat.x + dx / distance * step, cat.zone);
          cat.y = clampY(cat.y + dy / distance * step, cat.zone);
        }
        if (distance - step < 1) setState(cat, 'idle', riding ? now + 200 : now + random(1500, 4000));
      } else if (now >= cat.until && cat.state !== 'playing') {
        if (held(cat)) {
          setState(cat, 'idle', now + 1000);
        } else if (riding) {
          walkTo(cat, trip.from.x, trip.from.y, now);
        } else if (Math.random() < 0.18) {
          setState(cat, 'sleeping', now + random(4000, 7000));
        } else {
          wander(cat, now);
        }
      }

      if (now >= cat.blinkAt) {
        cat.blinkEnd = now + 160;
        cat.blinkAt = now + random(3000, 6500);
      }
      cat.element.classList.toggle('is-blinking', now < cat.blinkEnd);
      paint(cat);
    });
    frame = requestAnimationFrame(tick);
  };

  const syncMotion = () => {
    cancelAnimationFrame(frame);
    frame = null;
    if (motion.matches) {
      closeTrip();
      cats.forEach(cat => {
        cat.hop = null;
        cat.lift = 0;
        cat.warped = false;
        setState(cat, 'idle', performance.now() + 2000);
        cat.element.classList.remove('is-blinking');
        paint(cat);
      });
    }
    if (!document.hidden && !motion.matches) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', syncMotion);
  motion.addEventListener('change', syncMotion);
  resize();
  syncMotion();
})();
