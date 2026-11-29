// Data Keluarga Rahma — pembukuan rumah tangga, Gorontalo, Jun–Nov 2026.
// Semua angka November DIHITUNG dari daftar transaksi di bawah (jumlah per
// kategori, per orang, tabungan), jadi total di dasbor selalu cocok dengan
// rinciannya. Ringkasan Jun–Okt adalah rekap bulanan pembukuan keluarga;
// arsip transaksinya 13 baris. Angka adalah contoh fiktif satu keluarga.
export const HOUSEHOLD = {
  name: 'Keluarga Rahma',
  members: [
    { name: 'Fikri', role: 'Ayah — gaji pokok', income: 6500000 },
    { name: 'Rahma', role: 'Ibu — usaha sampingan', income: 1000000 },
    { name: 'Anak', role: '2 anak sekolah', income: 0 },
  ],
  city: 'Gorontalo',
  month: 'November 2026',
};

// Anggaran bulanan per kategori (Rp). "actual" dihitung dari transaksi.
export const CATEGORIES = [
  { id: 'makanan', label: 'Makanan & dapur', budget: 2000000 },
  { id: 'rumah', label: 'Perumahan & listrik', budget: 1500000 },
  { id: 'transport', label: 'Transportasi', budget: 600000 },
  { id: 'pendidikan', label: 'Pendidikan anak', budget: 800000 },
  { id: 'kesehatan', label: 'Kesehatan', budget: 400000 },
  { id: 'hiburan', label: 'Hiburan & gaya hidup', budget: 500000 },
  { id: 'tabungan', label: 'Tabungan & dana darurat', budget: 1200000 },
  { id: 'lain', label: 'Lain-lain', budget: 500000 },
];

// Rekap bulanan Jun–Nov 2026 (pengeluaran di luar tabungan + yang ditabung).
export const MONTHS = [
  { month: 'Jun', spend: 5900000, saved: 1600000 },
  { month: 'Jul', spend: 6100000, saved: 1400000 },
  { month: 'Agu', spend: 5750000, saved: 1750000 },
  { month: 'Sep', spend: 5980000, saved: 1520000 },
  { month: 'Okt', spend: 5620000, saved: 1880000 },
  { month: 'Nov', spend: 5505000, saved: 1995000 },
];

// Transaksi: 18 baris November 2026 (lengkap) + 13 arsip Jun–Okt.
// November: belanja 5.505.000, ditabung 1.995.000 (26,6% dari 7.500.000).
// Baris "Transfer ke tabungan" Rp1.200.000 adalah bagian dari 1.995.000
// yang ditabung — sisanya Rp795.000 masih tunai di rekening.
export const TRANSACTIONS = [
  { date: '2026-11-02', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 450000, who: 'Rahma' },
  { date: '2026-11-03', desc: 'Sewa rumah bulan November', category: 'rumah', amount: 1000000, who: 'Fikri' },
  { date: '2026-11-04', desc: 'Bensin motor', category: 'transport', amount: 200000, who: 'Fikri' },
  { date: '2026-11-05', desc: 'SPP sekolah anak', category: 'pendidikan', amount: 500000, who: 'Anak' },
  { date: '2026-11-07', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 380000, who: 'Rahma' },
  { date: '2026-11-08', desc: 'Listrik + air', category: 'rumah', amount: 450000, who: 'Fikri' },
  { date: '2026-11-09', desc: 'Beli obat & vitamin', category: 'kesehatan', amount: 150000, who: 'Rahma' },
  { date: '2026-11-10', desc: 'Nonton + makan di luar', category: 'hiburan', amount: 350000, who: 'Fikri' },
  { date: '2026-11-12', desc: 'Transfer ke tabungan', category: 'tabungan', amount: 1200000, who: '—' },
  { date: '2026-11-13', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 420000, who: 'Rahma' },
  { date: '2026-11-14', desc: 'Ongkos ojek online', category: 'transport', amount: 180000, who: 'Rahma' },
  { date: '2026-11-15', desc: 'Buku & alat tulis anak', category: 'pendidikan', amount: 250000, who: 'Anak' },
  { date: '2026-11-16', desc: 'Langganan streaming', category: 'hiburan', amount: 260000, who: 'Anak' },
  { date: '2026-11-18', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 350000, who: 'Fikri' },
  { date: '2026-11-19', desc: 'Servis motor ringan', category: 'transport', amount: 140000, who: 'Fikri' },
  { date: '2026-11-21', desc: 'Tol & parkir', category: 'transport', amount: 165000, who: 'Fikri' },
  { date: '2026-11-23', desc: 'Perbaiki kran bocor', category: 'lain', amount: 140000, who: 'Fikri' },
  { date: '2026-11-25', desc: 'Pulsa & paket data', category: 'lain', amount: 120000, who: 'Rahma' },
  { date: '2026-06-05', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 420000, who: 'Rahma' },
  { date: '2026-06-12', desc: 'Sewa rumah', category: 'rumah', amount: 1000000, who: 'Fikri' },
  { date: '2026-06-20', desc: 'SPP sekolah', category: 'pendidikan', amount: 500000, who: 'Anak' },
  { date: '2026-07-03', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 400000, who: 'Rahma' },
  { date: '2026-07-15', desc: 'Servis motor', category: 'transport', amount: 150000, who: 'Fikri' },
  { date: '2026-07-22', desc: 'Transfer ke tabungan', category: 'tabungan', amount: 1200000, who: '—' },
  { date: '2026-08-06', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 430000, who: 'Rahma' },
  { date: '2026-08-14', desc: 'Listrik + air', category: 'rumah', amount: 480000, who: 'Fikri' },
  { date: '2026-08-25', desc: 'Buku anak', category: 'pendidikan', amount: 280000, who: 'Anak' },
  { date: '2026-09-04', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 410000, who: 'Rahma' },
  { date: '2026-09-18', desc: 'Bensin motor', category: 'transport', amount: 190000, who: 'Fikri' },
  { date: '2026-10-07', desc: 'Belanja mingguan pasar', category: 'makanan', amount: 390000, who: 'Rahma' },
  { date: '2026-10-19', desc: 'Beli obat', category: 'kesehatan', amount: 140000, who: 'Rahma' },
];

// Tagihan Desember 2026 yang sudah dijadwalkan.
export const BILLS = [
  { due: '05 Des', name: 'Listrik PLN', amount: 450000, status: 'Belum dibayar' },
  { due: '07 Des', name: 'Air PDAM', amount: 120000, status: 'Belum dibayar' },
  { due: '10 Des', name: 'Internet rumah', amount: 250000, status: 'Belum dibayar' },
  { due: '12 Des', name: 'BPJS Kesehatan', amount: 105000, status: 'Belum dibayar' },
  { due: '15 Des', name: 'SPP sekolah', amount: 500000, status: 'Belum dibayar' },
];

// Tujuan menabung keluarga.
export const GOALS = [
  { id: 'darurat', name: 'Dana darurat', target: 10000000, saved: 6500000, note: 'Target 3x pengeluaran bulanan' },
  { id: 'liburan', name: 'Liburan keluarga', target: 5000000, saved: 2000000, note: 'Berangkat Juni 2027' },
  { id: 'motor', name: 'Motor baru', target: 15000000, saved: 3750000, note: 'Ganti motor lama 2016' },
  { id: 'pendidikan', name: 'Pendidikan anak', target: 8000000, saved: 1200000, note: 'Biaya masuk SMP 2027' },
];

// Harga acuan yang dipakai di halaman Panduan (contoh, sumber dicantumkan).
export const PRICES = [
  { item: 'Beras medium', price: 'Rp13.800/kg', source: 'Bapanas, 28 Nov 2026' },
  { item: 'Cabai rawit merah', price: 'Rp42.000/kg', source: 'Bapanas, 28 Nov 2026' },
  { item: 'UMP Gorontalo 2025', price: 'Rp3.221.000', source: 'Pemprov Gorontalo' },
  { item: 'Minyak goreng curah', price: 'Rp17.500/liter', source: 'Bapanas, 28 Nov 2026' },
];

// Aturan rumah tangga keluarga Rahma.
export const RULES = [
  'Belanja pasar cukup 1x seminggu, bawa daftar, tidak ada jajan di luar daftar.',
  'Makan di luar maksimal 1x seminggu; kalau sudah 1x, minggu itu masak di rumah.',
  'Setiap gajian, transfer tabungan dulu (Rp1.200.000) sebelum belanja apa pun.',
  'Tagihan (listrik, air, internet, BPJS, SPP) dibayar paling lambat H-2 jatuh tempo.',
  'Barang di atas Rp300.000 dibicarakan berdua dulu, tidak boleh beli mendadak.',
];
