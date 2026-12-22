import { Link } from "react-router-dom";

const Img = ({ n, h }) => (
  <div className="ph" style={{ minHeight: h }}>
    <img src={`/figma/${n}.png`} alt="" onError={(e) => (e.target.style.display = "none")} />
  </div>
);
const WA = "https://wa.me/62895422355579";

const solusi = [
  ["Master Data Terpusat", "Kelola informasi barang, supplier, pelanggan, dan gudang secara terstruktur agar data bisnis lebih mudah ditemukan dan dikelola."],
  ["Manajemen Pembelian", "Catat transaksi pembelian barang, kelola faktur supplier, dan pantau riwayat pembelian perusahaan."],
  ["Manajemen Penjualan", "Kelola transaksi penjualan, data pelanggan, dan riwayat faktur untuk mempermudah aktivitas bisnis."],
  ["Kontrol Persediaan", "Pantau stok barang, catat pergerakan persediaan, dan kelola stok berdasarkan gudang."],
];
const beli = "Catat pembelian barang melalui faktur, tentukan supplier, gudang penerimaan, metode pembayaran, pajak, dan detail barang.";
const fitur = [
  ["Dashboard Bisnis", "Dapatkan gambaran aktivitas bisnis melalui dashboard yang menampilkan ringkasan informasi dan grafik operasional."],
  ["Manajemen Inventori", "Kelola data barang, kode produk, kategori, satuan, harga jual, dan informasi stok dalam satu tempat."],
  ["Manajemen Supplier", "Simpan dan kelola informasi supplier untuk mempermudah proses pembelian dan pengelolaan mitra bisnis."],
  ["Manajemen Pelanggan", "Kelola data pelanggan, informasi kontak, alamat, dan kategori pelanggan secara terstruktur."],
  ["Manajemen Gudang", "Kelola data gudang untuk membantu pengaturan dan pemantauan persediaan perusahaan."],
  ["Transaksi Pembelian", beli],
  ["Transaksi Penjualan", "Kelola faktur penjualan dan pencatatan transaksi kepada pelanggan secara lebih terorganisir."],
  ["Mutasi Stok", "Catat pergerakan persediaan untuk membantu mengontrol perubahan stok barang."],
  ["Laporan Stok", "Pantau informasi persediaan dan stok berdasarkan gudang untuk mempermudah pengawasan barang."],
  ["User Management", "Kelola pengguna sistem melalui manajemen akun agar penggunaan aplikasi lebih terorganisir."],
];
const alasan = ["Pengelolaan Terpusat", "Proses Lebih Terstruktur", "Informasi Lebih Mudah Diakses", "Pemantauan Persediaan", "Pengelolaan Pengguna", "Antarmuka yang Praktis"];
const paket = [
  ["Free", "Rp 0", "Gratis selamanya", "", "1 User|1 Gudang|Dashboard bisnis|Manajemen barang|Manajemen supplier|Manajemen pelanggan|Transaksi pembelian dan penjualan|Laporan stok dasar"],
  ["Pro", "Rp 149.000", "Per bulan dibayar per tahun", "Semua Fitur Paket Gratis", "3 User|3 Gudang|Semua fitur Free|Manajemen stok|Mutasi stok|Riwayat transaksi|Export laporan|Pengelolaan pengguna"],
  ["Elite", "Rp 279.900", "Per bulan dibayar per tahun", "Semua Fitur Paket Pro", "10 Pengguna|10 Gudang|Multi-gudang|Laporan stok per gudang|Monitoring pembelian|Monitoring penjualan|Pengelolaan operasional lebih lengkap"],
  ["Enterprise", "Rp 399.900", "Per bulan dibayar per tahun", "Semua Fitur Paket Elite", "Sesuai kebutuhan|Semua fitur Business|Konfigurasi sesuai perusahaan|Kapasitas pengguna fleksibel|Kapasitas gudang fleksibel|Dukungan implementasi|Konsultasi kebutuhan sistem"],
];
const unggul = [
  ["Pengelolaan Lebih Mudah", "Kelola data barang, supplier, pelanggan, dan transaksi dalam satu platform."],
  ["Kontrol Stok Terstruktur", "Pantau persediaan dan pergerakan barang untuk membantu pengelolaan gudang."],
  ["Informasi Bisnis Terpusat", "Akses informasi pembelian, penjualan, dan persediaan dengan lebih praktis."],
];
const faq = [
  ["Apa itu Aspytheo ERP?", "Sistem manajemen bisnis untuk mengelola barang, supplier, pelanggan, gudang, pembelian, penjualan, dan persediaan dalam satu platform."],
  ["Siapa saja yang bisa menggunakan Aspytheo ERP?", "Toko bangunan dan usaha lain yang mengelola stok barang."],
  ["Apakah Aspytheo ERP bisa mengelola stok barang?", "Bisa, termasuk stok per gudang."],
  ["Apakah bisa mencatat transaksi pembelian?", "Bisa, melalui faktur pembelian."],
  ["Apakah bisa mengelola transaksi penjualan?", "Bisa, melalui faktur penjualan."],
  ["Apakah data supplier dan pelanggan bisa disimpan?", "Bisa, keduanya punya menu master sendiri."],
  ["Apakah Aspytheo ERP mendukung banyak pengguna?", "Hubungi kami untuk kebutuhan akun tambahan."],
  ["Apakah tersedia laporan persediaan?", "Tersedia laporan stok per gudang."],
  ["Bagaimana cara mulai menggunakan Aspytheo ERP?", "Klik Daftar, buat akun toko, lalu masuk."],
];
const footer = [
  ["Tentang Kami", "Tentang Aspytheo|Kebijakan Privasi|Syarat dan Ketentuan|Karier"],
  ["Fitur ERP", "Inventori|Manajemen Supplier|Manajemen Pelanggan|Manajemen Gudang|Pembelian|Penjualan|Mutasi Stok|Laporan Stok"],
  ["Layanan", "Demo Aplikasi|Panduan Pengguna|Bantuan Implementasi|Konsultasi"],
];

export default function Landing() {
  return (
    <div className="lp">
      <style>{css}</style>
      <nav className="w bar">
        <b className="logo">Aspytheo</b>
        <span className="menu"><a href="#fitur">Fitur</a><a href="#harga">Harga</a><a href="#faq">Bantuan</a></span>
        <span><Link to="/login">Masuk</Link> <Link className="btn" to="/register">Coba Gratis</Link></span>
      </nav>

      <header className="w center">
        <h1>Kelola Bisnis Lebih Mudah,<br />Stok Lebih Terkontrol</h1>
        <p className="lead">Sistem manajemen bisnis terintegrasi untuk membantu perusahaan mengelola barang, supplier, pelanggan, pembelian, penjualan, dan persediaan dalam satu platform. Pantau aktivitas bisnis, kelola transaksi, dan kontrol stok dari satu sistem yang praktis dan terstruktur.</p>
        <p><Link className="btn" to="/register">Daftar Sekarang</Link> <a className="btn gold" href={WA}>Jadwalkan Demo</a></p>
        <Img n="hero" h={320} />
      </header>

      <section className="w">
        <div className="two">
          <h2>Kelola Seluruh Operasional Bisnis dalam Satu Sistem</h2>
          <p>Aspytheo ERP membantu perusahaan mengelola aktivitas operasional sehari-hari dengan lebih terorganisir. Mulai dari pengelolaan data barang hingga transaksi pembelian dan penjualan, semuanya dapat dilakukan melalui satu platform.</p>
        </div>
        <div className="two">{solusi.map(([t, d]) => <div className="card" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
      </section>

      <div className="w two"><Img n="hp" h={240} /><div><h2>Keuntungan Maksimal Dengan Pencatatan Optimal</h2><Link className="btn" to="/register">Coba Gratis Sekarang</Link></div></div>
      <div className="blue">
        <div className="w two">
          <div><h2>Semua Kebutuhan Operasional Bisnis Lebih Terorganisir</h2><p>Dengan Aspytheo ERP, kamu dapat mengelola berbagai aktivitas operasional perusahaan melalui satu sistem. Tidak perlu lagi memisahkan pencatatan barang, supplier, pelanggan, dan transaksi dalam banyak aplikasi. Satu sistem. Satu pengelolaan. Operasional lebih terkontrol.</p></div>
          <Img n="desktop" h={280} />
        </div>
      </div>

      <section className="w" id="fitur">
        <h2 className="center">Fitur yang Membantu Mengelola Bisnis</h2>
        <div className="three">{fitur.map(([t, d], i) => <div className="card" key={t}><Img n={`fitur${i + 1}`} h={160} /><h3>{i + 1}. {t}</h3><p>{d}</p></div>)}</div>
        <div className="card">
          <h3>Kontrol Persediaan Bisnis dengan<br />Lebih Mudah</h3>
          <p>Ketahui kondisi persediaan perusahaan tanpa harus memeriksa catatan secara manual. Aspytheo ERP membantu kamu memantau data stok dan aktivitas pergerakan barang sehingga pengelolaan gudang menjadi lebih terstruktur.</p>
          <Img n="tabel" h={240} />
          <Link className="btn full" to="/register">Coba Fitur Persediaan</Link>
        </div>
      </section>

      <section className="w">
        <h2 className="center">Mengapa Menggunakan Aspytheo ERP?</h2>
        <div className="two">
          <Img n="why" h={320} />
          <div>{alasan.map((a, i) => <details name="why" open={!i} key={a}><summary>{a}</summary><p>{i ? fitur[[0, 5, 0, 8, 9, 0][i]][1] : "Seluruh data operasional bisnis dapat dikelola melalui satu platform."}</p></details>)}</div>
        </div>
      </section>

      <section className="w" id="harga">
        <h2 className="center">Pilih Paket yang Tepat untuk Bisnis Anda</h2>
        <div className="price">
          {paket.map(([n, h, k, s, l], i) => (
            <div key={n} className={i === 3 ? "hot" : ""}>
              <span className="tag">{n}</span><h3 className="big">{h}</h3><p>{k}</p>
              {i ? <a className="btn" href={WA}>{i === 3 ? "Hubungi Kami" : "Pilih Paket"}</a> : <Link className="btn" to="/register">Daftar Gratis</Link>}
              {s && <h4>{s}</h4>}
              <ul>{l.split("|").map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <p className="center">Kelola Bisnis Lebih Baik Bersama Aspytheo ERP. Pilih solusi yang sesuai dengan kebutuhan bisnis Anda.</p>
      </section>

      <section className="w center">
        <h2>Mengapa Bisnis Memilih Aspytheo ERP?</h2>
        <div className="three">{unggul.map(([t, d], i) => <div key={t}><Img n={`t${i + 1}`} h={190} /><h3>{t}</h3><p>{d}</p></div>)}</div>
        <div className="three">{["Perdagangan", "Distribusi", "Pergudangan", "Grosir", "Retail", "Perusahaan"].map((x) => <div className="card" key={x}><h3>{x}</h3></div>)}</div>
      </section>

      <section className="w" id="faq">
        <h2 className="center">Pertanyaan yang Sering Diajukan</h2>
        <div className="two">{faq.map(([q, a]) => <details className="card" key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <p className="center">Ada pertanyaan? Kontak kami via whatsapp di: <a href={WA}>+62 895 422 355579</a></p>
      </section>

      <footer className="w">
        <div className="card two cta">
          <div><h3>Butuh Bantuan Memilih Solusi yang Tepat?</h3><p>Tim Aspytheo siap membantu Anda memahami fitur, penggunaan dan pilihan paket ERP yang sesuai.</p></div>
          <div><p>Mulai Diskusikan Kebutuhan Bisnis Anda</p><a className="btn gold" href={WA}>Hubungi Kami</a></div>
        </div>
        <div className="cols">
          {footer.map(([t, l]) => <div key={t}><h4>{t}</h4>{l.split("|").map((x) => <p key={x}>{x}</p>)}</div>)}
          <div><h4>Hubungi Kami</h4><p>+62 895 422 355579 (WA only)</p><p>hello@aspytheo.com</p><p>Sarirejo</p></div>
        </div>
        <hr /><p>© 2026 aspytheo</p>
      </footer>
    </div>
  );
}

const css = `
.lp{background:#fff;color:#27365f;font-size:16px;line-height:1.55}
.lp h1,.lp h2,.lp h3{line-height:1.3;color:#1f3270}.lp h1{font-size:clamp(30px,4vw,48px)}.lp h2{font-size:clamp(24px,3vw,34px)}
.lp a{color:#4671e6}.lp .w{padding:40px 150px}
.lp .bar{display:flex;justify-content:space-between;align-items:center;padding-block:16px}.logo{font-size:24px;color:#4671e6}.menu a{margin:0 12px}
.lp .center{text-align:center}.lead{max-width:880px;margin:16px auto}
.lp .btn{display:inline-block;background:#4671e6;color:#fff;padding:10px 22px;border-radius:6px}.lp .btn.gold{background:#fbbd38;color:#27365f}.lp .full{display:block;text-align:center}
.two,.three,.price,.cols{display:grid;gap:24px;margin-bottom:24px;align-items:center}
.two{grid-template-columns:repeat(2,1fr)}.three{grid-template-columns:repeat(3,1fr)}.cols{grid-template-columns:repeat(4,1fr);align-items:start}
.card{border:1px solid #e8edfa;border-radius:8px;padding:32px;box-shadow:0 6px 24px #4671e612;align-self:stretch;margin-bottom:12px}
.ph{background:#f3f6ff;border-radius:8px}.ph img{width:100%;display:block}
.blue{background:#4671e6;color:#fff}.lp .blue h2{color:#fff}
.lp summary{cursor:pointer;font-weight:700;padding:8px 0}.lp details{border-bottom:1px solid #e8edfa}
.price{grid-template-columns:repeat(4,1fr);gap:0;border:1px solid #e8edfa;align-items:stretch}.price>div{padding:28px;border-right:1px solid #e8edfa}.price .hot{background:#f3f6ff}
.tag{background:#eaf0ff;padding:6px 16px;border-radius:6px;font-size:13px}.lp .big{font-size:30px;margin:16px 0 0}
.price ul{list-style:none;padding:0}.price li{padding:4px 0}.price li:before{content:"✓ ";color:#2fae66}
.cta{background:#fff8ea}
@media(max-width:1200px){.lp .w{padding-inline:48px}}
@media(max-width:600px){.lp .w{padding-inline:16px}}
@media(max-width:900px){.price,.cols,.three{grid-template-columns:repeat(2,1fr)}.menu{display:none}}
@media(max-width:600px){.two,.three,.price,.cols{grid-template-columns:1fr}}
`;