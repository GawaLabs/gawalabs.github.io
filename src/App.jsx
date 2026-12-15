import logo from './assets/logo.png'

const WA = 'https://wa.me/6280000000000?text=Halo%20Gawalabs%2C%20saya%20ingin%20konsultasi'

const services = [
  { icon: '🌐', title: 'Company Profile', desc: 'Website profesional untuk memperkenalkan bisnis Anda dengan kesan pertama yang kuat.' },
  { icon: '🛒', title: 'Toko Online', desc: 'Katalog, keranjang, dan pembayaran terintegrasi agar jualan berjalan 24 jam.' },
  { icon: '⚙️', title: 'Aplikasi Web Custom', desc: 'Dashboard, sistem internal, dan aplikasi sesuai alur kerja bisnis Anda.' },
  { icon: '🚀', title: 'Landing Page', desc: 'Halaman cepat dan fokus konversi untuk kampanye dan peluncuran produk.' },
]

const trainings = [
  { title: 'Web Development', level: 'Pemula – Menengah', topics: 'HTML, CSS, JavaScript, React' },
  { title: 'Backend & Database', level: 'Menengah', topics: 'Node.js, REST API, SQL' },
  { title: 'Dasar IT & Karier', level: 'Pemula', topics: 'Git, Linux, logika pemrograman' },
]

const steps = [
  ['01', 'Diskusi', 'Kami pahami kebutuhan dan tujuan Anda.'],
  ['02', 'Desain', 'Rancangan tampilan untuk disetujui bersama.'],
  ['03', 'Develop', 'Dibangun rapi, cepat, dan responsif.'],
  ['04', 'Rilis', 'Online, plus dukungan setelah peluncuran.'],
]

const Section = ({ id, label, title, children }) => (
  <section id={id} className="mx-auto max-w-6xl px-6 py-20 md:py-24">
    <p className="text-sm font-semibold uppercase tracking-widest text-coral-600">{label}</p>
    <h2 className="mt-2 max-w-2xl text-3xl font-extrabold tracking-tight md:text-4xl">{title}</h2>
    <div className="mt-10">{children}</div>
  </section>
)

const Button = ({ href, children, variant = 'primary' }) => (
  <a
    href={href}
    className={
      'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition ' +
      (variant === 'primary'
        ? 'bg-coral-500 text-white shadow-sm hover:bg-coral-600'
        : 'border border-bark-900/15 text-bark-900 hover:bg-fur-100')
    }
  >
    {children}
  </a>
)

export default function App() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-bark-900/5 bg-cream/85 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <a href="#" className="flex items-center gap-2.5">
            <img src={logo} alt="Logo Gawalabs" className="h-9 w-9 rounded-xl" />
            <span className="text-lg font-extrabold tracking-tight">Gawa<span className="text-coral-500">labs</span></span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-bark-700 md:flex">
            <a href="#layanan" className="hover:text-coral-600">Layanan</a>
            <a href="#training" className="hover:text-coral-600">Training</a>
            <a href="#proses" className="hover:text-coral-600">Proses</a>
          </div>
          <Button href={WA}>Hubungi Kami</Button>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-coral-100 blur-3xl" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-block rounded-full bg-fur-100 px-3 py-1 text-xs font-semibold text-bark-700">
                Website & Training IT
              </span>
              <h1 className="mt-5 text-4xl font-extrabold leading-tight tracking-tight md:text-6xl">
                Kami bangun website, <span className="text-coral-500">dan SDM</span> di baliknya.
              </h1>
              <p className="mt-5 max-w-lg text-lg text-bark-700">
                Gawalabs membantu bisnis tampil online lewat website yang rapi dan cepat, serta membekali tim dan individu dengan skill IT yang siap dipakai.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button href={WA}>Konsultasi Gratis</Button>
                <Button href="#layanan" variant="ghost">Lihat Layanan</Button>
              </div>
            </div>
            <div className="mx-auto w-full max-w-sm">
              <img src={logo} alt="Maskot Gawalabs" className="aspect-square w-full rounded-[2.5rem] object-cover shadow-xl shadow-coral-500/20" />
            </div>
          </div>
        </div>

        <Section id="layanan" label="Layanan" title="Pembuatan website yang sesuai kebutuhan bisnis Anda">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <div key={s.title} className="rounded-2xl border border-bark-900/10 bg-white p-6 transition hover:-translate-y-1 hover:border-coral-400 hover:shadow-lg hover:shadow-coral-500/10">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-coral-50 text-xl">{s.icon}</div>
                <h3 className="mt-4 font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-bark-700">{s.desc}</p>
              </div>
            ))}
          </div>
        </Section>

        <div className="bg-fur-100/60">
          <Section id="training" label="Training IT" title="Belajar langsung dari praktisi, fokus pada praktik">
            <div className="grid gap-5 md:grid-cols-3">
              {trainings.map((t) => (
                <div key={t.title} className="rounded-2xl bg-white p-6 shadow-sm">
                  <span className="rounded-full bg-fur-100 px-2.5 py-1 text-xs font-semibold text-bark-700">{t.level}</span>
                  <h3 className="mt-4 text-lg font-bold">{t.title}</h3>
                  <p className="mt-2 text-sm text-bark-700">{t.topics}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-bark-700">Tersedia untuk perorangan, kampus, maupun training in-house untuk perusahaan.</p>
          </Section>
        </div>

        <Section id="proses" label="Proses Kerja" title="Alur sederhana, hasil jelas">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([n, t, d]) => (
              <div key={n}>
                <div className="text-4xl font-extrabold text-coral-400">{n}</div>
                <h3 className="mt-2 font-bold">{t}</h3>
                <p className="mt-1 text-sm text-bark-700">{d}</p>
              </div>
            ))}
          </div>
        </Section>

        <section className="mx-auto max-w-6xl px-6 pb-20">
          <div className="rounded-3xl bg-coral-500 px-8 py-14 text-center text-white">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">Siap memulai proyek atau training?</h2>
            <p className="mx-auto mt-3 max-w-xl text-white/90">Ceritakan kebutuhan Anda, kami balas dengan rencana dan estimasi.</p>
            <a href={WA} className="mt-7 inline-flex rounded-full bg-white px-7 py-3 text-sm font-semibold text-coral-600 transition hover:bg-bark-900 hover:text-white">
              Chat via WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-bark-900/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-bark-700 sm:flex-row">
          <div className="flex items-center gap-2">
            <img src={logo} alt="" className="h-6 w-6 rounded-md" />
            <span className="font-bold text-bark-900">Gawalabs</span>
          </div>
          <p>© {new Date().getFullYear()} Gawalabs. Semua hak dilindungi.</p>
        </div>
      </footer>
    </>
  )
}
