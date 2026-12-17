/* ==========================================================================
   ZAIKA DECCAN — Slow-Cooked Dum & Crispy Delights Engine
   - Lenis smooth scroll synced to GSAP ScrollTrigger
   - Frame-accurate GOP-3 Scroll-Scrubbed Video (#ghee-film + Hero depth)
   - Pinned 6-Dish 3D Transparent Floating Showcase + 360° Drag-to-Spin
   - Dual Opposite Scroll-Velocity Kinetic Marquee
   - Eleven Spices Interactive Ledger
   - Interactive Bucket Biryani Configurator (Size, Protein, Crispy Pair, Heat)
   - Full 13-Product Interactive Menu + Filters + Slide-Out Order Bag Drawer
   - Interactive Spice & Fire Ember Canvas (Ambient + Mouse Trail + Click Flare)
   - Single Active Regional Currency Switcher (₹ INR / $ USD)
   ========================================================================== */
(function() {
    'use strict';

    var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isFine = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var hasGSAP = typeof window.gsap !== 'undefined';
    var hasST = typeof window.ScrollTrigger !== 'undefined';
    var hasLenis = typeof window.Lenis !== 'undefined';

    if (hasGSAP && hasST) {
        window.gsap.registerPlugin(window.ScrollTrigger);
    }

    /* ------------------------------------------------------------------
       1. Single Active Regional Currency Engine (INR in India, USD elsewhere)
       ------------------------------------------------------------------ */
    var activeCurrency = 'USD';
    try {
        var saved = localStorage.getItem('dh-currency');
        if (saved === 'INR' || saved === 'USD') {
            activeCurrency = saved;
        } else {
            var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
            if (tz === 'Asia/Kolkata' || tz === 'Asia/Calcutta') {
                activeCurrency = 'INR';
            }
        }
    } catch (e) {}

    function fmt(usd, inr) {
        if (activeCurrency === 'INR') {
            return '₹' + Math.round(inr).toLocaleString('en-IN');
        }
        return '$' + (Math.round(usd * 100) / 100).toLocaleString('en-US', {
            minimumFractionDigits: usd % 1 ? 2 : 0
        });
    }

    function syncAllPrices() {
        document.querySelectorAll('.dh-price[data-usd][data-inr]').forEach(function(el) {
            var u = parseFloat(el.getAttribute('data-usd') || '0');
            var r = parseFloat(el.getAttribute('data-inr') || '0');
            el.textContent = fmt(u, r);
        });
        document.querySelectorAll('.dh-curr-btn').forEach(function(b) {
            b.classList.toggle('is-active', b.getAttribute('data-curr') === activeCurrency);
        });
        if (typeof updateBucketSummary === 'function') {
            updateBucketSummary();
        }
        if (typeof renderBag === 'function') {
            renderBag();
        }
    }

    document.querySelectorAll('.dh-curr-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            activeCurrency = btn.getAttribute('data-curr') === 'INR' ? 'INR' : 'USD';
            try {
                localStorage.setItem('dh-currency', activeCurrency);
            } catch (e) {}
            syncAllPrices();
        });
    });

    /* ------------------------------------------------------------------
       2. Lenis Smooth Scroll + Top Scroll Progress + Sticky Header
       ------------------------------------------------------------------ */
    var lenis = null;
    if (!prefersReduced && hasLenis && isFine) {
        try {
            lenis = new window.Lenis({
                lerp: 0.085,
                smoothWheel: true,
                wheelMultiplier: 0.95
            });
            if (hasGSAP && hasST) {
                lenis.on('scroll', window.ScrollTrigger.update);
                window.gsap.ticker.add(function(t) {
                    lenis.raf(t * 1000);
                });
                window.gsap.ticker.lagSmoothing(0);
            }
        } catch (e) {
            lenis = null;
        }
    }

    var progBar = document.querySelector('.dh-progress__bar');
    var hdr = document.querySelector('.dh-hdr');

    function syncChrome() {
        var maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        var p = Math.max(0, Math.min(1, window.scrollY / maxS));
        if (progBar) {
            progBar.style.transform = 'scaleX(' + p.toFixed(4) + ')';
        }
        if (hdr) {
            hdr.classList.toggle('is-scrolled', window.scrollY > 36);
        }
    }
    window.addEventListener('scroll', syncChrome, {
        passive: true
    });
    syncChrome();

    /* ------------------------------------------------------------------
       3. Multi-Color Gas-Stove Burner Flame Cursor (Blue + Red + Orange + Yellow)
       ------------------------------------------------------------------ */
    if (!prefersReduced && isFine && hasGSAP) {
        document.body.classList.add('has-dh-cursor');
        var cur = document.createElement('div');
        cur.className = 'dh-cursor';
        cur.setAttribute('aria-hidden', 'true');
        cur.innerHTML =
            '<span class="dh-gas-flame">' +
            '<svg viewBox="0 0 44 56" fill="none" xmlns="http://www.w3.org/2000/svg">' +
            '<defs>' +
            '<linearGradient id="dhGasRed" x1="22" y1="2" x2="22" y2="52" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#ff1a1a"/>' +
            '<stop offset="52%" stop-color="#ff6200"/>' +
            '<stop offset="100%" stop-color="#ffaa00"/>' +
            '</linearGradient>' +
            '<linearGradient id="dhGasOrange" x1="22" y1="12" x2="22" y2="52" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#ff8c00"/>' +
            '<stop offset="55%" stop-color="#ffd83b"/>' +
            '<stop offset="100%" stop-color="#fff7b8"/>' +
            '</linearGradient>' +
            '<linearGradient id="dhGasBlue" x1="22" y1="26" x2="22" y2="54" gradientUnits="userSpaceOnUse">' +
            '<stop offset="0%" stop-color="#4de8ff"/>' +
            '<stop offset="48%" stop-color="#008cff"/>' +
            '<stop offset="100%" stop-color="#003cff"/>' +
            '</linearGradient>' +
            '</defs>' +
            '<path class="dh-gas-red" d="M22 2C26.5 13 38 20 38 34C38 45 31 53 22 53C13 53 6 45 6 34C6 24 12.5 19 15 12C16.2 17 18.2 17 19.5 12.5C20.6 8.5 21 5 22 2Z" fill="url(#dhGasRed)"/>' +
            '<path class="dh-gas-orange" d="M22 12C26 21 33 27 33 36.5C33 45 28 51.5 22 51.5C16 51.5 11 45 11 36.5C11 29.5 16 24.5 18 19.5C19 23 20.5 22 22 12Z" fill="url(#dhGasOrange)"/>' +
            '<path class="dh-gas-yellow" d="M22 22C24.8 28.5 28.5 33 28.5 40C28.5 46 25.5 50.5 22 50.5C18.5 50.5 15.5 46 15.5 40C15.5 33 19.2 28.5 22 22Z" fill="#fff7b0"/>' +
            '<path class="dh-gas-blue" d="M22 30C25 35.5 29.5 39 29.5 44.5C29.5 49.8 26.2 53.5 22 53.5C17.8 53.5 14.5 49.8 14.5 44.5C14.5 39 19 35.5 22 30Z" fill="url(#dhGasBlue)" opacity="0.95"/>' +
            '<path class="dh-gas-blue" d="M12.5 38C14.2 41 16 44 15.6 47.5C15.2 50.5 12.8 51.8 10.8 50C8.8 48.2 9.4 43.2 12.5 38Z" fill="#00bfff" opacity="0.88"/>' +
            '<path class="dh-gas-blue" d="M31.5 38C29.8 41 28 44 28.4 47.5C28.8 50.5 31.2 51.8 33.2 50C35.2 48.2 34.6 43.2 31.5 38Z" fill="#00bfff" opacity="0.88"/>' +
            '<ellipse cx="22" cy="49.5" rx="5.5" ry="3.4" fill="#d8fbff"/>' +
            '</svg>' +
            '</span>' +
            '<span class="dh-cursor__label"></span>';
        var curLbl = cur.querySelector('.dh-cursor__label');
        var dot = document.createElement('div');
        dot.className = 'dh-cursor-dot';
        dot.setAttribute('aria-hidden', 'true');
        document.body.appendChild(cur);
        document.body.appendChild(dot);

        var cx = window.gsap.quickTo(cur, 'x', {
            duration: 0.14,
            ease: 'power3.out'
        });
        var cy = window.gsap.quickTo(cur, 'y', {
            duration: 0.14,
            ease: 'power3.out'
        });
        var cRot = window.gsap.quickTo(cur, 'rotation', {
            duration: 0.22,
            ease: 'power2.out'
        });
        var dx = window.gsap.quickTo(dot, 'x', {
            duration: 0.04,
            ease: 'power2.out'
        });
        var dy = window.gsap.quickTo(dot, 'y', {
            duration: 0.04,
            ease: 'power2.out'
        });
        var vis = false,
            lastX = null,
            rotTimer = null;

        window.addEventListener('mousemove', function(e) {
            if (!vis) {
                vis = true;
                cur.classList.add('is-visible');
                dot.classList.add('is-visible');
            }
            var vx = lastX === null ? 0 : (e.clientX - lastX);
            lastX = e.clientX;
            cx(e.clientX);
            cy(e.clientY);
            cRot(Math.max(-28, Math.min(28, -vx * 0.65)));
            dx(e.clientX);
            dy(e.clientY);
            clearTimeout(rotTimer);
            rotTimer = setTimeout(function() {
                cRot(0);
            }, 90);
        }, {
            passive: true
        });
        window.addEventListener('pointerdown', function() {
            cur.classList.add('is-flaring');
        }, {
            passive: true
        });
        window.addEventListener('pointerup', function() {
            cur.classList.remove('is-flaring');
        }, {
            passive: true
        });
        document.addEventListener('mouseover', function(e) {
            var t = e.target.closest('[data-cursor]');
            if (t) {
                curLbl.textContent = t.getAttribute('data-cursor');
                cur.classList.add('is-active');
            } else {
                curLbl.textContent = '';
                cur.classList.remove('is-active');
            }
        });
    }

    /* ------------------------------------------------------------------
       4. Multi-Color Gas-Stove Fire Ember Canvas (Blue + Red + Orange + Yellow)
       ------------------------------------------------------------------ */
    (function initEmbers() {
        if (prefersReduced) {
            return;
        }
        var canvas = document.querySelector('.dh-ember-canvas');
        if (!canvas || !canvas.getContext) {
            return;
        }
        var ctx = canvas.getContext('2d');
        var w = 0,
            h = 0;

        function makeSprite(sz, stops) {
            var c = document.createElement('canvas');
            c.width = sz;
            c.height = sz;
            var g = c.getContext('2d').createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2);
            stops.forEach(function(s) {
                g.addColorStop(s[0], s[1]);
            });
            c.getContext('2d').fillStyle = g;
            c.getContext('2d').fillRect(0, 0, sz, sz);
            return c;
        }
        var spBlue = makeSprite(64, [
            [0, 'rgba(220,252,255,1)'],
            [0.28, 'rgba(0,196,255,.94)'],
            [0.62, 'rgba(0,92,255,.45)'],
            [1, 'rgba(0,40,180,0)']
        ]);
        var spYellow = makeSprite(56, [
            [0, 'rgba(255,253,224,1)'],
            [0.3, 'rgba(255,220,64,.94)'],
            [0.65, 'rgba(255,152,24,.45)'],
            [1, 'rgba(200,80,0,0)']
        ]);
        var spOrange = makeSprite(64, [
            [0, 'rgba(255,244,205,1)'],
            [0.28, 'rgba(255,134,26,.92)'],
            [0.62, 'rgba(232,54,14,.48)'],
            [1, 'rgba(160,12,0,0)']
        ]);
        var spRed = makeSprite(76, [
            [0, 'rgba(255,232,196,.95)'],
            [0.3, 'rgba(255,72,22,.82)'],
            [0.65, 'rgba(220,16,16,.4)'],
            [1, 'rgba(120,0,0,0)']
        ]);
        var palette = [spBlue, spYellow, spOrange, spRed];

        function resize() {
            var dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = window.innerWidth;
            h = window.innerHeight;
            canvas.width = w * dpr;
            canvas.height = h * dpr;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        }
        resize();
        window.addEventListener('resize', resize, {
            passive: true
        });

        var pts = [];

        function addPt(p) {
            if (pts.length > 300) {
                pts.shift();
            }
            pts.push(p);
        }
        for (var i = 0; i < 24; i++) {
            addPt({
                k: 'amb',
                c: i % 4,
                x: Math.random() * w,
                y: Math.random() * h,
                vx: (Math.random() - .5) * .4,
                vy: -(0.35 + Math.random() * .85),
                sz: 4 + Math.random() * 7,
                life: Math.random(),
                dec: 0.002 + Math.random() * .002,
                ph: Math.random() * 6.28
            });
        }

        var lastTs = 0;
        window.addEventListener('pointermove', function(e) {
            var now = performance.now();
            if (now - lastTs < 18) {
                return;
            }
            lastTs = now;
            for (var k = 0; k < 3; k++) {
                var col = Math.floor(Math.random() * 4);
                addPt({
                    k: 'tr',
                    c: col,
                    x: e.clientX + (Math.random() - .5) * 12,
                    y: e.clientY + (Math.random() - .5) * 8,
                    vx: (Math.random() - .5) * 1.3,
                    vy: -(1.2 + Math.random() * 2.5),
                    sz: (col === 0 ? 7 : 6) + Math.random() * 9,
                    life: 0,
                    dec: 0.022 + Math.random() * .018,
                    ph: Math.random() * 6.28
                });
            }
        }, {
            passive: true
        });

        window.addEventListener('pointerdown', function(e) {
            for (var f = 0; f < 14; f++) {
                addPt({
                    k: 'fl',
                    c: f % 4,
                    x: e.clientX + (Math.random() - .5) * 24,
                    y: e.clientY,
                    vx: (Math.random() - .5) * 2.4,
                    vy: -(2.6 + Math.random() * 4.6),
                    sz: 28 + Math.random() * 38,
                    life: 0,
                    dec: 0.026 + Math.random() * .02,
                    ph: Math.random() * 6.28
                });
            }
            for (var s = 0; s < 36; s++) {
                var ang = -Math.PI / 2 + (Math.random() - .5) * 1.75;
                var spd = 3.0 + Math.random() * 7.2;
                addPt({
                    k: 'sp',
                    c: s % 4,
                    x: e.clientX,
                    y: e.clientY,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd - 1.3,
                    sz: 5 + Math.random() * 10,
                    life: 0,
                    dec: 0.013 + Math.random() * .014,
                    ph: Math.random() * 6.28
                });
            }
        }, {
            passive: true
        });

        var tickN = 0;

        function loop(now) {
            var t = now * 0.001;
            ctx.clearRect(0, 0, w, h);
            ctx.globalCompositeOperation = 'lighter';
            tickN++;
            if (tickN % 9 === 0 && pts.length < 200) {
                addPt({
                    k: 'amb',
                    c: Math.floor(Math.random() * 4),
                    x: Math.random() * w,
                    y: h + 16,
                    vx: (Math.random() - .5) * .4,
                    vy: -(0.4 + Math.random() * .9),
                    sz: 4 + Math.random() * 7,
                    life: 0,
                    dec: 0.0022,
                    ph: Math.random() * 6.28
                });
            }
            for (var i = pts.length - 1; i >= 0; i--) {
                var p = pts[i];
                p.life += p.dec;
                if (p.life >= 1 || p.y < -90) {
                    pts.splice(i, 1);
                    continue;
                }
                p.vy -= (p.k === 'amb' ? 0.012 : 0.13);
                p.vx *= 0.97;
                p.x += p.vx + Math.sin(t * 4.8 + p.ph) * 0.58;
                p.y += p.vy;
                var a = Math.sin(p.life * Math.PI);
                ctx.globalAlpha = Math.min(1, a * (p.k === 'amb' ? 0.62 : 0.96));
                var sz = p.sz * (1.06 - p.life * 0.45);
                var spr = palette[p.c] || spOrange;
                ctx.drawImage(spr, p.x - sz / 2, p.y - sz / 2, sz, p.k === 'fl' ? sz * 1.5 : sz);
            }
            requestAnimationFrame(loop);
        }
        requestAnimationFrame(loop);
    }());

    /* ------------------------------------------------------------------
       5. Hero 3D Mouse Tilt + Drag-to-Spin Center Handi
       ------------------------------------------------------------------ */
    var hero = document.getElementById('hero');
    var heroDish = document.querySelector('.dh-hero__dish');
    var heroSpices = document.querySelectorAll('.dh-float-spice');
    if (hero && heroDish && hasGSAP && !prefersReduced) {
        var hDrag = false,
            hStart = 0,
            hRot = 0,
            hBase = 0;
        heroDish.addEventListener('pointerdown', function(e) {
            hDrag = true;
            hStart = e.clientX;
            hBase = hRot;
            try {
                heroDish.setPointerCapture(e.pointerId);
            } catch (err) {}
        });
        window.addEventListener('pointermove', function(e) {
            if (hDrag) {
                hRot = hBase + (e.clientX - hStart) * 0.7;
                window.gsap.to(heroDish, {
                    rotation: hRot,
                    duration: 0.16,
                    overwrite: 'auto'
                });
                return;
            }
            if (!isFine) {
                return;
            }
            var r = hero.getBoundingClientRect();
            if (e.clientY >= r.top && e.clientY <= r.bottom) {
                var nx = (e.clientX - r.left) / Math.max(1, r.width) - 0.5;
                var ny = (e.clientY - r.top) / Math.max(1, r.height) - 0.5;
                window.gsap.to(heroDish, {
                    x: nx * 20,
                    y: ny * 16,
                    rotateY: nx * 10,
                    rotateX: -ny * 8,
                    duration: 0.7,
                    ease: 'power2.out',
                    overwrite: false
                });
                heroSpices.forEach(function(sp, idx) {
                    var m = (idx % 2 ? -1 : 1) * (24 + idx * 9);
                    window.gsap.to(sp, {
                        x: nx * m,
                        y: ny * m * 0.8,
                        duration: 0.75,
                        ease: 'power2.out',
                        overwrite: 'auto'
                    });
                });
            }
        }, {
            passive: true
        });
        window.addEventListener('pointerup', function() {
            hDrag = false;
        });
    }

    /* ------------------------------------------------------------------
       6. Pinned 6-Dish 3D Transparent Showcase (01/06 -> 06/06)
       ------------------------------------------------------------------ */
    var theatre = document.getElementById('dish-theatre');
    var showcaseDishes = [{
            num: '01',
            cat: 'ROYAL HANDI · 90 MIN DUM',
            title: 'Chicken Dum Biryani',
            desc: 'Bone-in farm chicken marinated overnight in curd & 11 roasted spices, layered with aged saffron basmati and slow-sealed under dough.',
            usd: 14.5,
            inr: 349,
            word: 'CHICKEN DUM',
            bg: 'rgb(234 179 69 / .2)',
            val: '90m',
            pct: 92,
            mTitle: 'Slow Dough Dum',
            mSub: 'Sealed copper handi over embers',
            notes: ['Aged Himalayan long-grain basmati', 'Kashmiri saffron milk & desi ghee', 'Crisp golden birista onions & mint', 'Served with burani raita & mirchi salan']
        },
        {
            num: '02',
            cat: 'NIZAM RESERVE · BONE-IN LAMB',
            title: 'Mutton Dum Biryani',
            desc: 'Melt-in-the-mouth tender goat shoulder braised in whole star anise, mace, shahi jeera and caramelized shallots beneath fragrant saffron rice.',
            usd: 17.5,
            inr: 449,
            word: 'MUTTON DUM',
            bg: 'rgb(196 58 28 / .22)',
            val: '120m',
            pct: 96,
            mTitle: 'Nizam Slow Braise',
            mSub: 'Fall-off-the-bone spiced mutton',
            notes: ['Succulent bone-in tender mutton cuts', 'Hand-pounded shahi jeera & black cardamom', 'Double-layered saffron & mint steam', 'Rich roasted onion & ghee finish']
        },
        {
            num: '03',
            cat: 'PARTY FEAST · 4 TO 8 SERVES',
            title: 'Grand Bucket Biryani',
            desc: 'Our iconic sealed feast bucket loaded generously with piping hot Dum Biryani, boiled eggs, roasted cashews, brinjal salan & chilled raita.',
            usd: 44,
            inr: 1299,
            word: 'BUCKET FEAST',
            bg: 'rgb(224 128 32 / .22)',
            val: '3.2kg',
            pct: 94,
            mTitle: 'Party Bucket',
            mSub: 'Feeds 4–8 hungry guests hot',
            notes: ['Heat-locked reusable feast bucket', 'Choice of Chicken, Mutton, Prawn or Fish', 'Includes 4 boiled eggs & roasted cashews', 'Free Chicken 65 tasting box on Family+']
        },
        {
            num: '04',
            cat: 'COASTAL SPECIAL · SEAFOOD DUM',
            title: 'Prawn & Fish Biryani',
            desc: 'Juicy tiger prawns and flaky spiced seer fish seared with Tellicherry pepper and curry leaves, steamed gently into aromatic saffron rice.',
            usd: 18,
            inr: 469,
            word: 'COASTAL DUM',
            bg: 'rgb(44 134 156 / .22)',
            val: '45m',
            pct: 88,
            mTitle: 'Fresh Coastal Catch',
            mSub: 'Delicate steam, zero overcooking',
            notes: ['Wild tiger prawns & boneless coastal fish', 'Tempered curry leaf & crushed garlic masala', 'Tangy kokum & lemon zest lift', 'Paired with cooling cucumber pachadi']
        },
        {
            num: '05',
            cat: 'CRISPY STARTERS · WOK TOSSED',
            title: 'Chicken 65 & Lollypop Dry',
            desc: 'Iconic fiery crimson Chicken 65 bites alongside crispy frenched Chicken Lollypops and Drumsticks tossed with blistered curry leaves & red chillies.',
            usd: 11.5,
            inr: 289,
            word: 'CHICKEN 65',
            bg: 'rgb(218 48 24 / .24)',
            val: '220°C',
            pct: 90,
            mTitle: 'Flash-Crisp Toss',
            mSub: 'Crackling crust, juicy inside',
            notes: ['Guntur chilli & ginger-garlic marinade', 'Blistered fresh green curry leaves', 'Crunchy exterior with zero oiliness', 'Squeezed fresh lime & crisp red onion']
        },
        {
            num: '06',
            cat: 'RICH GRAVY & GOLDEN FRY',
            title: 'Chicken Masala & Seafood Fry',
            desc: 'Velvety slow-cooked Chicken Masala paired with crunchy Prawn 65 Dry, golden Fish Fingers, and Crispy Prawn Fry for the complete feast.',
            usd: 15,
            inr: 379,
            word: 'MASALA FRY',
            bg: 'rgb(206 112 34 / .22)',
            val: '11 SP',
            pct: 91,
            mTitle: 'Stone-Ground Masala',
            mSub: 'Toasted whole spices every dawn',
            notes: ['Rich slow-simmered Chicken Masala gravy', 'Golden herb-crusted Fish Fingers', 'Fiery Prawn 65 Dry & Crispy Prawn Fry', 'Ideal alongside parotta or dum rice']
        }
    ];

    var curDishIdx = -1;
    if (theatre) {
        var tEls = {
            wm: theatre.querySelector('.dh-theatre__watermark'),
            cur: theatre.querySelector('.dh-counter__cur'),
            cat: theatre.querySelector('.dh-theatre__cat'),
            title: theatre.querySelector('.dh-theatre__title'),
            desc: theatre.querySelector('.dh-theatre__desc'),
            price: theatre.querySelector('.dh-theatre__price'),
            arc: theatre.querySelector('.dh-gauge__arc'),
            val: theatre.querySelector('.dh-gauge__val'),
            mTitle: theatre.querySelector('.dh-gauge__meta strong'),
            mSub: theatre.querySelector('.dh-gauge__meta span'),
            notes: theatre.querySelector('.dh-notes'),
            orbit: theatre.querySelector('.dh-wheel__orbit'),
            stack: theatre.querySelector('.dh-wheel__stack'),
            items: Array.prototype.slice.call(theatre.querySelectorAll('.dh-wheel__item')),
            tabs: Array.prototype.slice.call(theatre.querySelectorAll('.dh-dish-tab')),
            addBtn: theatre.querySelector('[data-theatre-add]')
        };

        function setDish(idx, dir) {
            idx = Math.max(0, Math.min(showcaseDishes.length - 1, idx));
            if (idx === curDishIdx) {
                return;
            }
            var prev = curDishIdx;
            curDishIdx = idx;
            var d = showcaseDishes[idx];
            var sign = dir || (prev === -1 ? 1 : (idx > prev ? 1 : -1));

            theatre.style.setProperty('--dish-bg', d.bg);
            if (tEls.wm) {
                tEls.wm.textContent = d.word;
            }
            if (tEls.cur) {
                tEls.cur.textContent = d.num;
            }
            if (tEls.cat) {
                tEls.cat.textContent = d.cat;
            }
            if (tEls.title) {
                tEls.title.textContent = d.title;
            }
            if (tEls.desc) {
                tEls.desc.textContent = d.desc;
            }
            if (tEls.price) {
                tEls.price.setAttribute('data-usd', d.usd);
                tEls.price.setAttribute('data-inr', d.inr);
                tEls.price.textContent = fmt(d.usd, d.inr);
            }
            if (tEls.val) {
                tEls.val.textContent = d.val;
            }
            if (tEls.mTitle) {
                tEls.mTitle.textContent = d.mTitle;
            }
            if (tEls.mSub) {
                tEls.mSub.textContent = d.mSub;
            }
            if (tEls.arc) {
                tEls.arc.style.strokeDashoffset = (201 - 201 * (d.pct / 100)).toFixed(1);
            }
            if (tEls.notes) {
                tEls.notes.innerHTML = d.notes.map(function(n, i) {
                    return '<li><span class="dh-notes__n">0' + (i + 1) + '</span><span>' + n + '</span></li>';
                }).join('');
            }
            tEls.tabs.forEach(function(tb, i) {
                tb.classList.toggle('is-active', i === idx);
            });

            if (!prefersReduced && hasGSAP) {
                tEls.items.forEach(function(item, i) {
                    if (i === idx) {
                        item.classList.add('is-active');
                        window.gsap.fromTo(item, {
                            opacity: 0,
                            scale: 0.7,
                            rotation: sign * 75
                        }, {
                            opacity: 1,
                            scale: 1,
                            rotation: 0,
                            duration: 0.8,
                            ease: 'power3.out',
                            overwrite: 'auto'
                        });
                    } else if (i === prev) {
                        item.classList.remove('is-active');
                        window.gsap.to(item, {
                            opacity: 0,
                            scale: 0.7,
                            rotation: sign * -75,
                            duration: 0.6,
                            ease: 'power2.inOut',
                            overwrite: 'auto'
                        });
                    } else {
                        item.classList.remove('is-active');
                        window.gsap.set(item, {
                            opacity: 0,
                            scale: 0.7
                        });
                    }
                });
            } else {
                tEls.items.forEach(function(item, i) {
                    item.classList.toggle('is-active', i === idx);
                });
            }
        }

        setDish(0, 1);

        // Drag-to-spin 360° inside the theatre
        if (tEls.stack && hasGSAP) {
            var dragW = false,
                startA = 0,
                curA = 0,
                baseA = 0;

            function ptrAngle(e) {
                var r = tEls.stack.getBoundingClientRect();
                return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * (180 / Math.PI);
            }
            tEls.stack.addEventListener('pointerdown', function(e) {
                dragW = true;
                startA = ptrAngle(e);
                baseA = curA;
                try {
                    tEls.stack.setPointerCapture(e.pointerId);
                } catch (err) {}
            });
            window.addEventListener('pointermove', function(e) {
                if (!dragW) {
                    return;
                }
                curA = baseA + (ptrAngle(e) - startA);
                window.gsap.to(tEls.stack, {
                    rotation: curA,
                    duration: 0.16,
                    overwrite: 'auto'
                });
            }, {
                passive: true
            });
            window.addEventListener('pointerup', function() {
                dragW = false;
            });
        }

        var theatreST = null;
        if (!prefersReduced && hasGSAP && hasST && window.innerWidth > 1024) {
            theatreST = window.ScrollTrigger.create({
                trigger: theatre,
                start: 'top top',
                end: '+=360%',
                pin: true,
                scrub: 0.85,
                anticipatePin: 1,
                onUpdate: function(self) {
                    var p = self.progress;
                    setDish(Math.min(showcaseDishes.length - 1, Math.floor(p * showcaseDishes.length)));
                    if (tEls.orbit) {
                        window.gsap.set(tEls.orbit, {
                            rotation: p * 180
                        });
                    }
                    if (tEls.wm) {
                        window.gsap.set(tEls.wm, {
                            xPercent: -50 + (0.5 - p) * 18
                        });
                    }
                }
            });
        }

        tEls.tabs.forEach(function(tb, i) {
            tb.addEventListener('click', function() {
                if (theatreST && window.innerWidth > 1024) {
                    var target = theatreST.start + ((i + 0.15) / showcaseDishes.length) * (theatreST.end - theatreST.start);
                    if (lenis) {
                        lenis.scrollTo(target, {
                            duration: 0.85
                        });
                    } else {
                        window.scrollTo({
                            top: target,
                            behavior: 'smooth'
                        });
                    }
                } else {
                    setDish(i);
                }
            });
        });

        if (tEls.addBtn) {
            tEls.addBtn.addEventListener('click', function() {
                var d = showcaseDishes[Math.max(0, curDishIdx)];
                addToBag(d.title, d.usd, d.inr);
            });
        }
    }

    /* ------------------------------------------------------------------
       7. Dual Opposite-Direction Kinetic Marquee
       ------------------------------------------------------------------ */
    var mq = document.querySelector('.dh-marquee');
    if (mq && !prefersReduced && hasGSAP) {
        var tws = [];
        mq.querySelectorAll('.dh-marquee__row').forEach(function(row, idx) {
            var tr = row.querySelector('.dh-marquee__track');
            if (!tr) {
                return;
            }
            var clone = tr.cloneNode(true);
            clone.setAttribute('aria-hidden', 'true');
            row.appendChild(clone);
            var dir = idx % 2 === 0 ? -1 : 1;
            if (dir === 1) {
                window.gsap.set(row, {
                    xPercent: -50
                });
            }
            tws.push(window.gsap.to(row, {
                xPercent: dir === -1 ? -50 : 0,
                duration: idx % 2 === 0 ? 34 : 40,
                ease: 'none',
                repeat: -1
            }));
        });
        if (hasST && tws.length) {
            window.ScrollTrigger.create({
                trigger: mq,
                start: 'top bottom',
                end: 'bottom top',
                onUpdate: function(self) {
                    var boost = Math.min(4.2, Math.abs(self.getVelocity()) / 420);
                    tws.forEach(function(tw) {
                        window.gsap.to(tw, {
                            timeScale: 1 + boost,
                            duration: 0.28,
                            overwrite: 'auto'
                        });
                        window.gsap.to(tw, {
                            timeScale: 1,
                            duration: 1.0,
                            delay: 0.25,
                            overwrite: false
                        });
                    });
                }
            });
        }
    }

    /* ------------------------------------------------------------------
       8. Frame-Accurate GOP-3 Scroll-Scrubbed Ghee & Spice Video (#ghee-film)
       ------------------------------------------------------------------ */
    var filmSec = document.getElementById('ghee-film');
    var filmVid = filmSec ? filmSec.querySelector('.dh-film__video') : null;
    var filmBar = filmSec ? filmSec.querySelector('.dh-film__bar-fill') : null;
    var filmPct = filmSec ? filmSec.querySelector('[data-film-pct]') : null;
    if (filmSec && filmVid && !prefersReduced && hasGSAP && hasST && window.innerWidth > 900) {
        filmVid.pause();
        var targetTime = 0;
        var vidReady = false;

        function onVidMeta() {
            vidReady = true;
        }
        if (filmVid.readyState >= 1) {
            vidReady = true;
        } else {
            filmVid.addEventListener('loadedmetadata', onVidMeta);
        }

        window.ScrollTrigger.create({
            trigger: filmSec,
            start: 'top top',
            end: '+=200%',
            pin: true,
            scrub: 0.4,
            anticipatePin: 1,
            onUpdate: function(self) {
                var p = self.progress;
                if (filmBar) {
                    filmBar.style.transform = 'scaleX(' + p.toFixed(3) + ')';
                }
                if (filmPct) {
                    filmPct.textContent = Math.round(p * 100) + '%';
                }
                if (vidReady && filmVid.duration) {
                    targetTime = p * Math.max(0.1, filmVid.duration - 0.08);
                    if (Math.abs(filmVid.currentTime - targetTime) > 0.02) {
                        try {
                            filmVid.currentTime = targetTime;
                        } catch (e) {}
                    }
                }
            }
        });
    } else if (filmVid) {
        filmVid.play().catch(function() {});
    }

    /* ------------------------------------------------------------------
       9. Eleven Spices Interactive Ledger
       ------------------------------------------------------------------ */
    var spiceItems = document.querySelectorAll('.dh-spice-item');
    var spImg = document.querySelector('.dh-spice-visual__img');
    var spTitle = document.querySelector('[data-sp-title]');
    var spDesc = document.querySelector('[data-sp-desc]');
    spiceItems.forEach(function(item) {
        function activate() {
            spiceItems.forEach(function(el) {
                el.classList.toggle('is-active', el === item);
            });
            if (spTitle) {
                spTitle.textContent = item.getAttribute('data-title') || '';
            }
            if (spDesc) {
                spDesc.textContent = item.getAttribute('data-desc') || '';
            }
            if (spImg) {
                var rot = item.getAttribute('data-rot') || '0';
                spImg.style.transform = 'rotate(' + rot + 'deg) scale(1.06)';
            }
        }
        item.addEventListener('mouseenter', activate);
        item.addEventListener('click', activate);
    });

    /* ------------------------------------------------------------------
       10. Interactive Bucket Biryani Configurator
       ------------------------------------------------------------------ */
    var bucketState = {
        sizeLabel: 'Family Bucket (4–5)',
        weight: '3.2 kg',
        baseUsd: 44,
        baseInr: 1299,
        protein: 'Chicken Dum',
        proteinAddUsd: 0,
        proteinAddInr: 0,
        starter: 'Chicken 65',
        starterUsd: 8,
        starterInr: 220,
        spice: 'Classic Royal'
    };

    function updateBucketSummary() {
        var totUsd = bucketState.baseUsd + bucketState.proteinAddUsd + bucketState.starterUsd;
        var totInr = bucketState.baseInr + bucketState.proteinAddInr + bucketState.starterInr;
        var totEl = document.querySelector('.dh-bucket-total');
        var metaEl = document.querySelector('.dh-bucket-meta');
        var imgEl = document.querySelector('.dh-bucket-stage img');
        if (totEl) {
            totEl.textContent = fmt(totUsd, totInr);
        }
        if (metaEl) {
            metaEl.textContent = bucketState.weight + ' · ' + bucketState.protein + ' · ' + bucketState.spice;
        }
        if (imgEl) {
            var sc = bucketState.weight === '1.8 kg' ? 0.92 : (bucketState.weight === '5.5 kg' ? 1.08 : 1);
            imgEl.style.transform = 'scale(' + sc + ')';
        }
    }

    document.querySelectorAll('[data-b-size]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-b-size]').forEach(function(b) {
                b.classList.toggle('is-active', b === btn);
            });
            bucketState.sizeLabel = btn.getAttribute('data-b-size');
            bucketState.weight = btn.getAttribute('data-weight');
            bucketState.baseUsd = parseFloat(btn.getAttribute('data-usd'));
            bucketState.baseInr = parseFloat(btn.getAttribute('data-inr'));
            updateBucketSummary();
        });
    });
    document.querySelectorAll('[data-b-protein]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-b-protein]').forEach(function(b) {
                b.classList.toggle('is-active', b === btn);
            });
            bucketState.protein = btn.getAttribute('data-b-protein');
            bucketState.proteinAddUsd = parseFloat(btn.getAttribute('data-usd') || '0');
            bucketState.proteinAddInr = parseFloat(btn.getAttribute('data-inr') || '0');
            updateBucketSummary();
        });
    });
    document.querySelectorAll('[data-b-starter]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-b-starter]').forEach(function(b) {
                b.classList.toggle('is-active', b === btn);
            });
            bucketState.starter = btn.getAttribute('data-b-starter');
            bucketState.starterUsd = parseFloat(btn.getAttribute('data-usd') || '0');
            bucketState.starterInr = parseFloat(btn.getAttribute('data-inr') || '0');
            updateBucketSummary();
        });
    });
    document.querySelectorAll('[data-b-spice]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            document.querySelectorAll('[data-b-spice]').forEach(function(b) {
                b.classList.toggle('is-active', b === btn);
            });
            bucketState.spice = btn.getAttribute('data-b-spice');
            updateBucketSummary();
        });
    });
    var addBucketBtn = document.querySelector('[data-add-bucket]');
    if (addBucketBtn) {
        addBucketBtn.addEventListener('click', function() {
            var label = bucketState.sizeLabel + ' (' + bucketState.protein + ' + ' + bucketState.starter + ')';
            var u = bucketState.baseUsd + bucketState.proteinAddUsd + bucketState.starterUsd;
            var r = bucketState.baseInr + bucketState.proteinAddInr + bucketState.starterInr;
            addToBag(label, u, r);
        });
    }

    /* ------------------------------------------------------------------
       11. Full 13-Product Menu Filters + Order Bag Drawer
       ------------------------------------------------------------------ */
    var bag = [];
    var toastEl = document.getElementById('dh-toast');
    var toastTimer = null;

    function showToast(msg) {
        if (!toastEl) {
            return;
        }
        toastEl.textContent = msg;
        toastEl.classList.add('is-show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function() {
            toastEl.classList.remove('is-show');
        }, 2000);
    }

    function addToBag(name, usd, inr) {
        var existing = bag.find(function(it) {
            return it.name === name;
        });
        if (existing) {
            existing.qty += 1;
        } else {
            bag.push({
                name: name,
                usd: usd,
                inr: inr,
                qty: 1
            });
        }
        renderBag();
        showToast('Added: ' + name);
    }

    function renderBag() {
        var countEl = document.querySelector('.dh-bag-count');
        var listEl = document.querySelector('.dh-drawer__items');
        var sumEl = document.querySelector('[data-bag-total]');
        var totalQty = 0,
            sumU = 0,
            sumR = 0;
        bag.forEach(function(it) {
            totalQty += it.qty;
            sumU += it.usd * it.qty;
            sumR += it.inr * it.qty;
        });
        if (countEl) {
            countEl.textContent = String(totalQty);
        }
        if (sumEl) {
            sumEl.textContent = fmt(sumU, sumR);
        }
        if (listEl) {
            if (!bag.length) {
                listEl.innerHTML = '<li style="color:var(--dh-ink-2);border:0;">Your feast bag is empty. Add Biryanis, Buckets, or Crispy 65 starters to begin.</li>';
            } else {
                listEl.innerHTML = bag.map(function(it, idx) {
                    return '<li><div><strong>' + it.name + '</strong><br><span style="color:var(--dh-gold-bright);font-size:13px;">' + fmt(it.usd * it.qty, it.inr * it.qty) + '</span></div>' +
                        '<span class="dh-drawer__qty"><button type="button" data-q="-1" data-i="' + idx + '">&minus;</button><span>' + it.qty + '</span><button type="button" data-q="1" data-i="' + idx + '">+</button></span></li>';
                }).join('');
                listEl.querySelectorAll('[data-q]').forEach(function(b) {
                    b.addEventListener('click', function() {
                        var idx = parseInt(b.getAttribute('data-i'), 10);
                        var d = parseInt(b.getAttribute('data-q'), 10);
                        bag[idx].qty += d;
                        if (bag[idx].qty <= 0) {
                            bag.splice(idx, 1);
                        }
                        renderBag();
                    });
                });
            }
        }
    }

    var drawerBg = document.getElementById('dh-bag-drawer');
    document.querySelectorAll('[data-open-bag]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            if (drawerBg) {
                drawerBg.hidden = false;
            }
        });
    });
    document.querySelectorAll('[data-close-bag]').forEach(function(btn) {
        btn.addEventListener('click', function() {
            if (drawerBg) {
                drawerBg.hidden = true;
            }
        });
    });
    if (drawerBg) {
        drawerBg.addEventListener('click', function(e) {
            if (e.target === drawerBg) {
                drawerBg.hidden = true;
            }
        });
    }
    var checkoutBtn = document.querySelector('[data-checkout-demo]');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (!bag.length) {
                showToast('Add at least one dish first');
                return;
            }
            showToast('Order preview ready · Piping hot in 35 mins!');
            if (drawerBg) {
                drawerBg.hidden = true;
            }
        });
    }

    document.querySelectorAll('.dh-add-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            addToBag(btn.getAttribute('data-name'), parseFloat(btn.getAttribute('data-usd')), parseFloat(btn.getAttribute('data-inr')));
            btn.classList.add('is-added');
            btn.textContent = '✓ Added';
            setTimeout(function() {
                btn.classList.remove('is-added');
                btn.textContent = '+ Add';
            }, 1200);
        });
    });

    document.querySelectorAll('.dh-filter-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
            var f = btn.getAttribute('data-cat');
            document.querySelectorAll('.dh-filter-btn').forEach(function(b) {
                b.classList.toggle('is-active', b === btn);
            });
            document.querySelectorAll('.dh-card').forEach(function(card) {
                var match = f === 'all' || card.getAttribute('data-cat') === f;
                card.classList.toggle('is-hidden', !match);
            });
        });
    });

    /* ------------------------------------------------------------------
       12. Pinned Horizontal Culinary Journey + FAQ Accordion
       ------------------------------------------------------------------ */
    var journey = document.getElementById('dum-journey');
    if (journey && !prefersReduced && hasGSAP && hasST && window.innerWidth > 900) {
        var jTrack = journey.querySelector('.dh-journey__track');
        if (jTrack) {
            var amt = function() {
                return Math.max(0, jTrack.scrollWidth - window.innerWidth + 48);
            };
            window.gsap.to(jTrack, {
                x: function() {
                    return -amt();
                },
                ease: 'none',
                scrollTrigger: {
                    trigger: journey,
                    start: 'top top',
                    end: function() {
                        return '+=' + (amt() + 200);
                    },
                    pin: true,
                    scrub: 1,
                    invalidateOnRefresh: true,
                    anticipatePin: 1
                }
            });
        }
    }

    document.querySelectorAll('.dh-faq__item').forEach(function(item, idx) {
        var btn = item.querySelector('.dh-faq__q');
        if (!btn) {
            return;
        }
        if (idx === 0) {
            item.classList.add('is-open');
        }
        btn.addEventListener('click', function() {
            item.classList.toggle('is-open');
        });
    });

    syncAllPrices();
}());