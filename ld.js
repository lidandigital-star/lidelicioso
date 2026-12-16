/* LiDelicioso · concept project by LiDan Digital. Nothing here is sent anywhere: the basket lives in this browser only. */
(function () {
	'use strict';
	var D = document, PR = {"croissant": {"id": "croissant", "n": "Butter croissant", "es": "Cruasán de mantequilla", "c": "morning", "p": 1.6, "d": "Flaky, golden and properly buttery. Our first batch leaves the oven at 7:00.", "a": ["gluten", "milk", "egg"], "o": "qty"}, "ensaimada": {"id": "ensaimada", "n": "Ensaïmada", "es": "Ensaimada", "c": "morning", "p": 2.2, "d": "A soft spiral of sweet dough, dusted with icing sugar. Light as a cloud.", "a": ["gluten", "egg"], "o": "qty"}, "napolitana": {"id": "napolitana", "n": "Chocolate napolitana", "es": "Napolitana de chocolate", "c": "morning", "p": 1.8, "d": "Crisp layers with a ribbon of dark chocolate inside.", "a": ["gluten", "milk", "egg", "soy"], "o": "qty"}, "cana": {"id": "cana", "n": "Cream caña", "es": "Caña de crema", "c": "morning", "p": 2.0, "d": "Puff pastry horns filled to the brim with vanilla custard.", "a": ["gluten", "milk", "egg"], "o": "qty"}, "magdalena": {"id": "magdalena", "n": "Lemon magdalenas", "es": "Magdalenas de limón", "c": "morning", "p": 1.2, "d": "Olive-oil muffins with lemon zest, the classic Spanish breakfast.", "a": ["gluten", "egg"], "o": "qty"}, "palmera": {"id": "palmera", "n": "Palmera", "es": "Palmera", "c": "morning", "p": 1.9, "d": "Caramelised heart-shaped puff pastry. Crunchy, sweet, irresistible.", "a": ["gluten", "milk"], "o": "qty"}, "santiago": {"id": "santiago", "n": "Tarta de Santiago", "es": "Tarta de Santiago", "c": "cakes", "p": 24.0, "d": "Gluten-free almond cake with the cross of Saint James in icing sugar.", "a": ["nuts", "egg"], "o": "cake"}, "cheesecake": {"id": "cheesecake", "n": "Burnt Basque cheesecake", "es": "Tarta de queso", "c": "cakes", "p": 28.0, "d": "Caramelised outside, creamy and wobbly inside. Our most loved cake.", "a": ["milk", "egg", "gluten"], "o": "cake"}, "lemon": {"id": "lemon", "n": "Lemon meringue tart", "es": "Tarta de limón y merengue", "c": "cakes", "p": 26.0, "d": "Sharp lemon curd from Alicante lemons, toasted Italian meringue.", "a": ["gluten", "milk", "egg"], "o": "cake"}, "chocoorange": {"id": "chocoorange", "n": "Chocolate & orange cake", "es": "Tarta de chocolate y naranja", "c": "cakes", "p": 30.0, "d": "Dark chocolate ganache with candied Valencia orange.", "a": ["gluten", "milk", "egg", "soy"], "o": "cake"}, "turron": {"id": "turron", "n": "Turrón de Alicante", "es": "Turrón duro", "c": "sweet", "p": 9.5, "d": "The hard, crunchy one: whole Marcona almonds, honey and egg white. 300 g bar.", "a": ["nuts", "egg"], "o": "qty"}, "jijona": {"id": "jijona", "n": "Turrón de Jijona", "es": "Turrón blando", "c": "sweet", "p": 9.5, "d": "The soft one: ground toasted almonds and honey, melts in your mouth. 300 g bar.", "a": ["nuts"], "o": "qty"}, "anis": {"id": "anis", "n": "Anise rings", "es": "Rollitos de anís", "c": "sweet", "p": 6.0, "d": "Crumbly anise cookies rolled in sugar. Box of 12.", "a": ["gluten", "egg"], "o": "qty"}, "almendras": {"id": "almendras", "n": "Candied almonds", "es": "Almendras garrapiñadas", "c": "sweet", "p": 5.0, "d": "Marcona almonds slowly caramelised in a copper pan. 200 g.", "a": ["nuts"], "o": "qty"}, "pan": {"id": "pan", "n": "Country loaf", "es": "Pan de pueblo", "c": "savory", "p": 2.4, "d": "Slow-fermented sourdough with a thick crust. Baked every morning.", "a": ["gluten"], "o": "qty"}, "empanadilla": {"id": "empanadilla", "n": "Tuna empanadillas", "es": "Empanadillas de atún", "c": "savory", "p": 2.2, "d": "Hand-crimped pastries with tuna, tomato and egg.", "a": ["gluten", "fish", "egg"], "o": "qty"}, "coca": {"id": "coca", "n": "Coca with vegetables", "es": "Coca de verduras", "c": "savory", "p": 3.5, "d": "Thin Valencian flatbread with roasted peppers, onion and tomato.", "a": ["gluten"], "o": "qty"}, "churros": {"id": "churros", "n": "Churros con chocolate", "es": "Churros con chocolate", "c": "churros", "p": 4.8, "d": "Six crisp churros with a cup of thick hot chocolate. From 17:00.", "a": ["gluten", "milk", "soy"], "o": "qty"}}, ALG = {"gluten": "Gluten", "milk": "Milk", "egg": "Egg", "nuts": "Nuts", "soy": "Soy", "fish": "Fish"};
	var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
	function $(s, r) { return (r || D).querySelector(s); }
	function $$(s, r) { return [].slice.call((r || D).querySelectorAll(s)); }
	function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
	function eur(v) { return '€' + (Math.round(v * 100) / 100).toFixed(2); }
	var FREE = 35;
	var SIZES = [['6', '6 people', 1], ['8', '8 people', 1.3], ['12', '12 people', 1.8]];

	/* ----- שעון אליקנטה ----- */
	function madrid(d) {
		d = d || new Date();
		var p = {}; new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', weekday: 'short', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
		var wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
		return { wd: wd, min: (+p.hour % 24) * 60 + (+p.minute), y: +p.year, m: +p.month, d: +p.day };
	}
	var HOURS = [[[480, 840]], [], [[450, 840], [1020, 1230]], [[450, 840], [1020, 1230]], [[450, 840], [1020, 1230]], [[450, 840], [1020, 1230]], [[450, 840], [1020, 1230]]];
	var DAYN = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
	function hm(m) { return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2); }
	function openNow(t) { return HOURS[t.wd].some(function (r) { return t.min >= r[0] && t.min < r[1]; }); }
	var OVEN = [[420, 'croissant', 'Butter croissants'], [480, 'ensaimada', 'Ensaïmadas'], [570, 'magdalena', 'Lemon magdalenas'], [660, 'pan', 'Country loaves'], [750, 'empanadilla', 'Tuna empanadillas'], [1050, 'churros', 'Churros'], [1110, 'napolitana', 'Napolitanas, 2nd batch']];
	function ovenToday(t) { if (!HOURS[t.wd].length) return []; var last = HOURS[t.wd][HOURS[t.wd].length - 1][1]; return OVEN.filter(function (o) { return o[0] < last; }); }

	/* ----- סל ----- */
	var cart = [];
	try { cart = JSON.parse(localStorage.getItem('ldso-cart') || '[]').filter(function (i) { return PR[i.id]; }); } catch (e) { cart = []; }
	function save() { try { localStorage.setItem('ldso-cart', JSON.stringify(cart)); } catch (e) {} paintCart(); D.dispatchEvent(new Event('cart')); }
	function unit(i) { var p = PR[i.id]; if (p.o !== 'cake') return p.p; var s = SIZES.filter(function (x) { return x[0] === i.size; })[0] || SIZES[0]; return Math.round(p.p * s[2] * 2) / 2; }
	function sub() { return cart.reduce(function (a, i) { return a + unit(i) * i.q; }, 0); }
	function count() { return cart.reduce(function (a, i) { return a + i.q; }, 0); }
	function add(id, q, size, msg) {
		q = q || 1; var k = id + '|' + (size || '') + '|' + (msg || ''), f = cart.filter(function (i) { return i.k === k; })[0];
		if (f) f.q += q; else cart.push({ k: k, id: id, q: q, size: size || '', msg: msg || '' });
		save(); toast(PR[id].n + ' added to your basket');
		var b = $('.cartb'); if (b && !reduce) { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); }
	}
	function setQ(k, q) { cart = cart.map(function (i) { if (i.k === k) i.q = q; return i; }).filter(function (i) { return i.q > 0; }); save(); }
	function line(i, rm) {
		var p = PR[i.id], opt = (i.size ? i.size + ' people' : '') + (i.msg ? ' · “' + esc(i.msg) + '”' : '');
		return '<div class="ci"><img src="p-' + i.id + '.svg" alt="" width="64" height="64"><div><b>' + esc(p.n) + '</b><small>' + (opt || eur(unit(i)) + ' each') + '</small></div>' +
			'<div class="qty"><button type="button" data-q="' + esc(i.k) + '" data-d="-1" aria-label="One less ' + esc(p.n) + '">−</button><span aria-label="Quantity">' + i.q + '</span><button type="button" data-q="' + esc(i.k) + '" data-d="1" aria-label="One more ' + esc(p.n) + '">+</button></div>' +
			(rm ? '<b class="pr">' + eur(unit(i) * i.q) + '</b><button type="button" class="rm" data-rm="' + esc(i.k) + '" aria-label="Remove ' + esc(p.n) + '">Remove</button>' : '') + '</div>';
	}
	function paintCart() {
		var n = count(), c = $('.cartb .cnt'), b = $('.cartb');
		if (c) { c.textContent = n; c.classList.toggle('on', n > 0); }
		if (b) b.setAttribute('aria-label', 'Open basket, ' + n + (n === 1 ? ' item' : ' items'));
		var body = $('.dr-b'); if (!body) return;
		body.innerHTML = cart.length ? cart.map(function (i) { return line(i); }).join('') : '<div class="dr-empty"><b>Vacía</b>Your basket is empty. The ensaïmadas are waiting.</div>';
		var s = sub(), left = FREE - s;
		$('.dr-f .sub').textContent = eur(s);
		$('.free p').innerHTML = s <= 0 ? 'Free delivery on orders over <b>' + eur(FREE) + '</b>.' : left > 0 ? 'Add <b>' + eur(left) + '</b> more for free delivery.' : '<b>You’ve got free delivery!</b>';
		$('.free .bar i').style.width = Math.min(100, s / FREE * 100) + '%';
		var ck = $('.dr-f .btn'); if (ck) { ck.toggleAttribute('aria-disabled', !cart.length); ck.style.pointerEvents = cart.length ? '' : 'none'; ck.style.opacity = cart.length ? '' : '.4'; }
	}
	D.addEventListener('click', function (e) {
		var q = e.target.closest('[data-q]'); if (q) { var it = cart.filter(function (i) { return i.k === q.dataset.q; })[0]; if (it) setQ(it.k, it.q + (+q.dataset.d)); return; }
		var a = e.target.closest('[data-add]'); if (a) { add(a.dataset.add); a.classList.add('done'); var t = a.innerHTML; a.innerHTML = 'Added ✓'; setTimeout(function () { a.classList.remove('done'); a.innerHTML = t; }, 1400); return; }
		var d = e.target.closest('[data-detail]'); if (d) { detail(d.dataset.detail, d); return; }
		if (e.target.closest('[data-open-cart]')) { openCart(); return; }
		if (e.target.closest('[data-close-cart]')) { closeCart(); return; }
		var bur = e.target.closest('.bur'); if (bur) { var h = $('.hd'), on = !h.classList.contains('open'); h.classList.toggle('open', on); bur.setAttribute('aria-expanded', on); return; }
		if (e.target.closest('.mnav a')) { $('.hd').classList.remove('open'); $('.bur').setAttribute('aria-expanded', 'false'); }
	});
	var lastF = null;
	function openCart() { lastF = D.activeElement; $('#cart').hidden = false; $('.scrim').hidden = false; $('#cart').focus(); D.body.style.overflow = 'hidden'; }
	function closeCart() { $('#cart').hidden = true; $('.scrim').hidden = true; D.body.style.overflow = ''; if (lastF) lastF.focus(); }
	D.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; if (!$('#cart').hidden) closeCart(); var m = $('.modal:not([hidden])'); if (m && m.id === 'pd') closeModal(m); });
	var tt; function toast(s) { var t = $('.toast'); t.textContent = s; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(function () { t.classList.remove('on'); }, 2200); }

	/* ----- חלון מוצר ----- */
	var mLast = null;
	function closeModal(m) { m.hidden = true; D.body.style.overflow = ''; if (mLast) mLast.focus(); }
	function detail(id, from) {
		var p = PR[id], m = $('#pd');
		if (!m) { m = D.createElement('div'); m.className = 'modal'; m.id = 'pd'; m.hidden = true; m.setAttribute('role', 'dialog'); m.setAttribute('aria-modal', 'true'); m.setAttribute('aria-labelledby', 'pd-t'); m.innerHTML = '<div class="md-in"></div>'; D.body.appendChild(m); }
		mLast = from; var st = { q: 1, size: '8', msg: '' };
		var cake = p.o === 'cake';
		function price() { return (cake ? Math.round(p.p * SIZES.filter(function (x) { return x[0] === st.size; })[0][2] * 2) / 2 : p.p) * st.q; }
		$('.md-in', m).innerHTML = '<button type="button" class="x md-x" aria-label="Close">×</button><img src="p-' + id + '.svg" alt="' + esc(p.n) + '" width="400" height="400"><div class="md-b"><p class="es" lang="es">' + esc(p.es) + '</p><h2 id="pd-t">' + esc(p.n) + '</h2><p class="pd" style="display:block">' + esc(p.d) + '</p>' +
			'<ul class="alg" style="display:flex" aria-label="Allergens">' + p.a.map(function (a) { return '<li>' + ALG[a] + '</li>'; }).join('') + '</ul>' +
			(cake ? '<div class="opt"><p>Size</p><div class="sizes" role="radiogroup" aria-label="Size">' + SIZES.map(function (s) { return '<button type="button" role="radio" data-s="' + s[0] + '" aria-checked="' + (s[0] === st.size) + '"><b>' + s[1] + '</b><small>' + eur(Math.round(p.p * s[2] * 2) / 2) + '</small></button>'; }).join('') + '</div></div>' +
				'<label class="fld opt"><span>Message on the cake (optional)</span><input id="msg" maxlength="24" placeholder="¡Feliz cumpleaños, Ana!" autocomplete="off"></label><p class="note">Cakes need 24 hours’ notice: the earliest slot is tomorrow.</p>' : '') +
			(id === 'churros' ? '<p class="note">Churros are fried to order from 17:00, delivered hot within the city centre.</p>' : '') +
			'<div class="md-add"><div class="qty"><button type="button" class="mq" data-dd="-1" aria-label="Less">−</button><span class="mqv">1</span><button type="button" class="mq" data-dd="1" aria-label="More">+</button></div><button type="button" class="btn red md-ok">Add · <span class="mp">' + eur(price()) + '</span></button></div></div>';
		m.hidden = false; D.body.style.overflow = 'hidden';
		function upd() { $('.mqv', m).textContent = st.q; $('.mp', m).textContent = eur(price()); }
		$('.md-x', m).onclick = function () { closeModal(m); };
		m.onclick = function (e) { if (e.target === m) closeModal(m); };
		$$('.mq', m).forEach(function (b) { b.onclick = function () { st.q = Math.max(1, Math.min(20, st.q + (+b.dataset.dd))); upd(); }; });
		$$('.sizes button', m).forEach(function (b) { b.onclick = function () { st.size = b.dataset.s; $$('.sizes button', m).forEach(function (x) { x.setAttribute('aria-checked', x === b); }); upd(); }; });
		var mi = $('#msg', m); if (mi) mi.oninput = function () { st.msg = mi.value.trim(); };
		$('.md-ok', m).onclick = function () { add(id, st.q, cake ? st.size : '', cake ? st.msg : ''); closeModal(m); };
		$('.md-x', m).focus();
	}

	/* ----- דף הבית ----- */
	function home() {
		var t = madrid(), live = $('#live'), list = ovenToday(t);
		var nowI = -1, nextI = -1;
		list.forEach(function (o, i) { if (t.min >= o[0] && t.min < o[0] + 45) nowI = i; if (nextI < 0 && o[0] > t.min) nextI = i; });
		var open = openNow(t);
		if (live) {
			var txt;
			if (!HOURS[t.wd].length) txt = '<i></i><span>We’re closed on Mondays. <b>The oven is back tomorrow at 07:00.</b></span>';
			else if (nowI > -1) txt = '<i></i><span>Out of the oven now: <b>' + esc(list[nowI][2]) + '</b></span>';
			else if (nextI > -1) { var mm = list[nextI][0] - t.min; txt = '<i></i><span>' + (open ? 'Open now' : 'Opening soon') + ' · next batch: <b>' + esc(list[nextI][2]) + '</b> in ' + (mm >= 60 ? Math.floor(mm / 60) + ' h ' + (mm % 60) + ' min' : mm + ' min') + '</span>'; }
			else txt = '<i></i><span>' + (open ? 'Open now · ' : 'Closed for today · ') + '<b>Preorder for tomorrow morning</b></span>';
			live.innerHTML = txt; live.classList.toggle('closed', !open);
		}
		var ov = $('#ov');
		if (ov) {
			var all = list.length ? list : OVEN;
			$('.ov-now', ov).textContent = list.length ? (nowI > -1 ? 'Out now: ' + list[nowI][2] : nextI > -1 ? 'Next out: ' + list[nextI][2] + ' at ' + hm(list[nextI][0]) : 'All batches are done for today') : 'Closed today. This is tomorrow’s oven.';
			$('.ov-l', ov).innerHTML = all.map(function (o, i) {
				var cls = list.length ? (i === nowI ? 'now' : t.min > o[0] + 45 ? 'done' : i === nextI ? 'next' : '') : '';
				return '<li class="' + cls + '"><span class="ov-t">' + hm(o[0]) + '</span><button type="button" class="ov-c" data-add="' + o[1] + '" aria-label="' + esc(o[2]) + ', out at ' + hm(o[0]) + '. Add to basket"><img src="p-' + o[1] + '.svg" alt="" width="200" height="200" loading="lazy"><b>' + esc(o[2]) + '</b><small>' + eur(PR[o[1]].p) + (cls === 'done' ? ' · baked today' : '') + '</small></button></li>';
			}).join('');
		}
		var hrs = $('#hours');
		if (hrs) hrs.innerHTML = [2, 3, 4, 5, 6, 0, 1].map(function (wd) { var h = HOURS[wd]; return '<div class="' + (wd === t.wd ? 'today' : '') + '"><dt>' + DAYN[wd] + (wd === t.wd ? ' (today)' : '') + '</dt><dd>' + (h.length ? h.map(function (r) { return hm(r[0]) + '–' + hm(r[1]); }).join(', ') : 'Closed') + '</dd></div>'; }).join('');
		if (!home.z) { home.z = 1; zonesUI(); }
	}
	var HOODS = [['Centro', 1, 322, 280], ['Ensanche', 1, 206, 262], ['Benalúa', 1, 250, 352], ['Mercado', 1, 270, 236], ['San Blas', 2, 170, 318], ['Carolinas', 2, 238, 196], ['Albufereta', 2, 356, 196], ['Garbinet', 2, 236, 116], ['Playa de San Juan', 3, 412, 82], ['Cabo de las Huertas', 3, 446, 136], ['San Vicente', 3, 80, 170], ['Babel', 2, 196, 404]];
	var ZONES = { 1: [2.5, '20–30 min', 10], 2: [3.9, '30–40 min', 15], 3: [5.9, '40–55 min', 20] };
	var SHOP = [292, 318];
	function mapSVG() {
		var s = '<defs><pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse"><path d="M26 0H0V26" fill="none" stroke="#E6D9C6" stroke-width="1"/></pattern></defs>' +
			'<rect width="520" height="520" fill="#9CC3D9"/>' +
			'<path d="M0 0 H520 L470 60 L432 118 L470 168 L420 200 L380 250 L345 296 L332 360 L300 420 L250 520 H0Z" fill="#F4EADB"/><path d="M0 0 H520 L470 60 L432 118 L470 168 L420 200 L380 250 L345 296 L332 360 L300 420 L250 520 H0Z" fill="url(#grid)"/>' +
			'<path d="M520 0 L470 60 L432 118 L470 168 L420 200 L380 250 L345 296 L332 360 L300 420 L250 520" fill="none" stroke="#E9D4B4" stroke-width="10"/>' +
			'<g fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".9"><path d="M60 330 C 140 320 220 300 300 300"/><path d="M180 60 C 220 160 250 240 292 318"/><path d="M40 210 C 140 230 230 260 300 300"/><path d="M300 300 C 330 240 360 200 380 180"/></g>' +
			'<path d="M332 330 l 40 6 l -6 34 l -40 -4Z" fill="#DCEAF2" stroke="#fff" stroke-width="3"/>' +
			'<g class="zr" id="zr"></g>';
		[3, 2, 1].forEach(function (z) { var r = { 1: 82, 2: 168, 3: 270 }[z]; s += '<circle class="zr z' + z + '" cx="' + SHOP[0] + '" cy="' + SHOP[1] + '" r="' + r + '" fill="' + ['', '#E45D50', '#E45D50', '#E45D50'][z] + '" fill-opacity="' + [0, .16, .09, .05][z] + '" stroke="#E45D50" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="6 6"/>'; });
		s += '<path id="route" d="" fill="none" stroke="#2A211D" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>';
		HOODS.forEach(function (h, i) { s += '<g class="hood" data-i="' + i + '" tabindex="-1"><circle cx="' + h[2] + '" cy="' + h[3] + '" r="6" fill="#fff" stroke="#2A211D" stroke-width="2.5"/><text x="' + (h[2] + 10) + '" y="' + (h[3] + 4) + '" font-family="Inter,sans-serif" font-size="12.5" fill="#2A211D" stroke="#F4EADB" stroke-width="3" paint-order="stroke"' + (h[2] > 380 ? ' text-anchor="end" dx="-20"' : '') + '>' + esc(h[0]) + '</text></g>'; });
		s += '<g transform="translate(' + (SHOP[0] - 16) + ' ' + (SHOP[1] - 40) + ')"><g class="pin"><path d="M16 0C7 0 0 7 0 16c0 12 16 26 16 26s16-14 16-26C32 7 25 0 16 0Z" fill="#E45D50"/><circle cx="16" cy="16" r="6" fill="#fff"/></g></g>' +
			'<text x="' + (SHOP[0] + 20) + '" y="' + (SHOP[1] + 8) + '" font-family="Georgia,serif" font-style="italic" font-size="16" fill="#B83D32" text-anchor="start" stroke="#F4EADB" stroke-width="4" paint-order="stroke">LiDelicioso</text>' +
			'<g id="rider" opacity="0"><circle r="11" fill="#2A211D"/><circle r="5" fill="#E45D50"/></g>' +
			'<text x="470" y="470" font-family="Georgia,serif" font-style="italic" font-size="22" fill="#fff" text-anchor="middle">Mediterráneo</text>';
		return s;
	}
	function zonesUI() {
		var zb = $('.zones'), map = $('.map'); if (!zb || !map) return;
		map.innerHTML = mapSVG();
		zb.innerHTML = HOODS.map(function (h, i) { return '<button type="button" role="radio" aria-checked="false" data-h="' + i + '">' + esc(h[0]) + '</button>'; }).join('');
		function pick(i) {
			var h = HOODS[i], z = ZONES[h[1]];
			$$('button', zb).forEach(function (b) { b.setAttribute('aria-checked', +b.dataset.h === i); });
			$$('.hood', map).forEach(function (g) { g.classList.toggle('on', +g.dataset.i === i); });
			$$('.zr', map).forEach(function (c) { if (c.classList.contains('z1') || c.classList.contains('z2') || c.classList.contains('z3')) c.setAttribute('stroke-width', c.classList.contains('z' + h[1]) ? 3.5 : 1.5); });
			$('.zinfo').innerHTML = '<div><small>Zone</small><b>' + h[1] + '</b></div><div><small>Delivery</small><b>' + eur(z[0]) + '</b></div><div><small>Arrives in</small><b>' + z[1] + '</b></div><p>Minimum order ' + eur(z[2]) + '. Free delivery over ' + eur(FREE) + '. ' + (h[1] === 1 ? 'Churros travel hot to this zone.' : '') + '</p>';
			var mx = (SHOP[0] + h[2]) / 2 + (h[3] - SHOP[1]) * .15, my = (SHOP[1] + h[3]) / 2 - (h[2] - SHOP[0]) * .15, d = 'M' + SHOP[0] + ' ' + SHOP[1] + ' Q' + mx + ' ' + my + ' ' + h[2] + ' ' + h[3];
			$('#route', map).setAttribute('d', d);
			var r = $('#rider', map); r.setAttribute('opacity', '1');
			var old = r.querySelector('animateMotion'); if (old) old.remove();
			if (reduce) { r.setAttribute('transform', 'translate(' + h[2] + ' ' + h[3] + ')'); return; }
			var am = D.createElementNS('http://www.w3.org/2000/svg', 'animateMotion'); am.setAttribute('dur', '1.6s'); am.setAttribute('fill', 'freeze'); am.setAttribute('path', d); am.setAttribute('begin', 'indefinite'); am.setAttribute('calcMode', 'spline'); am.setAttribute('keyTimes', '0;1'); am.setAttribute('keySplines', '.4 0 .2 1');
			r.appendChild(am); try { am.beginElement(); } catch (e) {}
		}
		zb.addEventListener('click', function (e) { var b = e.target.closest('[data-h]'); if (b) pick(+b.dataset.h); });
		map.addEventListener('click', function (e) { var g = e.target.closest('.hood'); if (g) pick(+g.dataset.i); });
		pick(0);
	}

	/* ----- חנות ----- */
	function shop() {
		var cat = 'all', q = $('#q'), grid = $('#grid');
		function run() {
			var s = (q.value || '').trim().toLowerCase(), n = 0;
			$$('.pc', grid).forEach(function (c) { var ok = (cat === 'all' || c.dataset.cat === cat) && (!s || c.dataset.name.indexOf(s) > -1); c.hidden = !ok; if (ok) n++; });
			$('.count').textContent = n + (n === 1 ? ' product' : ' products');
			$('.empty').hidden = n > 0;
		}
		$$('.chips button').forEach(function (b) { b.addEventListener('click', function () { cat = b.dataset.cat; $$('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); run(); }); });
		q.addEventListener('input', run);
		var h = location.hash.slice(1); if (h) { var b = $('.chips [data-cat="' + h + '"]'); if (b) { cat = h; $$('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); } }
		run();
	}

	/* ----- קופה ----- */
	function checkout() {
		var st = { mode: 'delivery', zone: -1, day: -1, slot: -1, pay: 'card' };
		var zs = $('#zone');
		zs.innerHTML = '<option value="">Choose your neighbourhood</option>' + HOODS.map(function (h, i) { return '<option value="' + i + '">' + esc(h[0]) + ' · zone ' + h[1] + ' · ' + eur(ZONES[h[1]][0]) + '</option>'; }).join('');
		function hasCake() { return cart.some(function (i) { return PR[i.id].o === 'cake'; }); }
		function hasChurros() { return cart.some(function (i) { return i.id === 'churros'; }); }
		function fee() { if (st.mode !== 'delivery' || st.zone < 0) return 0; return sub() >= FREE ? 0 : ZONES[HOODS[st.zone][1]][0]; }
		function days() {
			var t = madrid(), out = [];
			for (var k = 0; k < 3; k++) { var dt = new Date(Date.now() + k * 864e5), m = madrid(dt); out.push({ k: k, wd: m.wd, label: k === 0 ? 'Today' : k === 1 ? 'Tomorrow' : DAYN[m.wd].slice(0, 3), date: m.d + '/' + m.m }); }
			return out;
		}
		function slotsFor(dy) {
			var t = madrid(), lead = st.mode === 'delivery' ? 45 : 20, res = [];
			HOURS[dy.wd].forEach(function (r) { for (var m = r[0] + 30; m <= r[1] - 30; m += 30) res.push(m); });
			return res.map(function (m) {
				var why = '';
				if (dy.k === 0 && m < t.min + lead) why = 'past';
				if (hasCake() && dy.k === 0) why = 'cake';
				if (hasCake() && dy.k === 1 && m < t.min) why = 'cake';
				if (hasChurros() && m < 1020) why = 'churros';
				return { m: m, why: why };
			});
		}
		function paintItems() {
			$('.co-items').innerHTML = cart.length ? cart.map(function (i) { return line(i, true); }).join('') : '<div class="dr-empty"><b>Vacía</b>Your basket is empty. <a href="shop.html">Visit the shop</a>.</div>';
			$('.co-lines').innerHTML = cart.map(function (i) { return '<div><span>' + i.q + ' × ' + esc(PR[i.id].n) + (i.size ? ' (' + i.size + ')' : '') + '</span><b>' + eur(unit(i) * i.q) + '</b></div>'; }).join('') || '<div><span>Nothing yet</span></div>';
			var s = sub(), f = fee();
			$('.t-sub').textContent = eur(s);
			$('.t-del').textContent = st.mode === 'pickup' ? 'Pickup · free' : st.zone < 0 ? 'Choose a zone' : f === 0 ? 'Free' : eur(f);
			$('.t-tot').textContent = eur(s + f);
		}
		function paintZone() {
			var zl = $('.zline');
			if (st.zone < 0) { zl.innerHTML = 'We deliver across Alicante, San Vicente and Playa de San Juan.'; return; }
			var h = HOODS[st.zone], z = ZONES[h[1]], s = sub();
			zl.innerHTML = 'Zone ' + h[1] + ' · <b>' + (s >= FREE ? 'free delivery' : eur(z[0])) + '</b> · arrives in ' + z[1] + (s < z[2] ? ' · <b>minimum order ' + eur(z[2]) + '</b>' : '');
		}
		function paintDays() {
			var ds = days(), wrap = $('.days');
			wrap.innerHTML = ds.map(function (d) { var any = slotsFor(d).some(function (x) { return !x.why; }); return '<button type="button" role="radio" data-day="' + d.k + '" aria-checked="' + (st.day === d.k) + '"' + (any ? '' : ' disabled') + '>' + d.label + '<small>' + d.date + '</small></button>'; }).join('');
			if (st.day < 0 || !slotsFor(ds[st.day]).some(function (x) { return !x.why; })) { var f = ds.filter(function (d) { return slotsFor(d).some(function (x) { return !x.why; }); })[0]; st.day = f ? f.k : -1; st.slot = -1; $$('.days button').forEach(function (b) { b.setAttribute('aria-checked', +b.dataset.day === st.day); }); }
			paintSlots();
		}
		function paintSlots() {
			var ds = days(), w = $('.slots'), n = $('.snote');
			if (st.day < 0) { w.innerHTML = ''; n.textContent = 'No slots in the next 3 days.'; return; }
			var sl = slotsFor(ds[st.day]);
			if (st.slot > -1 && !sl.some(function (x) { return x.m === st.slot && !x.why; })) st.slot = -1;
			w.innerHTML = sl.map(function (x) { return '<button type="button" role="radio" data-slot="' + x.m + '" aria-checked="' + (st.slot === x.m) + '"' + (x.why ? ' disabled' : '') + '>' + hm(x.m) + '–' + hm(x.m + 30) + '</button>'; }).join('') || '<p class="snote">Closed that day.</p>';
			var notes = [];
			if (hasCake()) notes.push('Cakes need 24 hours, so the earliest slot is tomorrow.');
			if (hasChurros()) notes.push('Churros are fried from 17:00, so only afternoon slots.');
			if (ds[st.day] && ds[st.day].wd === 0) notes.push('Sunday: mornings only.');
			n.textContent = notes.join(' ');
		}
		var PAY = [['card', 'Card', 'Visa, Mastercard, Amex', 'VISA'], ['apple', 'Apple Pay', 'Touch or Face ID', 'Pay'], ['google', 'Google Pay', 'Saved cards', 'G Pay'], ['bizum', 'Bizum', 'With your phone number', 'bizum'], ['cash', 'Cash', 'On delivery', '€']];
		function paintPay() {
			var cashL = st.mode === 'pickup' ? 'At the counter' : 'On delivery';
			$('.pay').innerHTML = PAY.map(function (p) { return '<button type="button" role="radio" data-pay="' + p[0] + '" aria-checked="' + (st.pay === p[0]) + '"><span class="ic" aria-hidden="true">' + p[3] + '</span><b>' + p[1] + '</b><small>' + (p[0] === 'cash' ? cashL : p[2]) + '</small></button>'; }).join('');
			var box = $('.paybox'), x = st.pay;
			box.innerHTML = x === 'card' ? '<div class="card" aria-label="Demo card"><span class="chip"></span><span class="num">•••• •••• •••• 4242</span><span class="row2"><span>DEMO CARD</span><span>12/29</span></span></div><p class="pnote">In a real shop, a secure payment page from the bank or payment provider opens here. This demo never asks for card details.</p>'
				: x === 'apple' || x === 'google' ? '<p class="pnote">In a real shop, the ' + (x === 'apple' ? 'Apple Pay' : 'Google Pay') + ' sheet opens on your device to confirm. Nothing opens in this demo.</p>'
				: x === 'bizum' ? '<p class="pnote">With Bizum you confirm the payment in your bank’s app using your phone number. In this demo nothing is charged.</p>'
				: '<p class="pnote">' + (st.mode === 'pickup' ? 'Pay at the counter when you pick up.' : 'Pay the rider in cash. Exact change appreciated, ¡gracias!') + '</p>';
		}
		function all() { paintItems(); paintZone(); paintDays(); paintPay(); }
		D.addEventListener('cart', all);
		$('.co-items').addEventListener('click', function (e) { var r = e.target.closest('[data-rm]'); if (r) setQ(r.dataset.rm, 0); });
		$$('.seg button').forEach(function (b) { b.addEventListener('click', function () { st.mode = b.dataset.mode; $$('.seg button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); $('.f-del').hidden = st.mode !== 'delivery'; all(); }); });
		zs.addEventListener('change', function () { st.zone = zs.value === '' ? -1 : +zs.value; zs.closest('.fld').classList.remove('bad'); paintZone(); paintItems(); });
		$('.days').addEventListener('click', function (e) { var b = e.target.closest('[data-day]'); if (!b || b.disabled) return; st.day = +b.dataset.day; st.slot = -1; $$('.days button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); paintSlots(); });
		$('.slots').addEventListener('click', function (e) { var b = e.target.closest('[data-slot]'); if (!b || b.disabled) return; st.slot = +b.dataset.slot; $$('.slots button').forEach(function (x) { x.setAttribute('aria-checked', x === b); }); });
		$('.pay').addEventListener('click', function (e) { var b = e.target.closest('[data-pay]'); if (!b) return; st.pay = b.dataset.pay; paintPay(); });
		$$('#addr,#nm,#ph').forEach(function (i) { i.addEventListener('input', function () { i.closest('.fld').classList.remove('bad'); }); });
		$('#place').addEventListener('click', function () {
			var errs = [], bad = function (sel) { var f = $(sel).closest('.fld'); f.classList.add('bad'); return $(sel); }, first = null;
			if (!cart.length) errs.push('Your basket is empty.');
			if (st.mode === 'delivery') {
				if (st.zone < 0) { errs.push('Choose your neighbourhood.'); first = first || bad('#zone'); }
				else if (sub() < ZONES[HOODS[st.zone][1]][2]) errs.push('The minimum order for this zone is ' + eur(ZONES[HOODS[st.zone][1]][2]) + '.');
				if ($('#addr').value.trim().length < 4) { errs.push('Add your street and number.'); first = first || bad('#addr'); }
			}
			if (st.slot < 0) errs.push('Choose a time slot.');
			if ($('#nm').value.trim().length < 2) { errs.push('Add your name.'); first = first || bad('#nm'); }
			if ($('#ph').value.replace(/\D/g, '').length < 9) { errs.push('Add a phone number (9 digits or more).'); first = first || bad('#ph'); }
			$('.err').textContent = errs.join(' ');
			if (errs.length) { if (first) first.focus(); return; }
			done();
		});
		function done() {
			var ds = days()[st.day], s = sub(), f = fee(), nm = $('#nm').value.trim().split(' ')[0], id = 'LDS-' + (Math.floor(Math.random() * 9000) + 1000);
			var steps = st.mode === 'delivery' ? [['✓', 'Received'], ['♨', 'In the oven'], ['▣', 'Boxed'], ['🚲', 'On the bike']] : [['✓', 'Received'], ['♨', 'In the oven'], ['▣', 'Boxed'], ['★', 'Ready']];
			var m = $('#done'); m.hidden = false; D.body.style.overflow = 'hidden';
			$('.md-in', m).className = 'md-in ok-in';
			$('.md-in', m).innerHTML = '<p class="kick" lang="es">¡Gracias, ' + esc(nm) + '!</p><h2 id="dn-t">Your order is <em>in the oven</em>.</h2><p class="ord">Order ' + id + ' · ' + ds.label + ' ' + hm(st.slot) + '–' + hm(st.slot + 30) + ' · ' + (st.mode === 'delivery' ? 'Delivery to ' + esc(HOODS[st.zone][0]) : 'Pickup at Carrer del Forn 7') + '</p>' +
				'<ol class="trk">' + steps.map(function (x, i) { return '<li' + (i === 0 ? ' class="on"' : '') + '><i aria-hidden="true">' + x[0] + '</i>' + x[1] + '</li>'; }).join('') + '</ol>' +
				'<div class="ok-sum">' + cart.map(function (i) { return '<div><span>' + i.q + ' × ' + esc(PR[i.id].n) + '</span><b>' + eur(unit(i) * i.q) + '</b></div>'; }).join('') + '<div><span>' + (st.mode === 'delivery' ? 'Delivery' : 'Pickup') + '</span><b>' + (f ? eur(f) : 'Free') + '</b></div><div><span><b>Total</b> · ' + PAY.filter(function (p) { return p[0] === st.pay; })[0][1] + '</span><b>' + eur(s + f) + '</b></div></div>' +
				'<p class="ok-demo">This is a demo: no order was placed, nothing was sent and no payment was taken.</p><div class="acts"><a class="btn red" href="index.html">Back to LiDelicioso</a></div>';
			var trk = $('.trk', m), lis = $$('li', trk), k = 0;
			trk.style.setProperty('--p', 0);
			var iv = setInterval(function () { k++; if (k >= lis.length) { clearInterval(iv); return; } lis[k].classList.add('on'); trk.style.setProperty('--p', k / (lis.length - 1)); }, reduce ? 10 : 1300);
			cart = []; save();
			$('h2', m).setAttribute('tabindex', '-1'); $('h2', m).focus();
		}
		all();
	}

	paintCart();
	var pg = D.body.dataset.page;
	if (pg === 'home') { home(); setInterval(home, 60000); }
	if (pg === 'shop') shop();
	if (pg === 'checkout') checkout();
})();
