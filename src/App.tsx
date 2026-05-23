import { useState, useRef, useEffect } from "react";

// ─── ICONS (Lucide subset, inline SVG paths) ──────────────────────────────────
const Icon = ({ d, size = 18, color = "currentColor", stroke = 1.8 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round">
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const ICONS = {
  home:       "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
  search:     "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
  plus:       "M12 5v14M5 12h14",
  chevRight:  "M9 18l6-6-6-6",
  chevDown:   "M6 9l6 6 6-6",
  chevLeft:   "M15 18l-6-6 6-6",
  check:      "M20 6L9 17l-5-5",
  circle:     "M12 22a10 10 0 100-20 10 10 0 000 20z",
  leaf:       "M2 22c1.25-1.25 2.64-3.19 3.56-5.7C7 12.41 8.05 10 12 10c0 3-1 6-4 8l4-4c1.5 2.5 2 5 2 8",
  dollar:     ["M12 1v22","M17 5H9.5a3.5 3.5 0 100 7h5a3.5 3.5 0 110 7H6"],
  trending:   "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6",
  bar:        "M18 20V10M12 20V4M6 20v-6",
  shield:     "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  target:     ["M12 22a10 10 0 100-20 10 10 0 000 20z","M12 18a6 6 0 100-12 6 6 0 000 12z","M12 14a2 2 0 100-4 2 2 0 000 4z"],
  box:        ["M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z","M3.27 6.96L12 12.01l8.73-5.05","M12 22.08V12"],
  calendar:   ["M19 4H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2z","M16 2v4M8 2v4M3 10h18"],
  clipboard:  ["M16 4h2a2 2 0 012 2v14a2 2 0 01-2 2H6a2 2 0 01-2-2V6a2 2 0 012-2h2","M9 2h6a1 1 0 011 1v2a1 1 0 01-1 1H9a1 1 0 01-1-1V3a1 1 0 011-1z"],
  image:      ["M19 3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2z","M8.5 10a1.5 1.5 0 100-3 1.5 1.5 0 000 3z","M21 15l-5-5L5 21"],
  alert:      ["M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z","M12 9v4M12 17h.01"],
  send:       "M22 2L11 13 M22 2l-7 20-4-9-9-4 20-7z",
  sun:        ["M12 7a5 5 0 100 10A5 5 0 0012 7z","M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"],
  moon:       "M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z",
  award:      ["M12 15a7 7 0 100-14 7 7 0 000 14z","M8.21 13.89L7 23l5-3 5 3-1.21-9.12"],
  tool:       "M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.76 3.76z",
  msg:        ["M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"],
  eye:        ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z","M12 9a3 3 0 100 6 3 3 0 000-6z"],
  coffee:     ["M18 8h1a4 4 0 010 8h-1","M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z","M6 1v3M10 1v3M14 1v3"],
  star:       "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
  file:       ["M13 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V9z","M13 2v7h7"],
  users:      ["M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2","M9 7a4 4 0 100 8 4 4 0 000-8z","M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"],
  lock:       ["M19 11H5a2 2 0 00-2 2v7a2 2 0 002 2h14a2 2 0 002-2v-7a2 2 0 00-2-2z","M7 11V7a5 5 0 0110 0v4"],
  bell:       ["M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9","M13.73 21a2 2 0 01-3.46 0"],
  info:       ["M12 22a10 10 0 100-20 10 10 0 000 20z","M12 8h.01","M12 12v4"],
  trash:      ["M3 6h18","M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2"],
  edit:       ["M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7","M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z"],
  back:       "M19 12H5m7-7l-7 7 7 7",
  menu:       "M3 12h18M3 6h18M3 18h18",
};

// ─── COLOUR TOKENS ────────────────────────────────────────────────────────────
const T = {
  bg:        "#FAFAF8",
  surface:   "#FFFFFF",
  border:    "#E8E5DF",
  borderSub: "#F0EDE8",
  text:      "#1A1714",
  textMid:   "#6B6560",
  textSub:   "#9E9990",
  amber:     "#B8720F",
  amberBg:   "#FDF3E3",
  amberBdr:  "#F0C87A",
  green:     "#2D7A3E",
  greenBg:   "#EDF7EE",
  red:       "#A32D2D",
  redBg:     "#FDF0F0",
  redBdr:    "#F4BBBB",
  stone:     "#7A7470",
  stoneBg:   "#F5F3F0",
};

const css = (strings, ...vals) => strings.reduce((a, s, i) => a + s + (vals[i] ?? ""), "");

// ─── TYPOGRAPHY ───────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
  *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent;}
  body{font-family:'DM Sans',sans-serif;background:${T.bg};color:${T.text};font-size:14px;line-height:1.5;}
  .serif{font-family:'Lora',serif;}
  button{background:none;border:none;cursor:pointer;font-family:inherit;color:inherit;}
  input,textarea{font-family:'DM Sans',sans-serif;font-size:14px;}
  ::-webkit-scrollbar{width:3px;}
  ::-webkit-scrollbar-thumb{background:${T.border};border-radius:99px;}
`;

// ─── PRIMITIVES ───────────────────────────────────────────────────────────────

const Badge = ({ label, variant = "default" }) => {
  const map = {
    default: { bg: T.stoneBg, color: T.stone },
    safe:    { bg: T.greenBg, color: T.green },
    low:     { bg: T.amberBg, color: T.amber },
    out:     { bg: T.redBg,   color: T.red   },
    warn:    { bg: T.amberBg, color: T.amber },
    info:    { bg: "#EDF3FD", color: "#1A56A0" },
  };
  const s = map[variant] || map.default;
  return (
    <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 600, padding: "2px 8px", borderRadius: 99, letterSpacing: "0.02em", whiteSpace: "nowrap" }}>
      {label}
    </span>
  );
};

const Divider = ({ style }) => <div style={{ height: 1, background: T.borderSub, ...style }} />;

const Card = ({ children, style, onClick }) => (
  <div onClick={onClick} style={{
    background: T.surface, borderRadius: 12, border: `1px solid ${T.border}`,
    overflow: "hidden", cursor: onClick ? "pointer" : "default", ...style,
  }}>
    {children}
  </div>
);

const SectionTitle = ({ label, sub }) => (
  <div style={{ marginBottom: 12 }}>
    <p style={{ fontSize: 11, fontWeight: 600, color: T.textSub, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 2 }}>{label}</p>
    {sub && <p style={{ fontSize: 13, color: T.textMid }}>{sub}</p>}
  </div>
);

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────
const NAV = [
  { id: "home",   label: "Home",     icon: "home"      },
  { id: "search", label: "Search",   icon: "search"    },
  { id: "new",    label: "",         icon: "plus", fab: true },
  { id: "notif",  label: "Updates",  icon: "bell"      },
  { id: "me",     label: "Me",       icon: "users"     },
];

// ─── PAGE REGISTRY ────────────────────────────────────────────────────────────
const PAGES = {
  home:           { label: "Workspace",      icon: "leaf"   },
  owner:          { label: "Owner Hub",       icon: "shield" },
  manager:        { label: "Manager Hub",     icon: "users"  },
  staff:          { label: "Barista Station", icon: "coffee" },
  sop:            { label: "SOP Gallery",     icon: "image"  },
  inventory:      { label: "Inventory",       icon: "box"    },
  shifts:         { label: "Shift Schedule",  icon: "calendar"},
  checklist:      { label: "Shift Checklist", icon: "clipboard"},
  dailylog:       { label: "Daily Log",       icon: "send"   },
  sopdetail:      { label: "Product Detail",  icon: "eye"    },
  search:         { label: "Search",          icon: "search" },
};

// ─── DATA ─────────────────────────────────────────────────────────────────────
const inventoryItems = [
  { id:1, name:"Jahe (Ginger)",       stock:2400, unit:"g",   reorder:1000, status:"safe" },
  { id:2, name:"Jahe Merah",          stock:320,  unit:"g",   reorder:500,  status:"low"  },
  { id:3, name:"Kunyit (Turmeric)",   stock:0,    unit:"g",   reorder:400,  status:"out"  },
  { id:4, name:"Lemon",               stock:28,   unit:"pcs", reorder:20,   status:"safe" },
  { id:5, name:"Susu (Milk)",         stock:3200, unit:"ml",  reorder:2000, status:"safe" },
  { id:6, name:"Cups",                stock:140,  unit:"pcs", reorder:200,  status:"low"  },
  { id:7, name:"Kayu Manis",          stock:850,  unit:"g",   reorder:300,  status:"safe" },
  { id:8, name:"Serai (Lemongrass)",  stock:0,    unit:"g",   reorder:200,  status:"out"  },
];

const shiftWeek = [
  { day:"Sen 23/6", morning:["Sari","Dewi"],    evening:["Reza","Tono"],  mApp:true,  eApp:false },
  { day:"Sel 24/6", morning:["Dewi","Budi"],    evening:["Sari","Andi"],  mApp:true,  eApp:true  },
  { day:"Rab 25/6", morning:["Reza","Ayu"],     evening:["Budi","Tono"],  mApp:false, eApp:false },
  { day:"Kam 26/6", morning:["Sari","Tono"],    evening:["Ayu","Dewi"],   mApp:true,  eApp:false },
  { day:"Jum 27/6", morning:["Andi","Reza"],    evening:["Sari","Budi"],  mApp:false, eApp:true  },
];

const openTasks = [
  { id:"o1", task:"Periksa & nyalakan semua peralatan brewing" },
  { id:"o2", task:"Cek stok bahan, catat kekurangan" },
  { id:"o3", task:"Bersihkan & sanitasi area prep" },
  { id:"o4", task:"Siapkan base jamu (jahe, kunyit, jahe merah)" },
  { id:"o5", task:"Potong garnish lemon segar" },
  { id:"o6", task:"Nyalakan POS & buka laci kasir" },
  { id:"o7", task:"Konfirmasi menu harian dengan manajer" },
];

const closeTasks = [
  { id:"c1", task:"Settlement kasir & cetak laporan akhir hari" },
  { id:"c2", task:"Deep clean semua peralatan brewing" },
  { id:"c3", task:"Simpan bahan sisa dalam wadah berlabel & tertutup" },
  { id:"c4", task:"Restock cups, tutup & packaging" },
  { id:"c5", task:"Pel lantai & lap semua permukaan counter" },
  { id:"c6", task:"Submit daily log ke manajer" },
  { id:"c7", task:"Kunci lemari alat & amankan gerai" },
];

const sopProducts = [
  {
    id: "p1",
    name: "Original Wedang Jahe",
    series: "Signature Wellness Series",
    emoji: "🫚",
    accentColor: "#C8A46A",
    badgeVariant: "warn",
    badge: "Visual Standard: Selalu sajikan dengan irisan lemon segar.",
    badgeIcon: "alert",
    steps: [
      "Gunakan gelas bening 250ml",
      "Tuang wedang jahe hingga garis 200ml",
      "Letakkan 1 irisan lemon segar di bibir gelas",
      "Sajikan segera, tanpa es",
    ],
    desc: "Minuman jahe klasik — hangat, bold, dan khas.",
  },
  {
    id: "p2",
    name: "Golden Turmeric Elixir",
    series: "Signature Wellness Series",
    emoji: "✨",
    accentColor: "#D4A01A",
    badgeVariant: "warn",
    badge: "Visual Standard: Selalu sajikan dengan irisan lemon segar.",
    badgeIcon: "alert",
    steps: [
      "Gunakan cangkir keramik putih",
      "Tabur sedikit bubuk kunyit di atas minuman",
      "Letakkan 1 irisan lemon di piring alas",
      "Sajikan di suhu 70°C",
    ],
    desc: "Infusi kunyit cerah — kuning amber, sajikan hangat.",
  },
  {
    id: "p3",
    name: "Creamy Ginger Hug",
    series: "Premium Creamy Series",
    emoji: "🥛",
    accentColor: "#C97060",
    badgeVariant: "info",
    badge: "Presentation Standard: Wajib ada lapisan susu jahe merah yang bersih & jelas di atas.",
    badgeIcon: "award",
    steps: [
      "Tuang base jahe ke gelas bening tinggi",
      "Tuang susu jahe merah perlahan lewat sendok terbalik",
      "Lapisan merah minimum 2cm terlihat jelas",
      "JANGAN diaduk sebelum disajikan",
    ],
    desc: "Latte jahe creamy — lapisan susu merah di atas base jahe.",
  },
  {
    id: "p4",
    name: "Kunyit Asam Refresher",
    series: "Cold Brew Series",
    emoji: "🧃",
    accentColor: "#8B6F1E",
    badgeVariant: null,
    badge: null,
    steps: [
      "Gelas tinggi dengan 4 buah es batu besar",
      "Kocok kuat sebelum dituang",
      "Garnish: irisan asam kering",
      "Sajikan dengan sedotan bambu",
    ],
    desc: "Minuman segar kunyit asam — dingin dan menyegarkan.",
  },
];

// ─── HOME SCREEN ──────────────────────────────────────────────────────────────

function HomeScreen({ navigate }) {
  const quickNav = [
    { id:"owner",   label:"Owner Hub",       icon:"shield", color:"#4A3728", bg:"#FDF0E6" },
    { id:"manager", label:"Manager Hub",     icon:"users",  color:"#1A4A2E", bg:"#EDF7EE" },
    { id:"staff",   label:"Barista Station", icon:"coffee", color:"#1A3A5C", bg:"#EDF3FD" },
    { id:"sop",     label:"SOP Gallery",     icon:"image",  color:"#4A1F3A", bg:"#FBEAF5" },
  ];

  const pinned = [
    { id:"inventory", label:"Inventaris",    icon:"box",       count:"2 perlu perhatian", warn:true  },
    { id:"shifts",    label:"Jadwal Shift",  icon:"calendar",  count:"Minggu ini",        warn:false },
    { id:"checklist", label:"Checklist Hari Ini", icon:"clipboard", count:"0/7 selesai", warn:false },
  ];

  return (
    <div style={{ padding: "0 0 24px" }}>
      {/* Header */}
      <div style={{ padding: "20px 20px 0" }}>
        <p style={{ fontSize: 11, fontWeight: 600, color: T.textSub, letterSpacing: "0.1em", textTransform: "uppercase" }}>Hari ini, 23 Jun</p>
        <h1 className="serif" style={{ fontSize: 26, fontWeight: 500, lineHeight: 1.2, marginTop: 4, marginBottom: 4 }}>Selamat pagi,<br />Tim Jamuin 🌿</h1>
        <p style={{ fontSize: 13, color: T.textMid }}>Outlet Senopati — Status: <span style={{ color: T.green, fontWeight: 600 }}>Buka</span></p>
      </div>

      {/* Quick Nav */}
      <div style={{ padding: "20px 20px 0" }}>
        <SectionTitle label="Workspace" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {quickNav.map(n => (
            <Card key={n.id} onClick={() => navigate(n.id)} style={{ padding: "14px 14px 12px", cursor: "pointer" }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: n.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 10 }}>
                <Icon d={ICONS[n.icon]} size={17} color={n.color} />
              </div>
              <p style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.3, color: T.text }}>{n.label}</p>
              <div style={{ marginTop: 6, display: "flex", alignItems: "center", gap: 3 }}>
                <p style={{ fontSize: 11, color: T.textSub }}>Buka</p>
                <Icon d={ICONS.chevRight} size={11} color={T.textSub} />
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Pinned Pages */}
      <div style={{ padding: "20px 20px 0" }}>
        <SectionTitle label="Halaman Cepat" />
        <Card>
          {pinned.map((p, i) => (
            <div key={p.id}>
              <div onClick={() => navigate(p.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", cursor: "pointer" }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: p.warn ? T.amberBg : T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon d={ICONS[p.icon]} size={15} color={p.warn ? T.amber : T.stone} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontWeight: 500, fontSize: 13, color: T.text }}>{p.label}</p>
                  <p style={{ fontSize: 11, color: p.warn ? T.amber : T.textSub, marginTop: 1 }}>{p.count}</p>
                </div>
                <Icon d={ICONS.chevRight} size={14} color={T.textSub} />
              </div>
              {i < pinned.length - 1 && <Divider style={{ margin: "0 14px" }} />}
            </div>
          ))}
        </Card>
      </div>

      {/* Status Widget */}
      <div style={{ padding: "20px 20px 0" }}>
        <SectionTitle label="Ringkasan Hari Ini" />
        <Card style={{ padding: "14px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {[
              { label: "Pendapatan", val: "Rp 1,85 Jt", sub: "est. hari ini", icon: "bar" },
              { label: "Pesanan",    val: "47",          sub: "total order",   icon: "coffee" },
              { label: "Stok Kritis", val: "2",         sub: "item perlu restock", icon: "alert" },
              { label: "Kampanye",   val: "218",         sub: "redeem aktif",  icon: "target" },
            ].map(s => (
              <div key={s.label} style={{ background: T.stoneBg, borderRadius: 10, padding: "12px", textAlign: "center" }}>
                <Icon d={ICONS[s.icon]} size={18} color={T.stone} />
                <p style={{ fontSize: 20, fontWeight: 600, marginTop: 6, color: T.text }}>{s.val}</p>
                <p style={{ fontSize: 10, color: T.textSub, marginTop: 2, lineHeight: 1.3 }}>{s.label}<br />{s.sub}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── OWNER HUB ────────────────────────────────────────────────────────────────

function OwnerScreen({ navigate }) {
  const [openDoc, setOpenDoc] = useState(null);
  const docs = [
    { id:"d1", name:"Perjanjian Sewa Outlet — Senopati", date:"Berakhir Jun 2029", tag:"Sewa 5 Tahun", detail:"Kontrak sewa lokasi outlet Senopati, berlaku 5 tahun dari Juli 2024 hingga Juni 2029. Pemilik: PT Graha Nusantara. Nilai: Rp 120 Jt/tahun." },
    { id:"d2", name:"Registrasi BPOM — Seri Jamu",       date:"Diperbarui Mar 2025", tag:"Regulasi",     detail:"Nomor registrasi: BPOM TR 25350100128. Mencakup 8 produk jamu dalam portofolio Jamuin." },
    { id:"d3", name:"Kemitraan Pemasok — CV Rempah Nusantara", date:"Aktif Jan 2024", tag:"Kemitraan",   detail:"Kontrak eksklusif pemasok bahan baku herbal. Minimum order 50 kg/bulan. Harga terkunci selama 12 bulan." },
    { id:"d4", name:"Merek Dagang Jamuin™",              date:"Didaftarkan Feb 2024", tag:"IP & Hukum",  detail:"No. pendaftaran: IDM001234567. Kelas 30 & 35. Status: Terdaftar aktif di DJKI." },
  ];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* KPI */}
      <div style={{ marginBottom: 20 }}>
        <SectionTitle label="Keuangan Bulan Ini" />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          {[
            { label: "Pendapatan Bruto", val: "Rp 48,2 Jt", trend: "+12,4%", icon: "dollar",  positive: true },
            { label: "Laba Bersih",      val: "Rp 14,7 Jt", trend: "+8,1%",  icon: "trending", positive: true },
          ].map(k => (
            <Card key={k.label} style={{ padding: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <Icon d={ICONS[k.icon]} size={16} color={T.amber} />
                <span style={{ fontSize: 11, fontWeight: 700, color: T.green, background: T.greenBg, padding: "2px 7px", borderRadius: 99 }}>{k.trend}</span>
              </div>
              <p style={{ fontSize: 18, fontWeight: 600, color: T.text }}>{k.val}</p>
              <p style={{ fontSize: 11, color: T.textSub, marginTop: 2 }}>{k.label}</p>
            </Card>
          ))}
        </div>
        <Card style={{ padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon d={ICONS.bar} size={16} color={T.stone} />
              <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>Biaya Operasional</p>
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, color: T.amber, background: T.amberBg, padding: "2px 7px", borderRadius: 99 }}>+3,2%</span>
          </div>
          <p style={{ fontSize: 20, fontWeight: 600, color: T.text }}>Rp 33,5 Jt</p>
          <div style={{ height: 4, background: T.borderSub, borderRadius: 99, marginTop: 10, overflow: "hidden" }}>
            <div style={{ height: "100%", width: "69%", background: T.amber, borderRadius: 99 }} />
          </div>
          <p style={{ fontSize: 11, color: T.textSub, marginTop: 4 }}>69% dari pendapatan bruto</p>
        </Card>
      </div>

      {/* Strategic Documents */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
          <SectionTitle label="Dokumen Strategis" sub="" />
          <Badge label="Rahasia" variant="warn" />
        </div>
        <Card>
          {docs.map((doc, i) => (
            <div key={doc.id}>
              <div onClick={() => setOpenDoc(openDoc === doc.id ? null : doc.id)} style={{ padding: "12px 14px", cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                  <Icon d={ICONS.file} size={15} color={T.textSub} style={{ flexShrink: 0, marginTop: 1 }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 8 }}>
                      <p style={{ fontSize: 13, fontWeight: 500, color: T.text, lineHeight: 1.4 }}>{doc.name}</p>
                      <Icon d={ICONS[openDoc === doc.id ? "chevDown" : "chevRight"]} size={13} color={T.textSub} style={{ flexShrink: 0, marginTop: 2 }} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                      <p style={{ fontSize: 11, color: T.textSub }}>{doc.date}</p>
                      <Badge label={doc.tag} />
                    </div>
                  </div>
                </div>
                {openDoc === doc.id && (
                  <div style={{ marginTop: 10, marginLeft: 25, padding: "10px 12px", background: T.stoneBg, borderRadius: 8 }}>
                    <p style={{ fontSize: 12, color: T.textMid, lineHeight: 1.6 }}>{doc.detail}</p>
                  </div>
                )}
              </div>
              {i < docs.length - 1 && <Divider style={{ margin: "0 14px" }} />}
            </div>
          ))}
        </Card>
      </div>

      {/* Campaign ROI */}
      <div>
        <SectionTitle label="Kampanye Aktif" />
        <Card style={{ padding: 14 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <Badge label="Live" variant="safe" />
              <p style={{ fontSize: 15, fontWeight: 600, color: T.text, marginTop: 8, lineHeight: 1.4 }}>🏃 Diskon 10% untuk Goal<br />Olahraga 500 Kalori</p>
            </div>
          </div>
          <p style={{ fontSize: 12, color: T.textMid, marginBottom: 14, lineHeight: 1.6 }}>
            Pelanggan yang mencatat pembakaran 500 kkal mendapatkan diskon 10% untuk semua menu.
          </p>
          <Divider style={{ marginBottom: 14 }} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, textAlign: "center" }}>
            {[
              { val: "218", label: "Redeem" },
              { val: "Rp 42K", label: "Avg. Order" },
              { val: "3,4×", label: "Campaign ROI" },
            ].map(m => (
              <div key={m.label}>
                <p style={{ fontSize: 18, fontWeight: 600, color: T.amber }}>{m.val}</p>
                <p style={{ fontSize: 10, color: T.textSub, marginTop: 2 }}>{m.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ─── MANAGER HUB ─────────────────────────────────────────────────────────────

function ManagerScreen({ navigate }) {
  const items = [
    { id:"a", label:"Inventaris Bahan",  icon:"box",      desc:"2 item kritis",         target:"inventory", warn:true },
    { id:"b", label:"Jadwal Shift",      icon:"calendar", desc:"5 hari ke depan",        target:"shifts",    warn:false },
    { id:"c", label:"Log Harian Masuk",  icon:"send",     desc:"3 laporan baru",         target:null,        warn:false },
    { id:"d", label:"Persetujuan Shift", icon:"check",    desc:"4 shift perlu disetujui",target:"shifts",    warn:true  },
  ];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <div style={{ marginBottom: 16 }}>
        <p style={{ fontSize: 13, color: T.textMid, lineHeight: 1.6 }}>
          Kelola operasional harian — pantau stok, atur jadwal, dan terima laporan dari barista.
        </p>
      </div>
      {/* Quick Actions */}
      <SectionTitle label="Akses Cepat" />
      <Card style={{ marginBottom: 20 }}>
        {items.map((it, i) => (
          <div key={it.id}>
            <div onClick={() => it.target && navigate(it.target)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", cursor: it.target ? "pointer" : "default" }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: it.warn ? T.amberBg : T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon d={ICONS[it.icon]} size={15} color={it.warn ? T.amber : T.stone} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{it.label}</p>
                <p style={{ fontSize: 11, color: it.warn ? T.amber : T.textSub, marginTop: 1 }}>{it.desc}</p>
              </div>
              {it.target && <Icon d={ICONS.chevRight} size={14} color={T.textSub} />}
            </div>
            {i < items.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>

      {/* Incoming Logs */}
      <SectionTitle label="Log Masuk dari Barista" />
      <Card>
        {[
          { who: "Sari", time: "08:45", msg: "Pendapatan hari ini Rp 1.850.000. Blender #2 mati mendadak.", type: "tool" },
          { who: "Dewi", time: "08:32", msg: "Pelanggan request menu susu jahe merah versi non-dairy.", type: "msg" },
          { who: "Reza", time: "Kem 18:55", msg: "Settlement Rp 2.210.000. Semua aman, tutup normal.", type: "send" },
        ].map((l, i) => (
          <div key={i}>
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 99, background: T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <p style={{ fontSize: 10, fontWeight: 700, color: T.stone }}>{l.who[0]}</p>
                  </div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>{l.who}</p>
                </div>
                <p style={{ fontSize: 11, color: T.textSub }}>{l.time}</p>
              </div>
              <p style={{ fontSize: 12, color: T.textMid, lineHeight: 1.5, paddingLeft: 30 }}>{l.msg}</p>
            </div>
            {i < 2 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── INVENTORY ────────────────────────────────────────────────────────────────

function InventoryScreen() {
  const [filter, setFilter] = useState("all");
  const filters = [
    { id:"all",  label:"Semua"  },
    { id:"safe", label:"Aman"   },
    { id:"low",  label:"Menipis"},
    { id:"out",  label:"Habis"  },
  ];
  const filtered = filter === "all" ? inventoryItems : inventoryItems.filter(i => i.status === filter);
  const statusLabel = { safe: "Aman", low: "Menipis", out: "Habis" };
  const statusVariant = { safe: "safe", low: "low", out: "out" };

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Alert bar */}
      {inventoryItems.some(i => i.status !== "safe") && (
        <div style={{ background: T.amberBg, border: `1px solid ${T.amberBdr}`, borderRadius: 10, padding: "10px 12px", marginBottom: 16, display: "flex", gap: 8, alignItems: "flex-start" }}>
          <Icon d={ICONS.alert} size={15} color={T.amber} style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 12, color: T.amber, lineHeight: 1.5 }}>
            <strong>2 item perlu perhatian</strong> — Kunyit habis, Cups menipis. Segera lakukan restock.
          </p>
        </div>
      )}

      {/* Filter Tabs */}
      <div style={{ display: "flex", gap: 6, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
        {filters.map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: "6px 14px", borderRadius: 99, fontSize: 12, fontWeight: 600, whiteSpace: "nowrap",
            background: filter === f.id ? T.text : T.surface,
            color: filter === f.id ? T.surface : T.textMid,
            border: `1px solid ${filter === f.id ? T.text : T.border}`,
          }}>
            {f.label}
          </button>
        ))}
      </div>

      <Card>
        {filtered.map((item, i) => (
          <div key={item.id}>
            <div style={{ padding: "12px 14px" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, flex: 1, minWidth: 0 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon d={ICONS.leaf} size={14} color={T.stone} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 500, color: T.text, marginBottom: 2 }}>{item.name}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                      <p style={{ fontSize: 11, color: item.status === "out" ? T.red : item.status === "low" ? T.amber : T.textSub }}>
                        {item.stock.toLocaleString("id-ID")} {item.unit}
                      </p>
                      <p style={{ fontSize: 10, color: T.textSub }}>· reorder: {item.reorder} {item.unit}</p>
                    </div>
                  </div>
                </div>
                <Badge label={statusLabel[item.status]} variant={statusVariant[item.status]} />
              </div>
              {/* Stock bar */}
              {item.status !== "out" && (
                <div style={{ marginTop: 8, height: 3, background: T.borderSub, borderRadius: 99, overflow: "hidden" }}>
                  <div style={{
                    height: "100%",
                    width: `${Math.min((item.stock / (item.reorder * 4)) * 100, 100)}%`,
                    background: item.status === "low" ? T.amber : T.green,
                    borderRadius: 99,
                  }} />
                </div>
              )}
            </div>
            {i < filtered.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── SHIFTS ───────────────────────────────────────────────────────────────────

function ShiftsScreen() {
  const [approvals, setApprovals] = useState(
    shiftWeek.reduce((a, d) => ({ ...a, [`${d.day}-m`]: d.mApp, [`${d.day}-e`]: d.eApp }), {})
  );
  const toggle = k => setApprovals(p => ({ ...p, [k]: !p[k] }));

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <p style={{ fontSize: 13, color: T.textMid, marginBottom: 16, lineHeight: 1.6 }}>Ketuk tombol untuk approve / batalkan persetujuan shift.</p>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {shiftWeek.map(day => (
          <Card key={day.day} style={{ padding: 14 }}>
            <p style={{ fontSize: 11, fontWeight: 700, color: T.textSub, letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: 10 }}>{day.day}</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {/* Morning */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: T.amberBg, borderRadius: 8, padding: "10px 12px" }}>
                <Icon d={ICONS.sun} size={14} color={T.amber} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: T.amber }}>Pagi</p>
                  <p style={{ fontSize: 12, color: T.textMid }}>{day.morning.join(", ")}</p>
                </div>
                <button onClick={() => toggle(`${day.day}-m`)} style={{
                  fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
                  background: approvals[`${day.day}-m`] ? T.greenBg : T.surface,
                  color: approvals[`${day.day}-m`] ? T.green : T.textMid,
                  border: `1px solid ${approvals[`${day.day}-m`] ? T.green : T.border}`,
                }}>
                  {approvals[`${day.day}-m`] ? "✓ Disetujui" : "Setujui"}
                </button>
              </div>
              {/* Evening */}
              <div style={{ display: "flex", alignItems: "center", gap: 10, background: T.stoneBg, borderRadius: 8, padding: "10px 12px" }}>
                <Icon d={ICONS.moon} size={14} color={T.stone} />
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 11, fontWeight: 600, color: T.stone }}>Sore</p>
                  <p style={{ fontSize: 12, color: T.textMid }}>{day.evening.join(", ")}</p>
                </div>
                <button onClick={() => toggle(`${day.day}-e`)} style={{
                  fontSize: 11, fontWeight: 700, padding: "4px 10px", borderRadius: 99,
                  background: approvals[`${day.day}-e`] ? T.greenBg : T.surface,
                  color: approvals[`${day.day}-e`] ? T.green : T.textMid,
                  border: `1px solid ${approvals[`${day.day}-e`] ? T.green : T.border}`,
                }}>
                  {approvals[`${day.day}-e`] ? "✓ Disetujui" : "Setujui"}
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ─── STAFF STATION ────────────────────────────────────────────────────────────

function StaffScreen({ navigate }) {
  const shortcuts = [
    { id:"checklist", label:"Checklist Shift",  icon:"clipboard", desc:"Tugas harian shift ini", warn:false },
    { id:"dailylog",  label:"Submit Log Harian", icon:"send",      desc:"Kirim laporan ke manager", warn:false },
    { id:"sop",       label:"SOP Gallery",       icon:"image",     desc:"Panduan penyajian produk", warn:false },
  ];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <div style={{ background: T.greenBg, borderRadius: 10, padding: "12px 14px", marginBottom: 20, display: "flex", gap: 10, alignItems: "center" }}>
        <Icon d={ICONS.coffee} size={16} color={T.green} />
        <div>
          <p style={{ fontSize: 13, fontWeight: 600, color: T.green }}>Shift Pagi — Aktif</p>
          <p style={{ fontSize: 11, color: "#3D7A4D" }}>Sari & Dewi · 07:00 – 14:00</p>
        </div>
      </div>

      <SectionTitle label="Menu Barista" />
      <Card style={{ marginBottom: 20 }}>
        {shortcuts.map((s, i) => (
          <div key={s.id}>
            <div onClick={() => navigate(s.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", cursor: "pointer" }}>
              <div style={{ width: 34, height: 34, borderRadius: 8, background: T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon d={ICONS[s.icon]} size={15} color={T.stone} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{s.label}</p>
                <p style={{ fontSize: 11, color: T.textSub, marginTop: 1 }}>{s.desc}</p>
              </div>
              <Icon d={ICONS.chevRight} size={14} color={T.textSub} />
            </div>
            {i < shortcuts.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>

      {/* Today's tips */}
      <SectionTitle label="Reminder Hari Ini" />
      <Card style={{ padding: 14 }}>
        {[
          "Kunyit habis — jangan terima pesanan Golden Turmeric Elixir",
          "Cups menipis — restock dari gudang lantai 2",
          "Campaign olahraga aktif — tanya pelanggan soal goal kalori",
        ].map((tip, i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: i < 2 ? 10 : 0 }}>
            <div style={{ width: 4, height: 4, borderRadius: 99, background: T.amber, marginTop: 7, flexShrink: 0 }} />
            <p style={{ fontSize: 12, color: T.textMid, lineHeight: 1.6 }}>{tip}</p>
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── CHECKLIST ────────────────────────────────────────────────────────────────

function ChecklistScreen() {
  const [tab, setTab] = useState("open");
  const [checked, setChecked] = useState({});
  const toggle = id => setChecked(p => ({ ...p, [id]: !p[id] }));
  const list = tab === "open" ? openTasks : closeTasks;
  const done = list.filter(t => checked[t.id]).length;
  const pct = Math.round((done / list.length) * 100);

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Tab toggle */}
      <div style={{ display: "flex", gap: 6, marginBottom: 16 }}>
        {[{ id:"open", label:"Opening", icon:"sun" }, { id:"close", label:"Closing", icon:"moon" }].map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
            padding: "9px", borderRadius: 10, fontSize: 13, fontWeight: 600,
            background: tab === t.id ? T.text : T.surface,
            color: tab === t.id ? T.surface : T.textMid,
            border: `1px solid ${tab === t.id ? T.text : T.border}`,
          }}>
            <Icon d={ICONS[t.icon]} size={14} color={tab === t.id ? T.surface : T.textMid} />
            {t.label}
          </button>
        ))}
      </div>

      {/* Progress */}
      <Card style={{ padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{done} dari {list.length} selesai</p>
          <p style={{ fontSize: 13, fontWeight: 700, color: pct === 100 ? T.green : T.amber }}>{pct}%</p>
        </div>
        <div style={{ height: 6, background: T.borderSub, borderRadius: 99, overflow: "hidden" }}>
          <div style={{ height: "100%", width: `${pct}%`, background: pct === 100 ? T.green : T.amber, borderRadius: 99, transition: "width 0.4s ease" }} />
        </div>
      </Card>

      {pct === 100 && (
        <div style={{ background: T.greenBg, border: `1px solid #9FD9AC`, borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", gap: 8 }}>
          <Icon d={ICONS.check} size={15} color={T.green} />
          <p style={{ fontSize: 12, fontWeight: 600, color: T.green }}>Semua tugas {tab === "open" ? "opening" : "closing"} selesai! Kerja bagus!</p>
        </div>
      )}

      <Card>
        {list.map((task, i) => (
          <div key={task.id}>
            <div onClick={() => toggle(task.id)} style={{ display: "flex", alignItems: "flex-start", gap: 12, padding: "13px 14px", cursor: "pointer" }}>
              <div style={{ marginTop: 1, flexShrink: 0 }}>
                {checked[task.id] ? (
                  <div style={{ width: 20, height: 20, borderRadius: 99, background: T.green, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon d={ICONS.check} size={11} color="white" stroke={2.5} />
                  </div>
                ) : (
                  <div style={{ width: 20, height: 20, borderRadius: 99, border: `1.5px solid ${T.border}` }} />
                )}
              </div>
              <p style={{ fontSize: 13, color: checked[task.id] ? T.textSub : T.text, textDecoration: checked[task.id] ? "line-through" : "none", lineHeight: 1.5, flex: 1 }}>
                {task.task}
              </p>
            </div>
            {i < list.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── DAILY LOG ────────────────────────────────────────────────────────────────

function DailyLogScreen() {
  const [form, setForm] = useState({ sales: "", broken: "", feedback: "" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  if (submitted) return (
    <div style={{ padding: "40px 24px", textAlign: "center" }}>
      <div style={{ width: 56, height: 56, borderRadius: 99, background: T.greenBg, border: `1.5px solid #9FD9AC`, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
        <Icon d={ICONS.check} size={24} color={T.green} stroke={2} />
      </div>
      <h2 className="serif" style={{ fontSize: 20, fontWeight: 500, marginBottom: 8 }}>Log Terkirim!</h2>
      <p style={{ fontSize: 13, color: T.textMid, lineHeight: 1.6, marginBottom: 24 }}>Laporan harian kamu sudah diterima manajer.</p>
      <button onClick={() => { setSubmitted(false); setForm({ sales: "", broken: "", feedback: "" }); }} style={{
        padding: "10px 24px", borderRadius: 10, border: `1px solid ${T.border}`, fontSize: 13, color: T.textMid, background: T.surface,
      }}>
        Submit Lagi
      </button>
    </div>
  );

  const inputStyle = {
    width: "100%", padding: "11px 13px", borderRadius: 10, border: `1px solid ${T.border}`,
    fontSize: 13, color: T.text, background: T.surface, outline: "none",
    marginTop: 6,
  };

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <p style={{ fontSize: 13, color: T.textMid, marginBottom: 20, lineHeight: 1.6 }}>
        Isi log di bawah setelah shift selesai. Minimal isi total penjualan.
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: T.textMid }}>
            <Icon d={ICONS.dollar} size={13} color={T.textMid} /> Total Penjualan Hari Ini (Rp) *
          </label>
          <input value={form.sales} onChange={e => set("sales", e.target.value)} placeholder="cth: 1.850.000" style={inputStyle} />
        </div>
        <div>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: T.textMid }}>
            <Icon d={ICONS.tool} size={13} color={T.textMid} /> Peralatan Rusak / Bermasalah
          </label>
          <input value={form.broken} onChange={e => set("broken", e.target.value)} placeholder="cth: Blender #2 mati mendadak" style={inputStyle} />
        </div>
        <div>
          <label style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: T.textMid }}>
            <Icon d={ICONS.msg} size={13} color={T.textMid} /> Feedback Pelanggan
          </label>
          <textarea value={form.feedback} onChange={e => set("feedback", e.target.value)} rows={4} placeholder="Komentar atau keluhan pelanggan hari ini..." style={{ ...inputStyle, resize: "none", lineHeight: 1.6 }} />
        </div>
        <button disabled={!form.sales} onClick={() => setSubmitted(true)} style={{
          width: "100%", padding: "13px", borderRadius: 12,
          background: form.sales ? T.text : T.border,
          color: form.sales ? T.surface : T.textSub,
          fontSize: 14, fontWeight: 600, border: "none",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <Icon d={ICONS.send} size={15} color={form.sales ? T.surface : T.textSub} />
          Kirim Daily Log
        </button>
      </div>
    </div>
  );
}

// ─── SOP GALLERY ─────────────────────────────────────────────────────────────

function SOPScreen({ navigate }) {
  const seriesGroups = [...new Set(sopProducts.map(p => p.series))];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <div style={{ background: T.stoneBg, borderRadius: 10, padding: "12px 14px", marginBottom: 20, display: "flex", gap: 8, alignItems: "flex-start" }}>
        <Icon d={ICONS.info} size={15} color={T.stone} style={{ flexShrink: 0, marginTop: 1 }} />
        <p style={{ fontSize: 12, color: T.textMid, lineHeight: 1.6 }}>Setiap produk harus sesuai standar visual sebelum disajikan. Konsistensi = brand Jamuin.</p>
      </div>
      {seriesGroups.map(series => (
        <div key={series} style={{ marginBottom: 20 }}>
          <SectionTitle label={series} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {sopProducts.filter(p => p.series === series).map(product => (
              <Card key={product.id} onClick={() => navigate("sopdetail", { product })} style={{ cursor: "pointer" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px" }}>
                  <div style={{ width: 52, height: 52, borderRadius: 12, background: `${product.accentColor}18`, border: `1px solid ${product.accentColor}30`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0 }}>
                    {product.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: T.text, marginBottom: 3 }}>{product.name}</p>
                    <p style={{ fontSize: 11, color: T.textSub, marginBottom: 6, lineHeight: 1.4 }}>{product.desc}</p>
                    {product.badge && (
                      <Badge label={product.badgeVariant === "warn" ? "⚠ Wajib Lemon" : "✦ Layer Standar"} variant={product.badgeVariant === "warn" ? "warn" : "info"} />
                    )}
                  </div>
                  <Icon d={ICONS.chevRight} size={14} color={T.textSub} style={{ flexShrink: 0 }} />
                </div>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── SOP DETAIL ───────────────────────────────────────────────────────────────

function SOPDetailScreen({ params }) {
  const { product } = params;
  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Hero */}
      <Card style={{ marginBottom: 20, overflow: "hidden" }}>
        <div style={{ height: 140, background: `${product.accentColor}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ fontSize: 56 }}>{product.emoji}</span>
        </div>
        <div style={{ padding: "16px 16px 14px" }}>
          <p style={{ fontSize: 10, fontWeight: 700, color: product.accentColor, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 4 }}>{product.series}</p>
          <h2 className="serif" style={{ fontSize: 22, fontWeight: 500, lineHeight: 1.3, marginBottom: 8 }}>{product.name}</h2>
          <p style={{ fontSize: 13, color: T.textMid, lineHeight: 1.6 }}>{product.desc}</p>
        </div>
      </Card>

      {/* Validation Badge */}
      {product.badge && (
        <div style={{
          background: product.badgeVariant === "warn" ? T.amberBg : "#EDF3FD",
          border: `1px solid ${product.badgeVariant === "warn" ? T.amberBdr : "#B5D4F4"}`,
          borderRadius: 12, padding: "14px", marginBottom: 20,
          display: "flex", gap: 10, alignItems: "flex-start",
        }}>
          <Icon d={ICONS[product.badgeIcon]} size={16} color={product.badgeVariant === "warn" ? T.amber : "#1A56A0"} style={{ flexShrink: 0, marginTop: 1 }} />
          <p style={{ fontSize: 13, fontWeight: 600, color: product.badgeVariant === "warn" ? "#7A5000" : "#1A3A6C", lineHeight: 1.6 }}>
            {product.badge}
          </p>
        </div>
      )}

      {/* Plating Steps */}
      <SectionTitle label="Aturan Penyajian" />
      <Card>
        {product.steps.map((step, i) => (
          <div key={i}>
            <div style={{ display: "flex", gap: 12, padding: "12px 14px", alignItems: "flex-start" }}>
              <div style={{ width: 22, height: 22, borderRadius: 99, background: `${product.accentColor}18`, border: `1px solid ${product.accentColor}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: product.accentColor }}>{i + 1}</p>
              </div>
              <p style={{ fontSize: 13, color: T.text, lineHeight: 1.6, flex: 1 }}>{step}</p>
            </div>
            {i < product.steps.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── SEARCH SCREEN ────────────────────────────────────────────────────────────

function SearchScreen({ navigate }) {
  const [q, setQ] = useState("");
  const all = [
    { id:"owner",     label:"Owner Hub",      sub:"Keuangan & dokumen strategis",  icon:"shield"    },
    { id:"manager",   label:"Manager Hub",    sub:"Operasional & log barista",     icon:"users"     },
    { id:"inventory", label:"Inventaris",     sub:"Stok bahan baku",               icon:"box"       },
    { id:"shifts",    label:"Jadwal Shift",   sub:"Pagi & sore minggu ini",        icon:"calendar"  },
    { id:"staff",     label:"Barista Station",sub:"Menu kerja barista",            icon:"coffee"    },
    { id:"checklist", label:"Shift Checklist",sub:"Tugas opening & closing",       icon:"clipboard" },
    { id:"dailylog",  label:"Daily Log",      sub:"Submit laporan harian",         icon:"send"      },
    { id:"sop",       label:"SOP Gallery",    sub:"Standar penyajian produk",      icon:"image"     },
    ...sopProducts.map(p => ({ id:"sopdetail", params:{ product:p }, label:p.name, sub:p.series, icon:"coffee" })),
  ];
  const results = q.length < 2 ? [] : all.filter(r => r.label.toLowerCase().includes(q.toLowerCase()) || r.sub.toLowerCase().includes(q.toLowerCase()));

  return (
    <div style={{ padding: "0 16px 24px" }}>
      <div style={{ position: "relative", marginBottom: 20 }}>
        <div style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)" }}>
          <Icon d={ICONS.search} size={16} color={T.textSub} />
        </div>
        <input
          autoFocus
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="Cari halaman, produk, bahan..."
          style={{
            width: "100%", padding: "11px 14px 11px 38px",
            borderRadius: 12, border: `1px solid ${T.border}`,
            fontSize: 14, color: T.text, background: T.surface, outline: "none",
          }}
        />
      </div>
      {q.length < 2 ? (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <Icon d={ICONS.search} size={32} color={T.border} />
          <p style={{ fontSize: 13, color: T.textSub, marginTop: 10 }}>Ketik minimal 2 karakter untuk mencari</p>
        </div>
      ) : results.length === 0 ? (
        <div style={{ textAlign: "center", padding: "32px 0" }}>
          <p style={{ fontSize: 13, color: T.textSub }}>Tidak ada hasil untuk "{q}"</p>
        </div>
      ) : (
        <Card>
          {results.map((r, i) => (
            <div key={i}>
              <div onClick={() => navigate(r.id, r.params)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px", cursor: "pointer" }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon d={ICONS[r.icon]} size={14} color={T.stone} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{r.label}</p>
                  <p style={{ fontSize: 11, color: T.textSub }}>{r.sub}</p>
                </div>
                <Icon d={ICONS.chevRight} size={14} color={T.textSub} />
              </div>
              {i < results.length - 1 && <Divider style={{ margin: "0 14px" }} />}
            </div>
          ))}
        </Card>
      )}
    </div>
  );
}

// ─── UPDATES SCREEN ───────────────────────────────────────────────────────────

function UpdatesScreen() {
  const notifs = [
    { icon:"alert",   color:T.amber, bg:T.amberBg, title:"Stok Kunyit Habis",          sub:"Segera restock sebelum shift pagi besok.",       time:"10m" },
    { icon:"send",    color:T.stone, bg:T.stoneBg,  title:"Log Masuk dari Sari",        sub:"Pendapatan Rp 1.850.000. Blender #2 bermasalah.", time:"1j"  },
    { icon:"check",   color:T.green, bg:T.greenBg,  title:"Shift Selasa Pagi Disetujui",sub:"Dewi & Budi — 07:00–14:00.",                     time:"2j"  },
    { icon:"star",    color:T.amber, bg:T.amberBg,  title:"218 Redeem Kampanye",        sub:"Diskon 500 Kalori — target bulan ini 300.",       time:"1h"  },
    { icon:"lock",    color:T.stone, bg:T.stoneBg,  title:"Dokumen BPOM Diperbarui",    sub:"Registrasi diperpanjang hingga Mar 2026.",        time:"2h"  },
  ];
  return (
    <div style={{ padding: "0 16px 24px" }}>
      <SectionTitle label="Notifikasi Terbaru" />
      <Card>
        {notifs.map((n, i) => (
          <div key={i}>
            <div style={{ display: "flex", gap: 12, padding: "13px 14px", alignItems: "flex-start" }}>
              <div style={{ width: 34, height: 34, borderRadius: 99, background: n.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon d={ICONS[n.icon]} size={15} color={n.color} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                  <p style={{ fontSize: 13, fontWeight: 600, color: T.text }}>{n.title}</p>
                  <p style={{ fontSize: 11, color: T.textSub, flexShrink: 0, marginLeft: 8 }}>{n.time}</p>
                </div>
                <p style={{ fontSize: 12, color: T.textMid, lineHeight: 1.5 }}>{n.sub}</p>
              </div>
            </div>
            {i < notifs.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── PROFILE SCREEN ───────────────────────────────────────────────────────────

function ProfileScreen({ navigate }) {
  const teamMembers = [
    { name:"Sari Dewanti", role:"Barista Senior", shift:"Pagi", avatar:"SD" },
    { name:"Dewi Rahayu",  role:"Barista",        shift:"Pagi", avatar:"DR" },
    { name:"Reza Pratama", role:"Barista",        shift:"Sore", avatar:"RP" },
    { name:"Budi Santoso", role:"Barista Junior", shift:"Sore", avatar:"BS" },
  ];

  return (
    <div style={{ padding: "0 16px 24px" }}>
      {/* Profile card */}
      <Card style={{ padding: 16, marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 99, background: T.text, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <p style={{ fontSize: 18, fontWeight: 700, color: T.surface }}>JM</p>
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 600, color: T.text }}>Manajer Jamuin</p>
            <p style={{ fontSize: 12, color: T.textSub }}>Outlet Senopati · Jakarta</p>
            <div style={{ marginTop: 6 }}><Badge label="Manager" variant="safe" /></div>
          </div>
        </div>
      </Card>

      {/* Team */}
      <SectionTitle label="Tim Aktif" sub="Shift minggu ini" />
      <Card style={{ marginBottom: 20 }}>
        {teamMembers.map((m, i) => (
          <div key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 14px" }}>
              <div style={{ width: 36, height: 36, borderRadius: 99, background: T.stoneBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <p style={{ fontSize: 11, fontWeight: 700, color: T.stone }}>{m.avatar}</p>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 13, fontWeight: 500, color: T.text }}>{m.name}</p>
                <p style={{ fontSize: 11, color: T.textSub }}>{m.role}</p>
              </div>
              <Badge label={m.shift} />
            </div>
            {i < teamMembers.length - 1 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>

      {/* Settings links */}
      <SectionTitle label="Pengaturan" />
      <Card>
        {[
          { icon:"bell",   label:"Notifikasi"         },
          { icon:"lock",   label:"Keamanan & Akses"   },
          { icon:"info",   label:"Tentang Jamuin App" },
        ].map((s, i) => (
          <div key={i}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "13px 14px", cursor: "pointer" }}>
              <Icon d={ICONS[s.icon]} size={16} color={T.stone} />
              <p style={{ flex: 1, fontSize: 13, color: T.text }}>{s.label}</p>
              <Icon d={ICONS.chevRight} size={13} color={T.textSub} />
            </div>
            {i < 2 && <Divider style={{ margin: "0 14px" }} />}
          </div>
        ))}
      </Card>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────

export default function App() {
  const [activeNav, setActiveNav] = useState("home");
  const [stack, setStack] = useState([{ page: "home", params: null }]);
  const current = stack[stack.length - 1];
  const canBack = stack.length > 1;

  const navigate = (page, params = null) => {
    setStack(s => [...s, { page, params }]);
    if (["home","search","notif","me"].includes(page)) setActiveNav(page);
  };

  const goBack = () => {
    if (stack.length > 1) setStack(s => s.slice(0, -1));
  };

  const handleNav = (id) => {
    if (id === "new") return;
    const pageMap = { home: "home", search: "search", notif: "notif", me: "me" };
    const target = pageMap[id] || id;
    setStack([{ page: target, params: null }]);
    setActiveNav(id);
  };

  const pageInfo = PAGES[current.page] || { label: "Jamuin", icon: "leaf" };

  const renderPage = () => {
    switch (current.page) {
      case "home":      return <HomeScreen navigate={navigate} />;
      case "owner":     return <OwnerScreen navigate={navigate} />;
      case "manager":   return <ManagerScreen navigate={navigate} />;
      case "staff":     return <StaffScreen navigate={navigate} />;
      case "inventory": return <InventoryScreen />;
      case "shifts":    return <ShiftsScreen />;
      case "checklist": return <ChecklistScreen />;
      case "dailylog":  return <DailyLogScreen />;
      case "sop":       return <SOPScreen navigate={navigate} />;
      case "sopdetail": return <SOPDetailScreen params={current.params} />;
      case "search":    return <SearchScreen navigate={navigate} />;
      case "notif":     return <UpdatesScreen />;
      case "me":        return <ProfileScreen navigate={navigate} />;
      default:          return <HomeScreen navigate={navigate} />;
    }
  };

  return (
    <>
      <style>{styles}</style>
      <div style={{ maxWidth: 430, margin: "0 auto", minHeight: "100vh", background: T.bg, display: "flex", flexDirection: "column", position: "relative" }}>

        {/* Status bar */}
        <div style={{ background: T.surface, padding: "10px 20px 4px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>09:41</p>
          <p style={{ fontSize: 12, fontWeight: 600, color: T.text }}>◆◆◆ WiFi</p>
        </div>

        {/* Top bar */}
        <div style={{ background: T.surface, borderBottom: `1px solid ${T.border}`, padding: "0 16px 12px", display: "flex", alignItems: "center", gap: 10 }}>
          {canBack ? (
            <button onClick={goBack} style={{ display: "flex", alignItems: "center", gap: 4, color: T.amber, padding: "4px 0" }}>
              <Icon d={ICONS.back} size={18} color={T.amber} />
            </button>
          ) : (
            <div style={{ width: 18 + 4 }} />
          )}
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
            {current.page === "home" ? (
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 28, height: 28, borderRadius: 7, background: T.text, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon d={ICONS.leaf} size={14} color="#FDF3E3" />
                </div>
                <p className="serif" style={{ fontSize: 18, fontWeight: 500, color: T.text }}>Jamuin</p>
              </div>
            ) : (
              <>
                <Icon d={ICONS[pageInfo.icon] || ICONS.leaf} size={15} color={T.textSub} />
                <p style={{ fontSize: 15, fontWeight: 600, color: T.text }}>{pageInfo.label}</p>
              </>
            )}
          </div>
          {current.page === "home" && (
            <button onClick={() => navigate("search")} style={{ padding: 4 }}>
              <Icon d={ICONS.search} size={18} color={T.textMid} />
            </button>
          )}
        </div>

        {/* Page content */}
        <div style={{ flex: 1, overflowY: "auto", paddingTop: 16 }}>
          {renderPage()}
        </div>

        {/* Bottom Nav */}
        <div style={{ background: T.surface, borderTop: `1px solid ${T.border}`, display: "flex", alignItems: "center", justifyContent: "space-around", padding: "8px 8px 16px", position: "sticky", bottom: 0 }}>
          {NAV.map(n => {
            const isActive = activeNav === n.id;
            if (n.fab) return (
              <button key={n.id} onClick={() => navigate("dailylog")} style={{
                width: 48, height: 48, borderRadius: 99,
                background: T.text, display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 2px 12px rgba(0,0,0,0.15)",
              }}>
                <Icon d={ICONS.plus} size={22} color={T.surface} stroke={2} />
              </button>
            );
            return (
              <button key={n.id} onClick={() => handleNav(n.id)} style={{
                display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                padding: "4px 12px", borderRadius: 10, minWidth: 52,
                color: isActive ? T.text : T.textSub,
              }}>
                <Icon d={ICONS[n.icon]} size={22} color={isActive ? T.text : T.textSub} stroke={isActive ? 2.2 : 1.6} />
                <p style={{ fontSize: 10, fontWeight: isActive ? 700 : 400, letterSpacing: "0.01em" }}>{n.label}</p>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}