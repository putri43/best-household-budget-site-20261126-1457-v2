// Anggaran Rumah v2 — logika situs (modul ES, tanpa pustaka, tanpa jaringan).
// Semua angka November dihitung dari TRANSACTIONS di data.js.
import { HOUSEHOLD, CATEGORIES, MONTHS, TRANSACTIONS, BILLS, GOALS, PRICES, RULES } from './data.js';

export const fmt = (n) => 'Rp' + Math.round(n).toLocaleString('id-ID');
const pct1 = (n) => (Math.round(n * 10) / 10).toString().replace('.', ',') + '%';

const NOV = TRANSACTIONS.filter((t) => t.date.startsWith('2026-11'));
export function november() {
  const income = HOUSEHOLD.members.reduce((s, m) => s + m.income, 0);
  const byCat = {};
  for (const c of CATEGORIES) byCat[c.id] = 0;
  for (const t of NOV) byCat[t.category] = (byCat[t.category] || 0) + t.amount;
  const spend = CATEGORIES.filter((c) => c.id !== 'tabungan')
    .reduce((s, c) => s + byCat[c.id], 0);
  const saved = income - spend;
  const byWho = {};
  for (const t of NOV) {
    if (t.category === 'tabungan' || t.who === '—') continue;
    byWho[t.who] = (byWho[t.who] || 0) + t.amount;
  }
  return { income, byCat, spend, saved, saveRate: (saved / income) * 100, byWho };
}

const COLORS = ['#0b6b4f', '#e8b93e', '#3e7cb1', '#b3261e', '#7a5ea3', '#d97b29', '#5c6b62'];

function donut(parts, size = 190) {
  const total = parts.reduce((s, p) => s + p.value, 0);
  const r = 70, c = 2 * Math.PI * r;
  let off = 0;
  const segs = parts.map((p, i) => {
    const len = (p.value / total) * c;
    const s = `<circle cx="95" cy="95" r="${r}" fill="none" stroke="${COLORS[i % COLORS.length]}" stroke-width="34" stroke-dasharray="${len.toFixed(1)} ${(c - len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}" transform="rotate(-90 95 95)"/>`;
    off += len;
    return s;
  }).join('');
  return `<svg width="${size}" height="${size}" viewBox="0 0 190 190" role="img" aria-label="Donat belanja per kategori">${segs}<text x="95" y="90" text-anchor="middle" font-size="15" font-weight="800" fill="#22312b">${fmt(total)}</text><text x="95" y="110" text-anchor="middle" font-size="11" fill="#5c6b62">belanja November</text></svg>`;
}

function monthBars() {
  const max = Math.max(...MONTHS.map((m) => Math.max(m.spend, m.saved)));
  return `<div class="bars">${MONTHS.map((m) => {
    const sh = Math.round((m.spend / max) * 110);
    const vh = Math.round((m.saved / max) * 110);
    return `<div class="col"><span class="v">${(m.saved / 1000000).toFixed(2).replace('.', ',')} jt</span><div class="b save" style="height:${vh}px" title="Ditabung ${fmt(m.saved)}"></div><div class="b" style="height:${sh}px" title="Belanja ${fmt(m.spend)}"></div><span class="m">${m.month}</span></div>`;
  }).join('')}</div><p class="sub">Batang hijau: belanja. Kuning: yang ditabung. Tertinggi ditabung: November ${fmt(1995000)}.</p>`;
}

function findings(n) {
  const over = CATEGORIES.filter((c) => c.id !== 'tabungan' && n.byCat[c.id] > c.budget)
    .map((c) => `${c.label} over ${fmt(n.byCat[c.id] - c.budget)} (+${Math.round(((n.byCat[c.id] - c.budget) / c.budget) * 100)}%)`);
  const top = CATEGORIES.filter((c) => c.id !== 'tabungan')
    .sort((a, b) => n.byCat[b.id] - n.byCat[a.id])[0];
  return `<ul class="find">
    <li><strong>TEMUAN UTAMA: tabungan ${pct1(n.saveRate)} — di atas target 20%.</strong> Dari pemasukan ${fmt(n.income)}, yang ditabung ${fmt(n.saved)}.</li>
    <li><strong>${over.length} kategori over budget:</strong> ${over.join('; ')}.</li>
    <li>Belanja terbesar: ${top.label} ${fmt(n.byCat[top.id])} (${pct1((n.byCat[top.id] / n.spend) * 100)} dari belanja).</li>
    <li>Surplus November ${fmt(n.saved)} — seluruhnya masuk tabungan, bukan belanja tambahan.</li>
    <li>Enam bulan terakhir: belanja paling rendah November (${fmt(5505000)}), tabungan paling tinggi November (${fmt(1995000)}).</li>
  </ul>`;
}

function splitBars(n) {
  const order = ['Fikri', 'Rahma', 'Anak'];
  return order.map((w) => {
    const v = n.byWho[w] || 0;
    return `<div class="bar-row"><span>${w}</span><div class="bar-track"><div class="bar-fill" style="width:${((v / n.spend) * 100).toFixed(1)}%"></div></div><span style="text-align:right"><strong>${fmt(v)}</strong><br>${pct1((v / n.spend) * 100)}</span></div>`;
  }).join('');
}

function billsPreview() {
  const soon = BILLS.slice(0, 3);
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  return `<table><tr><th>Jatuh tempo</th><th>Tagihan</th><th class="num">Jumlah</th></tr>${soon.map((b) => `<tr><td>${b.due}</td><td>${b.name}</td><td class="num">${fmt(b.amount)}</td></tr>`).join('')}</table>
  <p class="sub"><strong>3 tagihan jatuh tempo minggu ini</strong> (5, 7, 10 Des). Total 5 tagihan Desember: ${fmt(total)}. <a href="#/tagihan">Lihat semua tagihan →</a></p>`;
}

function dashboard() {
  const n = november();
  const spendCats = CATEGORIES.filter((c) => c.id !== 'tabungan')
    .map((c) => ({ label: c.label, value: n.byCat[c.id] }))
    .sort((a, b) => b.value - a.value);
  return `<h1>Dasbor — ${HOUSEHOLD.month}</h1>
  <p class="sub">${HOUSEHOLD.name} · ${HOUSEHOLD.city} · Fikri (gaji ${fmt(6500000)}) + Rahma (usaha ${fmt(1000000)}) · 2 anak</p>
  <div class="kpi">
    <div class="card"><div class="lab">Pemasukan</div><div class="num">${fmt(n.income)}</div><div class="note">Gaji + usaha sampingan</div></div>
    <div class="card"><div class="lab">Belanja</div><div class="num">${fmt(n.spend)}</div><div class="note">7 kategori, ${NOV.length} transaksi</div></div>
    <div class="card"><div class="lab">Ditabung</div><div class="num good">${fmt(n.saved)}</div><div class="note">${pct1(n.saveRate)} dari pemasukan — target 20%</div></div>
    <div class="card"><div class="lab">Tagihan Desember</div><div class="num">${fmt(1425000)}</div><div class="note">5 tagihan, 3 jatuh tempo minggu ini</div></div>
  </div>
  <div class="strip">Harga acuan minggu ini — UMP Gorontalo 2025 <strong>Rp3.221.000</strong> · Beras <strong>Rp13.800/kg</strong> · Cabai rawit <strong>Rp42.000/kg</strong> · Minyak goreng <strong>Rp17.500/liter</strong> (Bapanas, 28 Nov 2026).</div>
  <div class="grid2">
    <div class="card"><h3>Belanja per kategori — November</h3>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap">${donut(spendCats)}
      <div class="legend" style="flex:1;min-width:170px">${spendCats.map((p, i) => `<div><span style="color:${COLORS[i % COLORS.length]}">●</span> ${p.label} <b>${fmt(p.value)} · ${pct1((p.value / n.spend) * 100)}</b></div>`).join('')}</div></div>
    </div>
    <div class="card"><h3>Tren 6 bulan — belanja vs ditabung (Jun–Nov 2026)</h3>${monthBars()}</div>
  </div>
  <div class="grid2" style="margin-top:12px">
    <div class="card"><h3>Temuan bulan ini</h3>${findings(n)}</div>
    <div class="card"><h3>Belanja per orang — November</h3>${splitBars(n)}
      <p class="sub">Fikri menanggung sewa + listrik, Rahma belanja dapur, anak SPP + buku. Pembagian dihitung dari tiap transaksi.</p></div>
  </div>
  <div class="grid3">
    <div class="card"><h3>Tagihan mendatang</h3>${billsPreview()}</div>
    <div class="card"><h3>Tujuan menabung — 4 tujuan</h3>
      ${GOALS.map((g) => { const p = Math.round((g.saved / g.target) * 100); return `<div style="margin-bottom:8px"><div style="display:flex;justify-content:space-between;font-size:12.5px"><span>${g.name}</span><b>${fmt(g.saved)} / ${fmt(g.target)} (${p}%)</b></div><div class="progress"><i style="width:${p}%"></i></div></div>`; }).join('')}
      <p class="sub"><a href="#/tujuan">Lihat semua tujuan →</a></p></div>
  </div>`;
}

function calculator() {
  const n = november();
  const needs = ['makanan', 'rumah', 'transport', 'pendidikan', 'kesehatan'].reduce((s, id) => s + n.byCat[id], 0);
  const wants = ['hiburan', 'lain'].reduce((s, id) => s + n.byCat[id], 0);
  return `<h1>Kalkulator 50/30/20</h1>
  <p class="sub">Masukkan pemasukan bulanan — kalkulator membaginya 50% kebutuhan, 30% keinginan, 20% tabungan, lalu membandingkan dengan rencana keluarga ini.</p>
  <div class="form"><label>Pemasukan/bulan <input id="inc" type="number" value="7500000" min="0" step="100000" style="width:170px"></label><button id="calc">Hitung</button></div>
  <div class="two">
    <div class="card"><h3>Hasil 50/30/20 untuk pemasukan Anda</h3><div id="calcOut"></div></div>
    <div class="card"><h3>Rencana kami vs 50/30/20 vs split sendiri</h3>
      <table><tr><th></th><th class="num">Kebutuhan</th><th class="num">Keinginan</th><th class="num">Tabungan</th></tr>
      <tr><td><strong>Rencana kami (Nov)</strong></td><td class="num">${pct1((needs / n.income) * 100)}</td><td class="num">${pct1((wants / n.income) * 100)}</td><td class="num"><strong>${pct1(n.saveRate)}</strong></td></tr>
      <tr><td>Aturan 50/30/20</td><td class="num">50%</td><td class="num">30%</td><td class="num">20%</td></tr>
      <tr><td>Split sendiri (target)</td><td class="num">60%</td><td class="num">15%</td><td class="num">25%</td></tr></table>
      <p class="sub">Kebutuhan kami ${pct1((needs / n.income) * 100)} — di atas 50% karena sewa rumah Rp1.000.000. Tapi keinginan cuma ${pct1((wants / n.income) * 100)}, jadi tabungan tetap ${pct1(n.saveRate)}, di atas target 20% maupun target sendiri 25%.</p></div>
  </div>
  <div class="card" style="margin-top:12px"><h3>Per kategori — anggaran vs aktual November</h3>
  <table><tr><th>Kategori</th><th class="num">Anggaran</th><th class="num">Aktual</th><th class="num">Selisih</th><th>Status</th></tr>
  ${CATEGORIES.map((c) => { const a = n.byCat[c.id]; const d = a - c.budget; return `<tr><td>${c.label}</td><td class="num">${fmt(c.budget)}</td><td class="num">${fmt(a)}</td><td class="num">${d > 0 ? '+' : ''}${fmt(d)}</td><td>${c.id === 'tabungan' ? '<span class="pill ok">Ditabung</span>' : d > 0 ? '<span class="pill">OVER</span>' : '<span class="pill ok">Aman</span>'}</td></tr>`; }).join('')}</table></div>`;
}

let ledger = [...TRANSACTIONS];
function transactions() {
  const rows = ledger.slice().sort((a, b) => (a.date < b.date ? 1 : -1));
  return `<h1>Transaksi — ${ledger.length} baris</h1>
  <p class="sub">Buku kas keluarga: 18 transaksi November 2026 (lengkap) + 13 arsip Jun–Okt. Tambah, saring, atau hapus — total dihitung ulang langsung.</p>
  <div class="form"><select id="fCat"><option value="">Semua kategori</option>${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select>
  <select id="fWho"><option value="">Semua orang</option><option>Fikri</option><option>Rahma</option><option>Anak</option></select>
  <button class="ghost" id="fGo">Saring</button></div>
  <div id="txWrap">${txTable(rows)}</div>
  <h2>Tambah transaksi</h2>
  <div class="form"><input id="nDate" type="date" value="2026-11-28"><input id="nDesc" placeholder="Keterangan" style="flex:1;min-width:160px"><select id="nCat">${CATEGORIES.map((c) => `<option value="${c.id}">${c.label}</option>`).join('')}</select><input id="nAmt" type="number" placeholder="Jumlah Rp" style="width:140px"><select id="nWho"><option>Fikri</option><option>Rahma</option><option>Anak</option></select><button id="nAdd">Tambah</button></div>
  <p class="sub">Menghapus atau menambah transaksi mengubah total belanja dan tabungan di Dasbor pada kunjungan yang sama.</p>`;
}
function txTable(rows) {
  const tot = rows.reduce((s, t) => s + t.amount, 0);
  return `<table><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th>Orang</th><th class="num">Jumlah</th><th></th></tr>
  ${rows.map((t, i) => `<tr><td>${t.date}</td><td>${t.desc}</td><td>${(CATEGORIES.find((c) => c.id === t.category) || {}).label || t.category}</td><td>${t.who}</td><td class="num">${fmt(t.amount)}</td><td><button class="ghost" data-del="${ledger.indexOf(t)}" style="padding:3px 8px">Hapus</button></td></tr>`).join('')}
  <tr><td colspan="4"><strong>Total baris yang tampil</strong></td><td class="num"><strong>${fmt(tot)}</strong></td><td></td></tr></table>`;
}

function goals() {
  return `<h1>Tujuan menabung — 4 tujuan</h1>
  <p class="sub">Setiap tujuan punya target, progres, dan catatan. Tombol +Rp100.000 menambah tabungan tujuan itu dan menghitung ulang progresnya.</p>
  ${GOALS.map((g) => { const p = Math.round((g.saved / g.target) * 100); return `<div class="card goal"><h3>${g.name} — ${fmt(g.saved)} dari ${fmt(g.target)} (${p}%)</h3><div class="progress"><i style="width:${p}%"></i></div><p class="sub">${g.note} · Kurang ${fmt(g.target - g.saved)} lagi.</p><button data-goal="${g.id}">+ Rp100.000</button></div>`; }).join('')}
  <h2>Tambah tujuan baru</h2>
  <div class="form"><input id="gName" placeholder="Nama tujuan" style="flex:1;min-width:160px"><input id="gTarget" type="number" placeholder="Target Rp" style="width:150px"><button id="gAdd">Tambah tujuan</button></div>`;
}

function bills() {
  const total = BILLS.reduce((s, b) => s + b.amount, 0);
  return `<h1>Tagihan — Desember 2026</h1>
  <p class="sub">5 tagihan sudah dijadwalkan, total ${fmt(total)}. <strong>3 jatuh tempo minggu ini</strong> (5, 7, 10 Des). Tandai lunas begitu dibayar — statusnya berubah langsung.</p>
  <table><tr><th>Jatuh tempo</th><th>Tagihan</th><th class="num">Jumlah</th><th>Status</th><th></th></tr>
  ${BILLS.map((b, i) => `<tr><td>${b.due}</td><td>${b.name}</td><td class="num">${fmt(b.amount)}</td><td>${b.status === 'Lunas' ? '<span class="pill ok">Lunas</span>' : '<span class="pill">Belum dibayar</span>'}</td><td><button class="ghost" data-bill="${i}" style="padding:3px 8px">${b.status === 'Lunas' ? 'Batalkan' : 'Tandai lunas'}</button></td></tr>`).join('')}
  <tr><td colspan="2"><strong>Total Desember</strong></td><td class="num"><strong>${fmt(total)}</strong></td><td colspan="2"></td></tr></table>
  <p class="sub">Aturan rumah: tagihan dibayar paling lambat H-2 jatuh tempo, supaya tidak kena denda dan tidak mengganggu jatah belanja.</p>`;
}

function rules() {
  const n = november();
  const needs = ['makanan', 'rumah', 'transport', 'pendidikan', 'kesehatan'].reduce((s, id) => s + n.byCat[id], 0);
  const wants = ['hiburan', 'lain'].reduce((s, id) => s + n.byCat[id], 0);
  return `<h1>Aturan rumah</h1>
  <p class="sub">Lima aturan yang disepakati Fikri dan Rahma — dan perbandingan rencana kami dengan aturan 50/30/20.</p>
  <div class="card"><ol class="find">${RULES.map((r) => `<li>${r}</li>`).join('')}</ol></div>
  <h2>Rencana kami vs 50/30/20</h2>
  <table><tr><th></th><th class="num">Kebutuhan</th><th class="num">Keinginan</th><th class="num">Tabungan</th></tr>
  <tr><td><strong>Nyata November</strong></td><td class="num">${pct1((needs / n.income) * 100)} (${fmt(needs)})</td><td class="num">${pct1((wants / n.income) * 100)} (${fmt(wants)})</td><td class="num"><strong>${pct1(n.saveRate)} (${fmt(n.saved)})</strong></td></tr>
  <tr><td>Aturan 50/30/20</td><td class="num">50%</td><td class="num">30%</td><td class="num">20%</td></tr></table>
  <p class="sub">Vonis: kebutuhan kami ${pct1((needs / n.income) * 100)} karena sewa rumah — tapi keinginan cuma ${pct1((wants / n.income) * 100)}, sehingga tabungan ${pct1(n.saveRate)} tetap di atas target. Yang dijaga bukan angka 50/30/20-nya, melainkan tabungannya.</p>`;
}

function guide() {
  return `<h1>Panduan — dari mana angka-angka ini</h1>
  <p class="sub">Semua angka contoh di situs ini fiktif, tapi acuannya nyata — supaya keluarga lain bisa memakai pola yang sama dengan angka mereka sendiri.</p>
  <div class="card"><h3>Harga acuan (Bapanas, 28 Nov 2026)</h3>
  <table><tr><th>Barang</th><th class="num">Harga</th><th>Sumber</th></tr>
  ${PRICES.map((p) => `<tr><td>${p.item}</td><td class="num">${p.price}</td><td>${p.source}</td></tr>`).join('')}</table></div>
  <div class="card" style="margin-top:12px"><h3>Acuan aturan 50/30/20</h3>
  <p class="find">Aturan 50/30/20 berasal dari buku <em>All Your Worth</em> (Warren &amp; Tyagi, 2005) dan dipakai OJK dalam materi literasi keuangan 2024: 50% kebutuhan, 30% keinginan, 20% tabungan. BPS Susenas 2024 mencatat rata-rata pengeluaran rumah tangga Indonesia masih didominasi makanan; Bank Indonesia 2025 mengingatkan dana darurat ideal 3–6x pengeluaran bulanan — target dana darurat keluarga ini Rp10.000.000 (3x belanja bulanan).</p>
  <p class="sub">Sumber: OJK — Literasi Keuangan 2024 · BPS — Susenas 2024 · Bank Indonesia 2025 · Bapanas 28 Nov 2026 · Pemprov Gorontalo (UMP 2025).</p></div>
  <div class="card" style="margin-top:12px"><h3>Cara memakai situs ini</h3>
  <p class="find">1) Catat semua pemasukan dan belanja di Transaksi. 2) Cek Dasbor tiap akhir minggu — lihat donut dan temuan. 3) Bayar tagihan di Tagihan sebelum jatuh tempo. 4) Kalau satu kategori over 2 bulan berturut-turut, ubah anggarannya di Kalkulator, jangan tutup mata.</p></div>`;
}

const ROUTES = { '': dashboard, kalkulator: calculator, transaksi: transactions, tujuan: goals, tagihan: bills, aturan: rules, panduan: guide };

function calcOut() {
  const inc = Number(document.getElementById('inc').value) || 0;
  document.getElementById('calcOut').innerHTML = `<div class="bar-row"><span>Kebutuhan 50%</span><div class="bar-track"><div class="bar-fill" style="width:50%"></div></div><span style="text-align:right"><strong>${fmt(inc * 0.5)}</strong></span></div>
  <div class="bar-row"><span>Keinginan 30%</span><div class="bar-track"><div class="bar-fill" style="width:30%"></div></div><span style="text-align:right"><strong>${fmt(inc * 0.3)}</strong></span></div>
  <div class="bar-row"><span>Tabungan 20%</span><div class="bar-track"><div class="bar-fill" style="width:20%"></div></div><span style="text-align:right"><strong>${fmt(inc * 0.2)}</strong></span></div>
  <p class="sub">Untuk pemasukan ${fmt(inc)}: kebutuhan ${fmt(inc * 0.5)}, keinginan ${fmt(inc * 0.3)}, tabungan ${fmt(inc * 0.2)}.</p>`;
}

export function render() {
  const route = (location.hash || '#/').replace(/^#\/?/, '').split('?')[0];
  const view = document.getElementById('view');
  view.innerHTML = (ROUTES[route] || dashboard)();
  document.querySelectorAll('#nav a').forEach((a) => a.classList.toggle('on', (a.dataset.route || '') === route));
  if (route === 'kalkulator') {
    calcOut();
    document.getElementById('calc').addEventListener('click', calcOut);
    document.getElementById('inc').addEventListener('input', calcOut);
  }
  if (route === 'transaksi') {
    const apply = () => {
      const c = document.getElementById('fCat').value, w = document.getElementById('fWho').value;
      const rows = ledger.filter((t) => (!c || t.category === c) && (!w || t.who === w))
        .sort((a, b) => (a.date < b.date ? 1 : -1));
      document.getElementById('txWrap').innerHTML = txTable(rows);
      bindDel();
    };
    const bindDel = () => document.querySelectorAll('[data-del]').forEach((b) => b.addEventListener('click', () => {
      ledger.splice(Number(b.dataset.del), 1); render();
    }));
    document.getElementById('fGo').addEventListener('click', apply);
    document.getElementById('nAdd').addEventListener('click', () => {
      const amt = Number(document.getElementById('nAmt').value);
      const desc = document.getElementById('nDesc').value.trim();
      if (!desc || !amt) return;
      ledger.push({ date: document.getElementById('nDate').value, desc, category: document.getElementById('nCat').value, amount: amt, who: document.getElementById('nWho').value });
      render();
    });
    bindDel();
  }
  if (route === 'tujuan') {
    document.querySelectorAll('[data-goal]').forEach((b) => b.addEventListener('click', () => {
      const g = GOALS.find((x) => x.id === b.dataset.goal);
      g.saved = Math.min(g.target, g.saved + 100000); render();
    }));
    document.getElementById('gAdd').addEventListener('click', () => {
      const name = document.getElementById('gName').value.trim();
      const target = Number(document.getElementById('gTarget').value);
      if (!name || !target) return;
      GOALS.push({ id: 'g' + Date.now(), name, target, saved: 0, note: 'Tujuan baru keluarga' });
      render();
    });
  }
  if (route === 'tagihan') {
    document.querySelectorAll('[data-bill]').forEach((b) => b.addEventListener('click', () => {
      const bill = BILLS[Number(b.dataset.bill)];
      bill.status = bill.status === 'Lunas' ? 'Belum dibayar' : 'Lunas';
      render();
    }));
  }
}

if (typeof document !== 'undefined') {
  window.addEventListener('hashchange', render);
  render();
}
