// ===== 12 UNIT KAMERA + PATH FOTO LOKAL (AUTO FALLBACK KE SVG) =====
// ===== 12 UNIT KAMERA + PATH FOTO LOKAL (AUTO FALLBACK KE SVG) =====
const CAMERAS = [
  { id: 'cam-1',  name: 'Canon 60D',        brand: 'Canon',    type: 'DSLR',       price: 110000, rating: 4.8, img: 'images/canon-60d.jpg',    specs: ['18MP APS-C CMOS', 'Layar Flip LCD', 'Full HD 1080p'] },
  { id: 'cam-2',  name: 'Canon 800D #1',    brand: 'Canon',    type: 'DSLR',       price: 135000, rating: 4.9, img: 'images/canon-800d-1.jpg', specs: ['24.2MP Dual Pixel AF', '45-Point Cross-Type', 'Wi-Fi / Bluetooth'] },
  { id: 'cam-3',  name: 'Canon 750D #1',    brand: 'Canon',    type: 'DSLR',       price: 125000, rating: 4.8, img: 'images/canon-750d-1.jpg', specs: ['24.2MP APS-C', 'Hybrid CMOS AF III', 'Touchscreen Flip'] },
  { id: 'cam-4',  name: 'Canon 1300D',      brand: 'Canon',    type: 'DSLR',       price: 95000,  rating: 4.7, img: 'images/canon-1300d.jpg',  specs: ['18MP APS-C', 'Wi-Fi & NFC', 'Cocok untuk Pemula'] },
  { id: 'cam-5',  name: 'Canon 1200D',      brand: 'Canon',    type: 'DSLR',       price: 90000,  rating: 4.6, img: 'images/canon-1200d.jpg',  specs: ['18MP APS-C', 'DIGIC 4 Processor', 'Full HD Video'] },
  { id: 'cam-6',  name: 'Fujifilm XA 5 #1', brand: 'Fujifilm', type: 'Mirrorless', price: 145000, rating: 4.9, img: 'images/fuji-xa5-1.jpg',   specs: ['24.2MP Sensor', '4K Video Recording', 'Desain Retro Estetik'] },
  { id: 'cam-7',  name: 'Fujifilm XA 3',    brand: 'Fujifilm', type: 'Mirrorless', price: 125000, rating: 4.8, img: 'images/fuji-xa3.jpg',     specs: ['24.2MP APS-C', 'Layar Lipat 180°', 'Film Simulation'] },
  { id: 'cam-8',  name: 'Canon M10 #1',     brand: 'Canon',    type: 'Mirrorless', price: 115000, rating: 4.8, img: 'images/canon-m10-1.jpg',  specs: ['18MP APS-C', 'Ringkas & Ringan', 'Wi-Fi Instant Share'] },
  { id: 'cam-9',  name: 'Canon 800D #2',    brand: 'Canon',    type: 'DSLR',       price: 135000, rating: 4.9, img: 'images/canon-800d-2.jpg', specs: ['24.2MP Dual Pixel AF', 'Mic Input 3.5mm', 'Unit Cadangan #2'] },
  { id: 'cam-10', name: 'Canon 750D #2',    brand: 'Canon',    type: 'DSLR',       price: 125000, rating: 4.8, img: 'images/canon-750d-2.jpg', specs: ['24.2MP APS-C', 'Full HD 1080p', 'Unit Cadangan #2'] },
  { id: 'cam-11', name: 'Fujifilm XA 5 #2', brand: 'Fujifilm', type: 'Mirrorless', price: 145000, rating: 4.9, img: 'images/fuji-xa5-2.jpg',   specs: ['24.2MP Sensor', 'Selfie LCD 180°', 'Unit Cadangan #2'] },
  { id: 'cam-12', name: 'Canon M10 #2',     brand: 'Canon',    type: 'Mirrorless', price: 115000, rating: 4.8, img: 'images/canon-m10-2.jpg',  specs: ['18MP APS-C', 'Portable Vlog Ready', 'Unit Cadangan #2'] }
];

const FILTERS = ['Semua', 'Canon', 'Fujifilm', 'DSLR', 'Mirrorless'];
const ORDER_FILTERS = ['Semua', 'Menunggu', 'Lunas', 'Dibatalkan'];
const PACKAGES = ['Body Only', '+ Lensa Kit', '+ Memory & Tas'];
const PAY_INFO = {
  qris: { label: 'QRIS Instan (Scan Barcode)', number: 'NMID: ID102026CAMORA' },
  bca: { label: 'BCA Virtual Account', number: '8801081234567890' },
  mandiri: { label: 'Mandiri Virtual Account', number: '9001234567890123' }
};

// ===== SVG FALLBACK & FOTO KAMERA =====
function cameraSVG(cam, size = 76) {
  const accent = cam.brand === 'Fujifilm' ? '#C7A98B' : '#24364B';
  const body = cam.type === 'Mirrorless' ? '#334155' : '#1E293B';
  return `<svg width="${size}" height="${size * 0.72}" viewBox="0 0 100 72" fill="none">
    <rect x="10" y="18" width="80" height="44" rx="8" fill="${body}"/>
    <path d="M34 18L39 9H61L66 18H34Z" fill="${accent}"/>
    <rect x="14" y="21" width="72" height="6" rx="2" fill="${accent}" opacity="0.5"/>
    <circle cx="50" cy="40" r="15" fill="#0F172A" stroke="#E8DFD1" stroke-width="3"/>
    <circle cx="50" cy="40" r="8" fill="#1E293B" stroke="#94A3B8" stroke-width="1.5"/>
    <circle cx="47" cy="37" r="2.5" fill="#E8DFD1" opacity="0.7"/>
    <circle cx="78" cy="27" r="3" fill="#E8DFD1"/>
  </svg>`;
}

function cameraPhoto(cam, isDetail = false) {
  const cls = isDetail ? 'cam-photo-detail' : 'cam-photo';
  return `
    <img
      src="${cam.img}"
      alt="${cam.name}"
      class="${cls}"
      onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
    />
    <div style="display:none; width:100%; height:100%; align-items:center; justify-content:center;">
      ${cameraSVG(cam, isDetail ? 150 : 78)}
    </div>
  `;
}

function qrisSVG() {
  return `<svg width="168" height="168" viewBox="0 0 120 120" fill="none" style="background:#fff;border-radius:8px;padding:6px;">
    <rect x="4" y="4" width="32" height="32" stroke="#111" stroke-width="6"/><rect x="14" y="14" width="12" height="12" fill="#111"/>
    <rect x="84" y="4" width="32" height="32" stroke="#111" stroke-width="6"/><rect x="94" y="14" width="12" height="12" fill="#111"/>
    <rect x="4" y="84" width="32" height="32" stroke="#111" stroke-width="6"/><rect x="14" y="94" width="12" height="12" fill="#111"/>
    <rect x="44" y="8" width="8" height="8" fill="#111"/><rect x="58" y="8" width="8" height="16" fill="#111"/>
    <rect x="44" y="34" width="24" height="8" fill="#111"/><rect x="44" y="48" width="8" height="22" fill="#111"/>
    <rect x="58" y="48" width="14" height="14" fill="#111"/><rect x="78" y="48" width="12" height="8" fill="#111"/>
    <rect x="96" y="48" width="18" height="14" fill="#111"/><rect x="10" y="48" width="14" height="10" fill="#111"/>
    <rect x="46" y="76" width="16" height="8" fill="#111"/><rect x="68" y="68" width="12" height="24" fill="#111"/>
    <rect x="86" y="72" width="14" height="12" fill="#111"/><rect x="44" y="94" width="18" height="18" fill="#111"/>
    <rect x="70" y="98" width="12" height="14" fill="#111"/><rect x="88" y="92" width="24" height="20" fill="#111"/>
  </svg>`;
}

function successCheckSVG() {
  return `<svg class="check-svg" viewBox="0 0 52 52" fill="none">
    <circle class="check-circle" cx="26" cy="26" r="24" stroke="#16A34A" stroke-width="3.5"/>
    <path class="check-mark" d="M15 27L22.5 34.5L37 19" stroke="#16A34A" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`;
}

// ===== STATE =====
let state = {
  user: JSON.parse(localStorage.getItem('camora_user') || 'null'),
  profile: JSON.parse(localStorage.getItem('camora_profile') || '{"phone":"081234567890","kyc":"","address":"Jl. Dago No. 45, Bandung","notifPromo":true,"notifOrder":true}'),
  cart: JSON.parse(localStorage.getItem('camora_cart') || '[]'),
  favs: JSON.parse(localStorage.getItem('camora_favs') || '[]'),
  orders: JSON.parse(localStorage.getItem('camora_orders') || '[]'),
  filter: 'Semua',
  orderFilter: 'Semua',
  search: '',
  authMode: 'login',
  currentCamId: null,
  selectedPkg: PACKAGES[0],
  prevView: 'home',
  activeOrderId: null
};

const rupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n);

function save() {
  localStorage.setItem('camora_user', JSON.stringify(state.user));
  localStorage.setItem('camora_profile', JSON.stringify(state.profile));
  localStorage.setItem('camora_cart', JSON.stringify(state.cart));
  localStorage.setItem('camora_favs', JSON.stringify(state.favs));
  localStorage.setItem('camora_orders', JSON.stringify(state.orders));
  updateBadges();
}

function updateBadges() {
  const count = state.cart.reduce((s, i) => s + i.qty, 0);
  ['badge-home', 'badge-catalog', 'badge-fav', 'badge-tab'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = count;
  });
}

let toastTimer;
function showToast(msg, showCartBtn = false) {
  const el = document.getElementById('toast');
  document.getElementById('toast-msg').textContent = msg;
  document.getElementById('toast-action').style.display = showCartBtn ? 'inline-block' : 'none';
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}
function hideToast() { document.getElementById('toast').classList.remove('show'); }

// ===== NAVIGASI =====
function showView(viewId) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  document.getElementById(`view-${viewId}`).classList.add('active');
  const nav = document.getElementById('bottom-nav');
  const isTab = ['home', 'catalog', 'cart', 'favorites', 'profile'].includes(viewId);
  nav.style.display = isTab ? 'flex' : 'none';
  if (isTab) {
    document.querySelectorAll('.tab-item').forEach(b => b.classList.toggle('active', b.dataset.tab === viewId));
    state.prevView = viewId;
  }
  if (viewId === 'home') renderHome();
  if (viewId === 'catalog') renderCatalog();
  if (viewId === 'favorites') renderFavorites();
  if (viewId === 'cart') renderCart();
  if (viewId === 'payment') renderPayment();
  if (viewId === 'profile') renderProfile();
  updateBadges();
}
function goBack() { showView(state.prevView || 'home'); }

// ===== AUTH =====
function switchAuthTab(mode) {
  state.authMode = mode;
  document.getElementById('tab-login').classList.toggle('active', mode === 'login');
  document.getElementById('tab-register').classList.toggle('active', mode === 'register');
  document.getElementById('group-name').style.display = mode === 'register' ? 'block' : 'none';
  document.getElementById('auth-btn').textContent = mode === 'login' ? 'Masuk ke CamoRa' : 'Daftar Akun Baru';
}
function handleAuth(e) {
  e.preventDefault();
  const email = document.getElementById('auth-email').value.trim();
  const rawName = document.getElementById('auth-name').value.trim();
  const name = state.authMode === 'register' && rawName ? rawName : email.split('@')[0];
  state.user = { name: name.charAt(0).toUpperCase() + name.slice(1), email };
  save();
  showToast(`Selamat datang, ${state.user.name}!`);
  showView('home');
}
function logout() {
  state.user = null;
  localStorage.removeItem('camora_user');
  document.getElementById('bottom-nav').style.display = 'none';
  showView('auth');
}

// ===== KAMERA & FILTER =====
function renderFilters(elId) {
  document.getElementById(elId).innerHTML = FILTERS.map(f => `<button class="pill ${state.filter === f ? 'active' : ''}" onclick="setFilter('${f}')">${f}</button>`).join('');
}
function setFilter(f) { state.filter = f; renderHome(); renderCatalog(); }
function handleSearch(val) { state.search = val.toLowerCase(); renderHome(); }
function filteredCameras() {
  return CAMERAS.filter(c => (state.filter === 'Semua' || c.brand === state.filter || c.type === state.filter) && (!state.search || c.name.toLowerCase().includes(state.search)));
}
function cardHTML(c, idx) {
  const fav = state.favs.includes(c.id);
  return `<div class="product-card" style="animation-delay:${idx * 45}ms" onclick="openDetail('${c.id}')">
    <div class="thumb">${cameraPhoto(c, false)}<button class="fav-dot" onclick="event.stopPropagation(); toggleFav('${c.id}')">${fav ? '❤️' : '🤍'}</button></div>
    <div class="p-meta">${c.brand} • ${c.type}</div>
    <div class="p-name">${c.name}</div>
    <div class="p-price">${rupiah(c.price)}/hari</div>
    <button class="btn-primary" style="padding:8px;font-size:12px;" onclick="event.stopPropagation(); addToCart('${c.id}', PACKAGES[0])">+ Sewa</button>
  </div>`;
}
function renderHome() { renderFilters('home-filters'); document.getElementById('home-grid').innerHTML = filteredCameras().slice(0, 6).map(cardHTML).join(''); }
function renderCatalog() { renderFilters('catalog-filters'); document.getElementById('catalog-grid').innerHTML = filteredCameras().map(cardHTML).join(''); }
function renderFavorites() {
  const list = CAMERAS.filter(c => state.favs.includes(c.id));
  document.getElementById('favorites-empty').style.display = list.length ? 'none' : 'block';
  document.getElementById('favorites-grid').innerHTML = list.map(cardHTML).join('');
}
function toggleFav(id) {
  state.favs = state.favs.includes(id) ? state.favs.filter(x => x !== id) : [...state.favs, id];
  save(); renderHome(); renderCatalog(); renderFavorites();
  showToast(state.favs.includes(id) ? 'Disimpan ke favorit' : 'Dihapus dari favorit');
}
function toggleFavoriteCurrent() {
  if (!state.currentCamId) return;
  toggleFav(state.currentCamId);
  document.getElementById('detail-fav-btn').textContent = state.favs.includes(state.currentCamId) ? '❤️' : '🤍';
}

// ===== DETAIL =====
function openDetail(id) {
  const c = CAMERAS.find(x => x.id === id);
  if (!c) return;
  state.currentCamId = id; state.selectedPkg = PACKAGES[0];
  renderDetailContent(c); showView('detail');
}
function renderDetailContent(c) {
  document.getElementById('detail-fav-btn').textContent = state.favs.includes(c.id) ? '❤️' : '🤍';
  document.getElementById('detail-content').innerHTML = `
    <div class="card detail-photo-wrap">${cameraPhoto(c, true)}</div>
    <div class="card">
      <div class="p-meta">${c.brand} • ${c.type} • ★ ${c.rating}</div>
      <h2 style="color:var(--navy);margin:4px 0;">${c.name}</h2>
      <div style="font-size:18px;font-weight:800;color:var(--navy);margin-bottom:12px;">${rupiah(c.price)} / hari</div>
      <div style="font-size:12px;font-weight:700;color:var(--navy);margin-bottom:6px;">Pilih Paket</div>
      <div class="pills">${PACKAGES.map(p => `<button class="pill ${state.selectedPkg === p ? 'active' : ''}" onclick="selectPkg('${p}')">${p}</button>`).join('')}</div>
      <div style="font-size:12px;font-weight:700;color:var(--navy);margin:8px 0 6px;">Spesifikasi</div>
      <ul style="padding-left:18px;font-size:13px;color:var(--muted);line-height:1.6;">${c.specs.map(s => `<li>${s}</li>`).join('')}</ul>
    </div>
    <div style="display:flex;gap:10px;">
      <button class="btn-secondary" onclick="addToCart('${c.id}', state.selectedPkg)">+ Keranjang</button>
      <button class="btn-primary" onclick="addToCart('${c.id}', state.selectedPkg); showView('cart')">Sewa Sekarang</button>
    </div>`;
}
function selectPkg(pkg) { state.selectedPkg = pkg; renderDetailContent(CAMERAS.find(x => x.id === state.currentCamId)); }

// ===== KERANJANG & CHECKOUT =====
function addToCart(id, pkg) {
  const c = CAMERAS.find(x => x.id === id);
  if (!c) return;
  const ex = state.cart.find(i => i.id === id && i.pkg === pkg);
  if (ex) ex.qty += 1; else state.cart.push({ id: c.id, name: c.name, price: c.price, pkg, qty: 1 });
  save(); showToast(`${c.name} masuk keranjang`, true);
}
function changeQty(idx, delta) {
  state.cart[idx].qty += delta;
  if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
  save(); renderCart();
}
function renderCart() {
  const el = document.getElementById('cart-content');
  if (!state.cart.length) {
    el.innerHTML = `<div class="empty-state"><p>Keranjang masih kosong.</p><button class="btn-primary" onclick="showView('catalog')">Pilih Kamera</button></div>`;
    return;
  }
  const daily = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  el.innerHTML = `
    <div class="card">${state.cart.map((i, idx) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--border);">
        <div><div style="font-size:13px;font-weight:700;color:var(--navy);">${i.name}</div><div style="font-size:11px;color:var(--muted);">${i.pkg} • ${rupiah(i.price)}/hari</div></div>
        <div style="display:flex;align-items:center;gap:8px;">
          <button class="pill" style="padding:4px 10px;" onclick="changeQty(${idx}, -1)">-</button>
          <strong style="font-size:13px;">${i.qty}</strong>
          <button class="pill" style="padding:4px 10px;" onclick="changeQty(${idx}, 1)">+</button>
        </div>
      </div>`).join('')}</div>
    <form class="card" onsubmit="submitOrder(event)">
      <div class="input-group"><label>Nama Penyewa</label><input id="co-name" required value="${state.user ? state.user.name : ''}" /></div>
      <div class="input-group"><label>No. WhatsApp</label><input id="co-phone" required value="${state.profile.phone || ''}" placeholder="0812xxxxxxxx" /></div>
      <div class="input-group"><label>Durasi Sewa (Hari)</label><input id="co-days" type="number" min="1" max="30" value="2" oninput="calcTotal(${daily})" /></div>
      <div class="input-group"><label>Metode Pembayaran</label>
        <select id="co-method"><option value="qris">QRIS Instan (Scan Barcode)</option><option value="bca">BCA Virtual Account</option><option value="mandiri">Mandiri Virtual Account</option></select>
      </div>
      <div id="co-summary" style="font-size:13px;margin-bottom:12px;"></div>
      <button type="submit" class="btn-primary">Lanjut ke Pembayaran</button>
    </form>`;
  calcTotal(daily);
}
function calcTotal(daily) {
  const days = Math.max(1, parseInt(document.getElementById('co-days').value || '1', 10));
  const sub = daily * days, disc = days > 3 ? Math.round(sub * 0.1) : 0;
  document.getElementById('co-summary').innerHTML = `
    <div style="display:flex;justify-content:space-between;margin-bottom:4px;"><span>Subtotal (${days} hari)</span><span>${rupiah(sub)}</span></div>
    ${disc ? `<div style="display:flex;justify-content:space-between;color:var(--green);margin-bottom:4px;"><span>Diskon 10% (>3 hari)</span><span>-${rupiah(disc)}</span></div>` : ''}
    <div style="display:flex;justify-content:space-between;font-weight:800;color:var(--navy);font-size:15px;"><span>Total</span><span>${rupiah(sub - disc)}</span></div>`;
}
function submitOrder(e) {
  e.preventDefault();
  const days = Math.max(1, parseInt(document.getElementById('co-days').value || '1', 10));
  const daily = state.cart.reduce((s, i) => s + i.price * i.qty, 0);
  const sub = daily * days, total = sub - (days > 3 ? Math.round(sub * 0.1) : 0);
  const order = {
    id: 'CMR-' + Math.floor(1000 + Math.random() * 9000),
    name: document.getElementById('co-name').value.trim(),
    phone: document.getElementById('co-phone').value.trim(),
    days, total, method: document.getElementById('co-method').value, status: 'pending', items: [...state.cart]
  };
  state.orders.unshift(order); state.activeOrderId = order.id; state.cart = [];
  save(); showView('payment');
}

// ===== PEMBAYARAN & PEMBATALAN =====
function renderPayment() {
  const o = state.orders.find(x => x.id === state.activeOrderId);
  if (!o) return showView('profile');
  const pay = PAY_INFO[o.method];
  const stLabel = o.status === 'paid' ? 'Lunas / Siap Diambil' : o.status === 'cancelled' ? 'Dibatalkan' : 'Menunggu Pembayaran';
  const stClass = o.status === 'paid' ? 'st-paid' : o.status === 'cancelled' ? 'st-cancelled' : 'st-pending';
  const waMsg = encodeURIComponent(`Halo CamoRa! Konfirmasi booking *${o.id}* atas nama *${o.name}* (${o.days} hari). Total: *${rupiah(o.total)}*. Status: *${stLabel}*.`);

  document.getElementById('payment-content').innerHTML = `
    <div class="card" style="text-align:center;">
      ${o.status === 'paid' ? successCheckSVG() : `<div style="font-size:44px;margin-bottom:6px;">${o.status === 'cancelled' ? '❌' : '💳'}</div>`}
      <h3 style="color:var(--navy);">${o.status === 'paid' ? 'Pembayaran Lunas!' : o.status === 'cancelled' ? 'Pesanan Dibatalkan' : 'Selesaikan Pembayaran'}</h3>
      <div style="font-size:22px;font-weight:800;color:var(--navy);margin:6px 0;">${rupiah(o.total)}</div>
      <span class="status-pill ${stClass}">${stLabel}</span>
    </div>
    ${o.status === 'pending' ? `
      <div class="card">
        <div style="font-size:13px;font-weight:700;color:var(--navy);margin-bottom:6px;">${pay.label}</div>
        ${o.method === 'qris'
          ? `<div class="qr-box">${qrisSVG()}<div style="font-size:11px;color:var(--muted);margin-top:6px;">${pay.number}</div></div>`
          : `<div style="background:var(--bg);padding:12px;border-radius:12px;text-align:center;font-family:monospace;font-size:16px;font-weight:700;color:var(--navy);">${pay.number}</div>
             <button class="btn-secondary" style="margin-top:8px;" onclick="copyNum('${pay.number}')">Salin Nomor</button>`}
      </div>
      <button class="btn-primary" onclick="markPaid('${o.id}')">Saya Sudah Membayar</button>
      <button class="btn-danger-outline" onclick="cancelOrder('${o.id}')">Batalkan Pesanan</button>` : ''}
    <div class="card" style="margin-top:12px;font-size:13px;">
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Kode Booking</span><strong>${o.id}</strong></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:6px;"><span>Nama</span><strong>${o.name}</strong></div>
      <div style="display:flex;justify-content:space-between;"><span>Durasi</span><strong>${o.days} Hari</strong></div>
    </div>
    ${o.status !== 'cancelled' ? `<a class="btn-wa" href="https://wa.me/6281234567890?text=${waMsg}" target="_blank">Konfirmasi via WhatsApp</a>` : ''}
    <button class="btn-secondary" style="margin-top:10px;" onclick="showView('profile')">Lihat Riwayat Pesanan</button>`;
}
function copyNum(text) { if (navigator.clipboard) navigator.clipboard.writeText(text); showToast('Nomor berhasil disalin'); }
function markPaid(id) { const o = state.orders.find(x => x.id === id); if (o) { o.status = 'paid'; save(); showToast('Pembayaran berhasil!'); renderPayment(); } }
function cancelOrder(id) { const o = state.orders.find(x => x.id === id); if (o) { o.status = 'cancelled'; save(); showToast('Pesanan dibatalkan'); renderPayment(); renderProfile(); } }

// ===== PROFIL & RIWAYAT TERFILTER =====
function renderProfile() {
  if (state.user) {
    document.getElementById('profile-name').textContent = state.user.name;
    document.getElementById('profile-email').textContent = state.user.email;
    document.getElementById('profile-avatar').textContent = state.user.name.charAt(0).toUpperCase();
  }
  const paidCount = state.orders.filter(o => o.status === 'paid').length;
  document.getElementById('stat-orders').textContent = state.orders.length;
  document.getElementById('stat-favs').textContent = state.favs.length;
  document.getElementById('stat-points').textContent = paidCount * 150;
  document.getElementById('kyc-status-text').textContent = state.profile.kyc ? 'Terverifikasi (' + state.profile.kyc + ')' : 'Belum diverifikasi';
  document.getElementById('addr-preview').textContent = state.profile.address || 'Atur lokasi pengiriman';

  document.getElementById('order-filters').innerHTML = ORDER_FILTERS.map(f =>
    `<button class="pill ${state.orderFilter === f ? 'active' : ''}" onclick="state.orderFilter='${f}'; renderProfile();">${f}</button>`
  ).join('');

  const list = state.orders.filter(o => {
    if (state.orderFilter === 'Semua') return true;
    if (state.orderFilter === 'Menunggu') return o.status === 'pending';
    if (state.orderFilter === 'Lunas') return o.status === 'paid';
    return o.status === 'cancelled';
  });

  const el = document.getElementById('orders-list');
  if (!list.length) { el.innerHTML = `<div class="empty-state">Tidak ada pesanan di kategori ini.</div>`; return; }
  el.innerHTML = list.map(o => {
    const label = o.status === 'paid' ? 'Lunas' : o.status === 'cancelled' ? 'Dibatalkan' : 'Menunggu';
    const cls = o.status === 'paid' ? 'st-paid' : o.status === 'cancelled' ? 'st-cancelled' : 'st-pending';
    return `<div class="card" onclick="state.activeOrderId='${o.id}'; showView('payment');" style="cursor:pointer;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="color:var(--navy);font-size:14px;">${o.id}</strong>
        <span class="status-pill ${cls}">${label}</span>
      </div>
      <div style="font-size:12px;color:var(--muted);margin:4px 0;">${o.name} • ${o.days} Hari</div>
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <strong style="color:var(--navy);font-size:14px;">${rupiah(o.total)}</strong>
        ${o.status === 'pending' ? `<button class="text-danger" onclick="event.stopPropagation(); cancelOrder('${o.id}')">Batalkan</button>` : ''}
      </div>
    </div>`;
  }).join('');
}

// ===== BOTTOM SHEET PROFIL =====
function openSheet(type) {
  const title = document.getElementById('sheet-title');
  const body = document.getElementById('sheet-body');
  if (type === 'edit-profile') {
    title.textContent = 'Edit Profil';
    body.innerHTML = `<form onsubmit="saveProfile(event)">
      <div class="input-group"><label>Nama Lengkap</label><input id="ep-name" required value="${state.user ? state.user.name : ''}" /></div>
      <div class="input-group"><label>Email</label><input id="ep-email" type="email" required value="${state.user ? state.user.email : ''}" /></div>
      <div class="input-group"><label>No. WhatsApp</label><input id="ep-phone" value="${state.profile.phone || ''}" /></div>
      <button type="submit" class="btn-primary">Simpan Perubahan</button>
    </form>`;
  } else if (type === 'kyc') {
    title.textContent = 'Verifikasi KTP / SIM';
    body.innerHTML = `<form onsubmit="saveKyc(event)">
      <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Data identitas digunakan sebagai syarat jaminan sewa kamera di CamoRa.</p>
      <div class="input-group"><label>Nomor NIK / SIM</label><input id="kyc-num" required value="${state.profile.kyc || ''}" placeholder="3273xxxxxxxxxxxx" /></div>
      <button type="submit" class="btn-primary">Simpan Verifikasi</button>
    </form>`;
  } else if (type === 'address') {
    title.textContent = 'Alamat Pick-up / Antar';
    body.innerHTML = `<form onsubmit="saveAddr(event)">
      <div class="input-group"><label>Alamat Lengkap</label><textarea id="addr-val" rows="3" required>${state.profile.address || ''}</textarea></div>
      <button type="submit" class="btn-primary">Simpan Alamat</button>
    </form>`;
  } else if (type === 'voucher') {
    title.textContent = 'Voucher & Promo Aktif';
    body.innerHTML = `
      <div class="card"><strong>DISKON10</strong><p style="font-size:12px;color:var(--muted);margin:4px 0;">Otomatis hemat 10% untuk sewa lebih dari 3 hari.</p><button class="btn-secondary" onclick="copyNum('DISKON10')">Salin Kode</button></div>
      <div class="card"><strong>CAMORANEW</strong><p style="font-size:12px;color:var(--muted);margin:4px 0;">Bonus tas kamera & cleaning kit untuk member baru.</p><button class="btn-secondary" onclick="copyNum('CAMORANEW')">Salin Kode</button></div>`;
  } else if (type === 'faq') {
    title.textContent = 'Pusat Bantuan / FAQ';
    body.innerHTML = `
      <div class="card"><strong>Apa syarat sewa kamera?</strong><p style="font-size:12px;color:var(--muted);margin-top:4px;">Wajib verifikasi KTP/SIM asli saat pengambilan unit.</p></div>
      <div class="card"><strong>Apakah bisa dibatalkan?</strong><p style="font-size:12px;color:var(--muted);margin-top:4px;">Bisa langsung menekan tombol Batalkan Pesanan di halaman Pembayaran atau Riwayat.</p></div>
      <a class="btn-wa" href="https://wa.me/6281234567890" target="_blank">Chat Customer Service</a>`;
  } else if (type === 'notif') {
    title.textContent = 'Pengaturan Notifikasi';
    body.innerHTML = `
      <label class="toggle-row"><span>Promo & Diskon Kamera</span><input type="checkbox" ${state.profile.notifPromo ? 'checked' : ''} onchange="state.profile.notifPromo=this.checked; save();" /></label>
      <label class="toggle-row"><span>Status Pesanan & Pembayaran</span><input type="checkbox" ${state.profile.notifOrder ? 'checked' : ''} onchange="state.profile.notifOrder=this.checked; save();" /></label>`;
  }
  document.getElementById('sheet-backdrop').classList.add('show');
  document.getElementById('bottom-sheet').classList.add('show');
}
function closeSheet() {
  document.getElementById('sheet-backdrop').classList.remove('show');
  document.getElementById('bottom-sheet').classList.remove('show');
}
function saveProfile(e) {
  e.preventDefault();
  state.user = { name: document.getElementById('ep-name').value.trim(), email: document.getElementById('ep-email').value.trim() };
  state.profile.phone = document.getElementById('ep-phone').value.trim();
  save(); closeSheet(); renderProfile(); showToast('Profil berhasil diperbarui');
}
function saveKyc(e) {
  e.preventDefault();
  state.profile.kyc = document.getElementById('kyc-num').value.trim();
  save(); closeSheet(); renderProfile(); showToast('Verifikasi KTP tersimpan');
}
function saveAddr(e) {
  e.preventDefault();
  state.profile.address = document.getElementById('addr-val').value.trim();
  save(); closeSheet(); renderProfile(); showToast('Alamat berhasil disimpan');
}

// ===== INIT & SPLASH =====
setTimeout(() => {
  document.getElementById('splash-screen').classList.add('hide');
  showView(state.user ? 'home' : 'auth');
}, 1900);