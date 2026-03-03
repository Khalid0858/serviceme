import { useState, useEffect, useRef } from "react";

/* ═══════════════════════════════════════════════════════════════
   SERVICEME PREMIUM — Full Platform
   Pages: Home · Services · Booking · Login · Register
          Customer Dashboard · Admin Panel · Provider Panel
   Features: Animations · Parallax · Live Chat · Analytics
             Notifications · Dark overlays · Glassmorphism
═══════════════════════════════════════════════════════════════ */

const SERVICES = [
  { id:1, icon:"⚡", name:"Electrical",    desc:"Wiring, circuit breakers, safety inspections & smart installations", price:500,  color:"#FFD60A", cat:"technical",    time:"1–3 hrs" },
  { id:2, icon:"🔧", name:"Plumbing",      desc:"Pipe repairs, drain cleaning, water heaters & fixture replacements", price:400,  color:"#00B4D8", cat:"maintenance",  time:"1–2 hrs" },
  { id:3, icon:"🌿", name:"Gardening",     desc:"Lawn care, landscaping, tree trimming & seasonal planting",          price:350,  color:"#06D6A0", cat:"outdoor",      time:"2–4 hrs" },
  { id:4, icon:"🔨", name:"Civil Work",    desc:"Painting, tiling, masonry, false ceiling & waterproofing",           price:600,  color:"#FF6B6B", cat:"construction", time:"varies"  },
  { id:5, icon:"❄️", name:"AC Service",    desc:"Installation, gas refill, deep cleaning & emergency repair",         price:700,  color:"#48CAE4", cat:"technical",    time:"1–2 hrs" },
  { id:6, icon:"🖥️", name:"Electronics",  desc:"Smart TV, home theater, CCTV setup & appliance diagnostics",        price:450,  color:"#9B5DE5", cat:"technical",    time:"1–3 hrs" },
  { id:7, icon:"⚙️", name:"Mechanical",   desc:"Generator servicing, water pump, industrial equipment repair",       price:550,  color:"#F77F00", cat:"technical",    time:"2–4 hrs" },
  { id:8, icon:"🧹", name:"Deep Cleaning", desc:"Full home sanitization, sofa cleaning & post-construction cleanup",  price:800,  color:"#E63946", cat:"home",         time:"3–6 hrs" },
  { id:9, icon:"🏊", name:"Pool Service",  desc:"Pool cleaning, chemical balancing, pump & filter maintenance",       price:1200, color:"#0077B6", cat:"outdoor",      time:"2–3 hrs" },
  { id:10,icon:"🔒", name:"Security",      desc:"CCTV, alarm systems, smart locks & door phone installation",         price:900,  color:"#6A4C93", cat:"technical",    time:"2–4 hrs" },
  { id:11,icon:"🎨", name:"Interior",      desc:"Wallpaper, decorative painting, furniture assembly & décor",         price:1500, color:"#FF9F1C", cat:"home",         time:"varies"  },
  { id:12,icon:"🚿", name:"Bathroom Fix",  desc:"Shower, toilet, tiles, exhaust fan & complete bathroom renovation",  price:500,  color:"#2EC4B6", cat:"maintenance",  time:"1–3 hrs" },
];

const PROVIDERS = [
  { id:1, name:"Karim Ahmed",   service:"Electrical", rating:4.9, jobs:312, badge:"Elite",   img:"KA", color:"#FFD60A", area:"Dhaka", price:600, verified:true,  online:true  },
  { id:2, name:"Rahim Mia",     service:"Plumbing",   rating:4.7, jobs:245, badge:"Pro",     img:"RM", color:"#00B4D8", area:"Mirpur",price:500, verified:true,  online:true  },
  { id:3, name:"Sumon Das",     service:"AC Service", rating:4.8, jobs:198, badge:"Pro",     img:"SD", color:"#48CAE4", area:"Gulshan",price:800,verified:true,  online:false },
  { id:4, name:"Ratan Islam",   service:"Civil Work", rating:4.6, jobs:167, badge:"Verified",img:"RI", color:"#FF6B6B", area:"Dhanmondi",price:700,verified:true,online:true },
  { id:5, name:"Nasir Uddin",   service:"Gardening",  rating:4.5, jobs:134, badge:"Verified",img:"NU", color:"#06D6A0", area:"Uttara", price:400, verified:true,  online:false },
  { id:6, name:"Faruk Hossain", service:"Electronics",rating:4.8, jobs:221, badge:"Elite",   img:"FH", color:"#9B5DE5", area:"Dhaka", price:550, verified:true,  online:true  },
];

const REVIEWS = [
  { name:"Nadia Rahman",  text:"ServiceMe is absolutely outstanding! The electrician arrived in 25 minutes, fixed everything perfectly. The real-time tracking gave me peace of mind. 10/10!",         rating:5, service:"Electrical", date:"2 days ago",  avatar:"NR" },
  { name:"Farhan Hossain",text:"Booked a plumber at midnight — someone arrived within the hour. Professional, clean, and very affordable. This platform has changed how I manage my home.",            rating:5, service:"Plumbing",   date:"1 week ago",  avatar:"FH" },
  { name:"Tasnim Akter",  text:"The AC deep cleaning transformed my unit. The technician explained every step and the before/after was dramatic. Highly recommend the Elite badge providers!",        rating:5, service:"AC Service", date:"3 days ago",  avatar:"TA" },
  { name:"Jabir Khan",    text:"Used the civil work service for my kitchen renovation. The team was punctual, skilled, and left the site spotless. Will absolutely use ServiceMe again.",             rating:4, service:"Civil Work", date:"5 days ago",  avatar:"JK" },
  { name:"Ruma Begum",    text:"As a single woman, safety was my concern. The verified badge system gave me confidence. The gardener was respectful, professional, and did an amazing job!",          rating:5, service:"Gardening",  date:"1 week ago",  avatar:"RB" },
];

const STATS = [
  { num:"12,500+", label:"Happy Customers",    icon:"😊" },
  { num:"450+",    label:"Verified Providers", icon:"✅" },
  { num:"24/7",    label:"Support Available",  icon:"📞" },
  { num:"4.9★",   label:"Average Rating",     icon:"⭐" },
  { num:"98%",     label:"On-Time Arrival",    icon:"⏱️" },
  { num:"50+",     label:"Service Types",      icon:"🛠️" },
];

/* ═══════ MEGA STYLES ═══════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800;900&family=Clash+Display:wght@400;500;600;700&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800;900&display=swap');

:root {
  --bg: #060912;
  --bg2: #0C1221;
  --bg3: #111827;
  --card: rgba(255,255,255,0.04);
  --card-border: rgba(255,255,255,0.08);
  --accent: #00E5C3;
  --accent2: #3B82F6;
  --accent3: #8B5CF6;
  --gold: #F59E0B;
  --danger: #EF4444;
  --success: #10B981;
  --text: #F1F5F9;
  --text2: #94A3B8;
  --text3: #475569;
  --font-display: 'Outfit', sans-serif;
  --font-body: 'Plus Jakarta Sans', sans-serif;
  --radius: 16px;
  --shadow: 0 25px 80px rgba(0,0,0,0.5);
}

* { box-sizing:border-box; margin:0; padding:0; }
html { scroll-behavior:smooth; }
body { font-family:var(--font-body); background:var(--bg); color:var(--text); overflow-x:hidden; }

/* ── SCROLLBAR ── */
::-webkit-scrollbar { width:6px; }
::-webkit-scrollbar-track { background:var(--bg); }
::-webkit-scrollbar-thumb { background:linear-gradient(var(--accent),var(--accent2)); border-radius:3px; }

/* ── KEYFRAMES ── */
@keyframes fadeUp    { from{opacity:0;transform:translateY(40px)} to{opacity:1;transform:translateY(0)} }
@keyframes fadeIn    { from{opacity:0} to{opacity:1} }
@keyframes slideLeft { from{opacity:0;transform:translateX(-60px)} to{opacity:1;transform:translateX(0)} }
@keyframes slideRight{ from{opacity:0;transform:translateX(60px)}  to{opacity:1;transform:translateX(0)} }
@keyframes scaleIn   { from{opacity:0;transform:scale(0.85)} to{opacity:1;transform:scale(1)} }
@keyframes float     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-16px)} }
@keyframes pulse     { 0%,100%{opacity:1} 50%{opacity:0.5} }
@keyframes spin      { from{transform:rotate(0deg)} to{transform:rotate(360deg)} }
@keyframes shimmer   { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
@keyframes gradMove  { 0%,100%{background-position:0% 50%} 50%{background-position:100% 50%} }
@keyframes ripple    { 0%{transform:scale(0);opacity:0.6} 100%{transform:scale(4);opacity:0} }
@keyframes glow      { 0%,100%{box-shadow:0 0 20px rgba(0,229,195,0.3)} 50%{box-shadow:0 0 60px rgba(0,229,195,0.6)} }
@keyframes ticker    { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
@keyframes blink     { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes countUp   { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes borderRot { 0%{--angle:0deg} 100%{--angle:360deg} }

.animate-fadeUp    { animation:fadeUp    0.7s ease both; }
.animate-fadeIn    { animation:fadeIn    0.5s ease both; }
.animate-scaleIn   { animation:scaleIn   0.6s cubic-bezier(0.175,0.885,0.32,1.275) both; }
.animate-slideLeft { animation:slideLeft 0.7s ease both; }
.animate-slideRight{ animation:slideRight 0.7s ease both; }

.delay-1 { animation-delay:0.1s; }
.delay-2 { animation-delay:0.2s; }
.delay-3 { animation-delay:0.3s; }
.delay-4 { animation-delay:0.4s; }
.delay-5 { animation-delay:0.5s; }
.delay-6 { animation-delay:0.6s; }

/* ── NAVBAR ── */
.nav {
  position:fixed; top:0; left:0; right:0; z-index:1000; height:70px;
  display:flex; align-items:center; justify-content:space-between; padding:0 32px;
  background:rgba(6,9,18,0.85); backdrop-filter:blur(20px);
  border-bottom:1px solid rgba(255,255,255,0.06);
  transition:all 0.3s;
}
.nav.scrolled { background:rgba(6,9,18,0.97); box-shadow:0 8px 40px rgba(0,0,0,0.4); }
.nav-logo {
  font-family:var(--font-display); font-weight:900; font-size:24px; cursor:pointer;
  background:linear-gradient(135deg,#fff 0%,var(--accent) 100%);
  -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text;
  display:flex; align-items:center; gap:10px;
}
.nav-logo-icon {
  width:38px;height:38px;border-radius:10px;
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  display:flex;align-items:center;justify-content:center;
  font-size:18px;
}
.nav-links { display:flex; align-items:center; gap:4px; }
.nav-link {
  background:none;border:none;color:var(--text2);font-family:var(--font-body);
  font-size:14px;font-weight:500;padding:8px 16px;border-radius:10px;
  cursor:pointer;transition:all 0.2s;position:relative;
}
.nav-link:hover { color:var(--text);background:rgba(255,255,255,0.06); }
.nav-link.active { color:var(--accent);background:rgba(0,229,195,0.08); }
.nav-link.active::after {
  content:'';position:absolute;bottom:4px;left:50%;transform:translateX(-50%);
  width:4px;height:4px;border-radius:50%;background:var(--accent);
}
.nav-actions { display:flex; align-items:center; gap:10px; }
.btn-ghost {
  background:none;border:1.5px solid var(--card-border);color:var(--text2);
  font-family:var(--font-body);font-size:13px;font-weight:600;
  padding:8px 18px;border-radius:10px;cursor:pointer;transition:all 0.2s;
}
.btn-ghost:hover { border-color:var(--accent);color:var(--accent);background:rgba(0,229,195,0.06); }
.btn-primary {
  background:linear-gradient(135deg,var(--accent),#00BFA5);
  color:#060912;font-family:var(--font-body);font-size:13px;font-weight:700;
  border:none;padding:9px 22px;border-radius:10px;cursor:pointer;
  transition:all 0.25s;position:relative;overflow:hidden;
}
.btn-primary:hover { transform:translateY(-2px);box-shadow:0 8px 30px rgba(0,229,195,0.35); }
.btn-primary::after {
  content:'';position:absolute;inset:0;background:linear-gradient(135deg,rgba(255,255,255,0.2),transparent);
  opacity:0;transition:opacity 0.2s;
}
.btn-primary:hover::after { opacity:1; }
.user-pill {
  display:flex;align-items:center;gap:8px;
  background:var(--card);border:1px solid var(--card-border);
  padding:7px 14px;border-radius:30px;cursor:pointer;transition:all 0.2s;
}
.user-pill:hover { border-color:var(--accent);background:rgba(0,229,195,0.06); }
.user-avatar {
  width:28px;height:28px;border-radius:50%;
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:800;color:#060912;
}
.user-name { font-size:13px;font-weight:600;color:var(--text); }
.notif-btn {
  position:relative;background:var(--card);border:1px solid var(--card-border);
  width:38px;height:38px;border-radius:10px;cursor:pointer;
  display:flex;align-items:center;justify-content:center;font-size:16px;
  transition:all 0.2s;
}
.notif-btn:hover { border-color:var(--accent); }
.notif-dot {
  position:absolute;top:6px;right:6px;width:8px;height:8px;
  background:var(--danger);border-radius:50%;border:2px solid var(--bg);
  animation:pulse 2s infinite;
}
.role-badge {
  font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;
  text-transform:uppercase;letter-spacing:1px;
}
.role-admin    { background:rgba(239,68,68,0.15);color:var(--danger); }
.role-provider { background:rgba(245,158,11,0.15);color:var(--gold); }
.role-customer { background:rgba(0,229,195,0.15);color:var(--accent); }

/* ── TICKER ── */
.ticker-wrap {
  background:linear-gradient(90deg,var(--accent),var(--accent2));
  height:36px;overflow:hidden;display:flex;align-items:center;
  position:relative;z-index:998;
}
.ticker-inner { display:flex;gap:0;animation:ticker 25s linear infinite;white-space:nowrap; }
.ticker-item {
  font-family:var(--font-body);font-size:12px;font-weight:700;
  color:#060912;padding:0 40px;display:flex;align-items:center;gap:8px;
}
.ticker-sep { color:rgba(6,9,18,0.4); }

/* ── HERO ── */
.hero {
  min-height:100vh;display:flex;flex-direction:column;justify-content:center;align-items:center;
  text-align:center;padding:120px 24px 80px;position:relative;overflow:hidden;
}
.hero-bg {
  position:absolute;inset:0;z-index:0;
  background:radial-gradient(ellipse 80% 50% at 50% -10%,rgba(0,229,195,0.12) 0%,transparent 70%),
             radial-gradient(ellipse 60% 40% at 80% 80%,rgba(59,130,246,0.08) 0%,transparent 70%),
             radial-gradient(ellipse 40% 40% at 20% 60%,rgba(139,92,246,0.06) 0%,transparent 70%);
}
.hero-grid {
  position:absolute;inset:0;z-index:0;
  background-image:linear-gradient(rgba(255,255,255,0.02) 1px,transparent 1px),
                   linear-gradient(90deg,rgba(255,255,255,0.02) 1px,transparent 1px);
  background-size:60px 60px;
  mask-image:radial-gradient(ellipse 80% 80% at 50% 50%,black 0%,transparent 100%);
}
.hero-orb {
  position:absolute;border-radius:50%;filter:blur(80px);pointer-events:none;
}
.hero-orb-1 { width:500px;height:500px;background:rgba(0,229,195,0.06);top:-100px;left:-100px;animation:float 8s ease-in-out infinite; }
.hero-orb-2 { width:400px;height:400px;background:rgba(59,130,246,0.06);bottom:-50px;right:-50px;animation:float 10s ease-in-out infinite reverse; }
.hero-orb-3 { width:300px;height:300px;background:rgba(139,92,246,0.05);top:40%;left:60%;animation:float 12s ease-in-out infinite 2s; }

.hero-content { position:relative;z-index:1;max-width:900px; }
.hero-eyebrow {
  display:inline-flex;align-items:center;gap:8px;margin-bottom:28px;
  background:rgba(0,229,195,0.08);border:1px solid rgba(0,229,195,0.2);
  padding:8px 20px;border-radius:100px;
  font-size:12px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--accent);
  animation:fadeIn 0.5s ease both;
}
.hero-eyebrow-dot { width:6px;height:6px;border-radius:50%;background:var(--accent);animation:pulse 2s infinite; }
.hero-h1 {
  font-family:var(--font-display);font-size:clamp(42px,7vw,88px);font-weight:900;
  line-height:1.0;letter-spacing:-2px;margin-bottom:24px;
  animation:fadeUp 0.7s ease both 0.1s;
}
.hero-h1 .line1 { display:block;color:var(--text); }
.hero-h1 .line2 {
  display:block;
  background:linear-gradient(135deg,var(--accent) 0%,var(--accent2) 50%,var(--accent3) 100%);
  background-size:200%;animation:gradMove 4s ease infinite, fadeUp 0.7s ease both 0.2s;
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hero-sub {
  color:var(--text2);font-size:18px;line-height:1.8;max-width:580px;margin:0 auto 40px;
  animation:fadeUp 0.7s ease both 0.3s;
}
.hero-actions { display:flex;gap:16px;justify-content:center;flex-wrap:wrap;animation:fadeUp 0.7s ease both 0.4s; }
.btn-hero {
  display:flex;align-items:center;gap:10px;
  background:linear-gradient(135deg,var(--accent),#00BFA5);
  color:#060912;font-family:var(--font-body);font-size:16px;font-weight:700;
  border:none;padding:18px 36px;border-radius:14px;cursor:pointer;
  transition:all 0.3s;position:relative;overflow:hidden;
}
.btn-hero:hover { transform:translateY(-3px);box-shadow:0 16px 50px rgba(0,229,195,0.4); }
.btn-hero-outline {
  display:flex;align-items:center;gap:10px;
  background:transparent;color:var(--text);
  font-family:var(--font-body);font-size:16px;font-weight:600;
  border:1.5px solid rgba(255,255,255,0.15);
  padding:18px 36px;border-radius:14px;cursor:pointer;transition:all 0.3s;
}
.btn-hero-outline:hover { border-color:rgba(255,255,255,0.4);background:rgba(255,255,255,0.04); }

.hero-trust {
  display:flex;align-items:center;gap:16px;margin-top:40px;justify-content:center;
  font-size:13px;color:var(--text3);animation:fadeUp 0.7s ease both 0.5s;
}
.hero-trust-avatars { display:flex; }
.hero-trust-av {
  width:32px;height:32px;border-radius:50%;margin-left:-8px;
  border:2px solid var(--bg);display:flex;align-items:center;justify-content:center;
  font-size:11px;font-weight:700;color:#060912;
}
.hero-trust-text span { color:var(--accent);font-weight:700; }

/* ── STATS BAR ── */
.stats-bar {
  background:var(--bg2);border-top:1px solid var(--card-border);border-bottom:1px solid var(--card-border);
  padding:32px 24px;
}
.stats-inner { max-width:1200px;margin:0 auto;display:flex;justify-content:center;flex-wrap:wrap;gap:0; }
.stat-item {
  flex:1;min-width:140px;max-width:200px;text-align:center;padding:20px;
  border-right:1px solid var(--card-border);transition:all 0.3s;cursor:default;
}
.stat-item:last-child { border-right:none; }
.stat-item:hover { background:rgba(255,255,255,0.02);border-radius:12px; }
.stat-icon { font-size:24px;margin-bottom:8px; }
.stat-num { font-family:var(--font-display);font-size:32px;font-weight:800;color:var(--text);line-height:1; }
.stat-label { font-size:12px;color:var(--text3);margin-top:6px;font-weight:500;text-transform:uppercase;letter-spacing:0.5px; }

/* ── SECTIONS ── */
.section { padding:100px 24px;max-width:1200px;margin:0 auto; }
.section-full { padding:100px 24px; }
.section-tag {
  display:inline-flex;align-items:center;gap:6px;margin-bottom:16px;
  background:rgba(0,229,195,0.08);border:1px solid rgba(0,229,195,0.2);
  padding:6px 16px;border-radius:100px;
  font-size:11px;font-weight:700;letter-spacing:2px;text-transform:uppercase;color:var(--accent);
}
.section-h2 {
  font-family:var(--font-display);font-size:clamp(28px,4vw,52px);font-weight:800;
  line-height:1.1;letter-spacing:-1px;margin-bottom:12px;color:var(--text);
}
.section-h2 em { font-style:normal;background:linear-gradient(135deg,var(--accent),var(--accent2));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text; }
.section-sub { color:var(--text2);font-size:16px;line-height:1.7;max-width:520px; }
.section-header { margin-bottom:60px; }
.section-header-center { margin-bottom:60px;text-align:center; }
.section-header-center .section-sub { margin:0 auto; }

/* ── SERVICES GRID ── */
.services-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:20px; }
.svc-card {
  background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);
  padding:28px;cursor:pointer;transition:all 0.3s;position:relative;overflow:hidden;
  group:hover;
}
.svc-card::before {
  content:'';position:absolute;inset:0;border-radius:var(--radius);
  background:linear-gradient(135deg,rgba(255,255,255,0.03),transparent);
  opacity:0;transition:opacity 0.3s;
}
.svc-card:hover { transform:translateY(-6px);border-color:rgba(255,255,255,0.15);box-shadow:0 30px 80px rgba(0,0,0,0.4); }
.svc-card:hover::before { opacity:1; }
.svc-card-glow {
  position:absolute;top:0;left:0;right:0;height:2px;border-radius:var(--radius) var(--radius) 0 0;
  opacity:0;transition:opacity 0.3s;
}
.svc-card:hover .svc-card-glow { opacity:1; }
.svc-icon-wrap {
  width:60px;height:60px;border-radius:16px;display:flex;align-items:center;justify-content:center;
  font-size:26px;margin-bottom:18px;transition:transform 0.3s;position:relative;
}
.svc-card:hover .svc-icon-wrap { transform:scale(1.1) rotate(-4deg); }
.svc-name { font-family:var(--font-display);font-size:18px;font-weight:700;margin-bottom:8px;color:var(--text); }
.svc-desc { font-size:13px;color:var(--text2);line-height:1.65;margin-bottom:18px; }
.svc-footer { display:flex;align-items:center;justify-content:space-between; }
.svc-price { font-size:14px;font-weight:700;color:var(--accent); }
.svc-time { font-size:12px;color:var(--text3); }
.svc-arrow {
  width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  background:rgba(255,255,255,0.06);font-size:14px;transition:all 0.3s;color:var(--text2);
}
.svc-card:hover .svc-arrow { background:var(--accent);color:#060912;transform:translateX(3px); }

/* ── SEARCH BAR ── */
.search-bar {
  display:flex;align-items:center;gap:0;background:var(--card);border:1px solid var(--card-border);
  border-radius:14px;overflow:hidden;margin-bottom:40px;transition:border-color 0.2s;
}
.search-bar:focus-within { border-color:var(--accent); }
.search-input {
  flex:1;background:none;border:none;color:var(--text);font-family:var(--font-body);
  font-size:15px;padding:16px 20px;outline:none;
}
.search-input::placeholder { color:var(--text3); }
.search-btn {
  background:var(--accent);color:#060912;font-weight:700;font-size:14px;
  border:none;padding:16px 28px;cursor:pointer;font-family:var(--font-body);
  transition:all 0.2s;
}
.search-btn:hover { background:#00BFA5; }
.filter-chips { display:flex;gap:10px;flex-wrap:wrap;margin-bottom:40px; }
.chip {
  background:var(--card);border:1px solid var(--card-border);color:var(--text2);
  font-size:13px;font-weight:600;padding:8px 18px;border-radius:100px;cursor:pointer;
  transition:all 0.2s;font-family:var(--font-body);
}
.chip:hover,.chip.on { background:rgba(0,229,195,0.12);border-color:var(--accent);color:var(--accent); }

/* ── HOW IT WORKS ── */
.hiw-bg { background:linear-gradient(180deg,var(--bg) 0%,var(--bg2) 50%,var(--bg) 100%); }
.hiw-steps { display:flex;gap:0;position:relative;margin-top:60px;flex-wrap:wrap;justify-content:center; }
.hiw-step {
  flex:1;min-width:180px;max-width:220px;text-align:center;position:relative;padding:0 24px;
  animation:fadeUp 0.7s ease both;
}
.hiw-step::after {
  content:'';position:absolute;top:36px;right:-20px;width:40px;height:2px;
  background:linear-gradient(90deg,var(--accent),transparent);
}
.hiw-step:last-child::after { display:none; }
.hiw-num {
  width:72px;height:72px;border-radius:50%;margin:0 auto 20px;
  background:linear-gradient(135deg,var(--bg3),var(--bg2));
  border:1px solid var(--card-border);
  display:flex;align-items:center;justify-content:center;position:relative;
}
.hiw-num-inner {
  font-family:var(--font-display);font-size:22px;font-weight:900;
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
}
.hiw-icon { font-size:28px;margin-bottom:14px; }
.hiw-title { font-family:var(--font-display);font-size:17px;font-weight:700;margin-bottom:8px;color:var(--text); }
.hiw-desc { font-size:13px;color:var(--text2);line-height:1.7; }

/* ── PROVIDERS ── */
.providers-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px; }
.prov-card {
  background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);
  padding:28px;transition:all 0.3s;position:relative;overflow:hidden;
}
.prov-card:hover { transform:translateY(-5px);box-shadow:0 30px 80px rgba(0,0,0,0.4);border-color:rgba(255,255,255,0.12); }
.prov-header { display:flex;align-items:flex-start;gap:16px;margin-bottom:20px; }
.prov-avatar {
  width:64px;height:64px;border-radius:50%;flex-shrink:0;
  display:flex;align-items:center;justify-content:center;
  font-family:var(--font-display);font-size:22px;font-weight:900;color:#060912;
  position:relative;
}
.prov-online {
  position:absolute;bottom:2px;right:2px;width:14px;height:14px;
  background:var(--success);border-radius:50%;border:2px solid var(--bg2);
  animation:pulse 2s infinite;
}
.prov-info { flex:1; }
.prov-name { font-family:var(--font-display);font-size:18px;font-weight:700;color:var(--text);margin-bottom:4px; }
.prov-service { font-size:13px;color:var(--text2);margin-bottom:8px; }
.prov-badges { display:flex;gap:6px;flex-wrap:wrap; }
.badge {
  font-size:10px;font-weight:700;padding:3px 10px;border-radius:100px;
  text-transform:uppercase;letter-spacing:0.5px;
}
.badge-elite    { background:rgba(245,158,11,0.15);color:var(--gold);border:1px solid rgba(245,158,11,0.3); }
.badge-pro      { background:rgba(59,130,246,0.15);color:var(--accent2);border:1px solid rgba(59,130,246,0.3); }
.badge-verified { background:rgba(16,185,129,0.15);color:var(--success);border:1px solid rgba(16,185,129,0.3); }
.prov-stats { display:flex;gap:16px;margin-bottom:20px; }
.prov-stat { flex:1;text-align:center;background:rgba(255,255,255,0.03);border-radius:10px;padding:10px; }
.prov-stat-val { font-family:var(--font-display);font-size:18px;font-weight:800;color:var(--text); }
.prov-stat-lbl { font-size:11px;color:var(--text3);margin-top:2px; }
.prov-footer { display:flex;align-items:center;justify-content:space-between; }
.prov-price { font-size:13px;color:var(--text2); }
.prov-price strong { color:var(--accent);font-size:16px; }
.btn-book {
  background:linear-gradient(135deg,var(--accent),#00BFA5);color:#060912;
  font-family:var(--font-body);font-size:13px;font-weight:700;
  border:none;padding:10px 22px;border-radius:10px;cursor:pointer;transition:all 0.2s;
}
.btn-book:hover { transform:translateY(-2px);box-shadow:0 8px 25px rgba(0,229,195,0.3); }
.prov-area { font-size:12px;color:var(--text3);display:flex;align-items:center;gap:4px; }

/* ── REVIEWS ── */
.reviews-bg { background:var(--bg2); }
.reviews-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px; }
.review-card {
  background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);
  padding:28px;transition:all 0.3s;position:relative;
}
.review-card:hover { transform:translateY(-4px);border-color:rgba(255,255,255,0.1); }
.review-card::before {
  content:'"';position:absolute;top:16px;right:24px;
  font-family:Georgia,serif;font-size:80px;color:rgba(0,229,195,0.06);line-height:1;
}
.review-stars { color:var(--gold);font-size:14px;letter-spacing:2px;margin-bottom:14px; }
.review-text { font-size:14px;color:var(--text2);line-height:1.75;margin-bottom:22px; }
.review-author { display:flex;align-items:center;gap:14px; }
.review-av {
  width:44px;height:44px;border-radius:50%;flex-shrink:0;
  background:linear-gradient(135deg,var(--accent2),var(--accent3));
  display:flex;align-items:center;justify-content:center;
  font-weight:800;font-size:14px;color:#fff;
}
.review-name { font-weight:700;font-size:14px;color:var(--text); }
.review-meta { font-size:12px;color:var(--text3);margin-top:2px; }

/* ── BOOKING ── */
.booking-wrap { max-width:740px;margin:0 auto;padding:100px 24px; }
.booking-card {
  background:var(--bg2);border:1px solid var(--card-border);border-radius:24px;
  padding:52px;position:relative;overflow:hidden;
}
.booking-card::before {
  content:'';position:absolute;top:0;left:0;right:0;height:4px;
  background:linear-gradient(90deg,var(--accent),var(--accent2),var(--accent3));
}
.booking-steps { display:flex;gap:0;margin-bottom:40px; }
.bstep {
  flex:1;display:flex;align-items:center;gap:10px;
  padding:12px 16px;border-radius:10px;transition:all 0.3s;
}
.bstep.active { background:rgba(0,229,195,0.08); }
.bstep-num {
  width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font-size:12px;font-weight:800;flex-shrink:0;transition:all 0.3s;
  background:var(--card);border:1px solid var(--card-border);color:var(--text3);
}
.bstep.active .bstep-num,.bstep.done .bstep-num { background:var(--accent);color:#060912;border-color:var(--accent); }
.bstep-label { font-size:13px;font-weight:600;color:var(--text3);transition:color 0.3s; }
.bstep.active .bstep-label { color:var(--accent); }
.bstep-line { flex:1;height:1px;background:var(--card-border);margin:0 8px; }

.form-grid { display:grid;grid-template-columns:1fr 1fr;gap:20px; }
.form-full { grid-column:1/-1; }
.form-group { display:flex;flex-direction:column;gap:8px; }
.form-label { font-size:13px;font-weight:600;color:var(--text);letter-spacing:0.3px; }
.form-input,.form-select,.form-textarea {
  background:rgba(255,255,255,0.04);border:1.5px solid var(--card-border);
  color:var(--text);font-family:var(--font-body);font-size:14px;
  padding:13px 16px;border-radius:12px;outline:none;transition:all 0.2s;
  width:100%;
}
.form-input:focus,.form-select:focus,.form-textarea:focus {
  border-color:var(--accent);background:rgba(0,229,195,0.04);
  box-shadow:0 0 0 4px rgba(0,229,195,0.08);
}
.form-input::placeholder,.form-textarea::placeholder { color:var(--text3); }
.form-select option { background:var(--bg2);color:var(--text); }
.form-textarea { resize:vertical;min-height:100px; }
.form-title { font-family:var(--font-display);font-size:28px;font-weight:800;margin-bottom:6px;color:var(--text); }
.form-sub { color:var(--text2);font-size:14px;margin-bottom:36px; }
.submit-btn {
  width:100%;background:linear-gradient(135deg,var(--accent),#00BFA5);
  color:#060912;font-family:var(--font-body);font-size:16px;font-weight:800;
  border:none;border-radius:14px;padding:18px;cursor:pointer;
  transition:all 0.3s;margin-top:12px;position:relative;overflow:hidden;
}
.submit-btn:hover { transform:translateY(-2px);box-shadow:0 12px 40px rgba(0,229,195,0.4); }
.submit-btn::before {
  content:'';position:absolute;top:50%;left:50%;
  width:0;height:0;background:rgba(255,255,255,0.2);border-radius:50%;
  transform:translate(-50%,-50%);transition:width 0.5s,height 0.5s;
}
.submit-btn:active::before { width:400px;height:400px; }
.success-wrap { text-align:center;padding:60px 20px; }
.success-icon { font-size:80px;margin-bottom:20px;animation:scaleIn 0.5s cubic-bezier(0.175,0.885,0.32,1.275) both; }
.success-h2 { font-family:var(--font-display);font-size:32px;font-weight:800;margin-bottom:10px;color:var(--text); }
.success-p { color:var(--text2);font-size:15px;line-height:1.7;margin-bottom:32px; }
.tracking-card {
  background:rgba(0,229,195,0.06);border:1px solid rgba(0,229,195,0.2);
  border-radius:14px;padding:20px;margin-bottom:24px;
}
.tracking-id { font-family:var(--font-display);font-size:24px;font-weight:800;color:var(--accent);letter-spacing:2px; }
.tracking-label { font-size:12px;color:var(--text3);margin-top:4px; }

/* ── AUTH ── */
.auth-wrap {
  min-height:calc(100vh - 70px);display:flex;align-items:center;
  justify-content:center;padding:100px 24px;position:relative;overflow:hidden;
}
.auth-bg {
  position:absolute;inset:0;z-index:0;
  background:radial-gradient(ellipse 60% 60% at 30% 40%,rgba(0,229,195,0.06) 0%,transparent 70%),
             radial-gradient(ellipse 50% 50% at 70% 70%,rgba(59,130,246,0.05) 0%,transparent 70%);
}
.auth-card {
  background:var(--bg2);border:1px solid var(--card-border);border-radius:24px;
  padding:52px;width:100%;max-width:460px;position:relative;z-index:1;
  box-shadow:var(--shadow);
}
.auth-card::before {
  content:'';position:absolute;top:0;left:0;right:0;height:3px;
  border-radius:24px 24px 0 0;
  background:linear-gradient(90deg,var(--accent),var(--accent2));
}
.auth-logo { text-align:center;margin-bottom:32px; }
.auth-title { font-family:var(--font-display);font-size:30px;font-weight:800;color:var(--text);margin-bottom:8px; }
.auth-sub { color:var(--text2);font-size:14px;margin-bottom:36px;line-height:1.6; }
.auth-tabs { display:flex;background:var(--card);border-radius:12px;padding:4px;margin-bottom:32px;gap:4px; }
.auth-tab {
  flex:1;text-align:center;padding:10px;border-radius:10px;font-size:13px;font-weight:600;
  cursor:pointer;transition:all 0.2s;color:var(--text2);border:none;background:none;
  font-family:var(--font-body);
}
.auth-tab.on { background:var(--accent);color:#060912; }
.auth-switch { text-align:center;margin-top:24px;font-size:14px;color:var(--text3); }
.auth-switch button { background:none;border:none;color:var(--accent);font-weight:600;cursor:pointer;font-family:var(--font-body); }
.divider { display:flex;align-items:center;gap:14px;margin:24px 0; }
.divider::before,.divider::after { content:'';flex:1;height:1px;background:var(--card-border); }
.divider span { font-size:12px;color:var(--text3); }
.social-btn {
  width:100%;background:var(--card);border:1px solid var(--card-border);color:var(--text);
  font-family:var(--font-body);font-size:14px;font-weight:600;padding:13px;
  border-radius:12px;cursor:pointer;transition:all 0.2s;margin-bottom:10px;
  display:flex;align-items:center;justify-content:center;gap:10px;
}
.social-btn:hover { border-color:rgba(255,255,255,0.2);background:rgba(255,255,255,0.04); }
.input-icon-wrap { position:relative; }
.input-icon { position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;color:var(--text3); }
.input-icon-wrap .form-input { padding-left:42px; }

/* ── DASHBOARD SHARED ── */
.dash-layout { display:flex;min-height:calc(100vh - 70px); }
.dash-sidebar {
  width:260px;background:var(--bg2);border-right:1px solid var(--card-border);
  padding:28px 16px;flex-shrink:0;position:sticky;top:70px;height:calc(100vh - 70px);overflow-y:auto;
}
.dash-main { flex:1;padding:36px;overflow-x:hidden;min-width:0; }
.sidebar-section { margin-bottom:28px; }
.sidebar-label { font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:1.5px;padding:0 12px;margin-bottom:8px; }
.sidebar-btn {
  width:100%;display:flex;align-items:center;gap:12px;
  background:none;border:none;color:var(--text2);font-family:var(--font-body);
  font-size:14px;font-weight:500;padding:11px 12px;border-radius:10px;
  cursor:pointer;transition:all 0.2s;text-align:left;
}
.sidebar-btn:hover { background:rgba(255,255,255,0.04);color:var(--text); }
.sidebar-btn.active { background:rgba(0,229,195,0.08);color:var(--accent); }
.sidebar-btn.active .sidebar-icon { color:var(--accent); }
.sidebar-icon { font-size:18px;width:22px;text-align:center;flex-shrink:0; }
.sidebar-notif {
  margin-left:auto;background:var(--danger);color:#fff;
  font-size:10px;font-weight:700;padding:2px 7px;border-radius:100px;
}

/* ── DASHBOARD CARDS ── */
.dash-header { margin-bottom:36px; }
.dash-greeting { font-family:var(--font-display);font-size:28px;font-weight:800;color:var(--text);margin-bottom:6px; }
.dash-sub { color:var(--text2);font-size:15px; }
.kpi-grid { display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:20px;margin-bottom:36px; }
.kpi-card {
  background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);
  padding:24px;position:relative;overflow:hidden;transition:all 0.3s;
}
.kpi-card:hover { border-color:rgba(255,255,255,0.1);transform:translateY(-3px); }
.kpi-card-bg {
  position:absolute;top:-20px;right:-20px;font-size:80px;opacity:0.06;pointer-events:none;
}
.kpi-icon { font-size:24px;margin-bottom:12px; }
.kpi-val { font-family:var(--font-display);font-size:30px;font-weight:800;color:var(--text);line-height:1; }
.kpi-label { font-size:12px;color:var(--text3);margin-top:6px;text-transform:uppercase;letter-spacing:0.5px; }
.kpi-trend { font-size:12px;margin-top:8px;font-weight:600; }
.kpi-trend.up { color:var(--success); }
.kpi-trend.down { color:var(--danger); }

/* ── TABLE ── */
.data-table-wrap { background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);overflow:hidden;margin-bottom:28px; }
.table-header { padding:20px 24px;border-bottom:1px solid var(--card-border);display:flex;align-items:center;justify-content:space-between; }
.table-title { font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--text); }
.table-actions { display:flex;gap:8px; }
.tbl { width:100%;border-collapse:collapse; }
.tbl th { padding:12px 20px;font-size:11px;font-weight:700;color:var(--text3);text-transform:uppercase;letter-spacing:0.5px;background:rgba(255,255,255,0.02);text-align:left; }
.tbl td { padding:16px 20px;font-size:14px;color:var(--text2);border-top:1px solid rgba(255,255,255,0.04); }
.tbl tr:hover td { background:rgba(255,255,255,0.02); }
.status-badge { display:inline-flex;align-items:center;gap:4px;font-size:11px;font-weight:700;padding:4px 12px;border-radius:100px;text-transform:capitalize; }
.status-pending   { background:rgba(245,158,11,0.12);color:var(--gold); }
.status-confirmed { background:rgba(59,130,246,0.12);color:var(--accent2); }
.status-done      { background:rgba(16,185,129,0.12);color:var(--success); }
.status-cancelled { background:rgba(239,68,68,0.12);color:var(--danger); }
.status-active    { background:rgba(0,229,195,0.12);color:var(--accent); }

/* ── ADMIN ANALYTICS ── */
.chart-bar-wrap { display:flex;align-items:flex-end;gap:8px;height:120px;margin-top:20px; }
.chart-bar-col { flex:1;display:flex;flex-direction:column;align-items:center;gap:4px; }
.chart-bar {
  width:100%;border-radius:6px 6px 0 0;transition:all 0.5s cubic-bezier(0.175,0.885,0.32,1.275);
  cursor:pointer;position:relative;min-height:4px;
}
.chart-bar:hover { opacity:0.85;transform:scaleY(1.03);transform-origin:bottom; }
.chart-bar-label { font-size:10px;color:var(--text3);text-align:center; }
.chart-bar-val { font-size:10px;color:var(--text2);font-weight:600; }

/* ── PROVIDER PANEL ── */
.job-card {
  background:var(--card);border:1px solid var(--card-border);border-radius:var(--radius);
  padding:24px;margin-bottom:16px;display:flex;align-items:center;gap:20px;
  transition:all 0.3s;
}
.job-card:hover { border-color:rgba(255,255,255,0.1);transform:translateX(4px); }
.job-icon { font-size:32px;flex-shrink:0;width:56px;height:56px;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.04);border-radius:14px; }
.job-info { flex:1;min-width:0; }
.job-title { font-family:var(--font-display);font-size:17px;font-weight:700;color:var(--text);margin-bottom:4px; }
.job-meta { font-size:13px;color:var(--text2);margin-bottom:8px; }
.job-tags { display:flex;gap:8px;flex-wrap:wrap; }
.job-tag { font-size:11px;font-weight:600;padding:3px 10px;border-radius:100px;background:rgba(255,255,255,0.06);color:var(--text2); }
.job-actions { display:flex;gap:10px;flex-shrink:0; }
.btn-accept { background:var(--success);color:#fff;border:none;padding:10px 20px;border-radius:10px;font-weight:700;font-size:13px;cursor:pointer;transition:all 0.2s;font-family:var(--font-body); }
.btn-accept:hover { background:#0d9e72;transform:translateY(-2px); }
.btn-decline { background:var(--card);border:1px solid var(--card-border);color:var(--text2);padding:10px 20px;border-radius:10px;font-weight:600;font-size:13px;cursor:pointer;transition:all 0.2s;font-family:var(--font-body); }
.btn-decline:hover { border-color:var(--danger);color:var(--danger); }

/* ── LIVE CHAT ── */
.chat-fab {
  position:fixed;bottom:30px;right:30px;z-index:900;
  width:60px;height:60px;border-radius:50%;
  background:linear-gradient(135deg,var(--accent),var(--accent2));
  border:none;cursor:pointer;font-size:24px;
  box-shadow:0 8px 30px rgba(0,229,195,0.4);
  display:flex;align-items:center;justify-content:center;
  transition:all 0.3s;animation:glow 3s ease-in-out infinite;
}
.chat-fab:hover { transform:scale(1.1);box-shadow:0 12px 40px rgba(0,229,195,0.5); }
.chat-window {
  position:fixed;bottom:104px;right:30px;z-index:900;
  width:340px;background:var(--bg2);border:1px solid var(--card-border);
  border-radius:20px;box-shadow:var(--shadow);overflow:hidden;
  animation:scaleIn 0.3s cubic-bezier(0.175,0.885,0.32,1.275) both;
  transform-origin:bottom right;
}
.chat-header {
  background:linear-gradient(135deg,var(--bg3),var(--bg2));
  padding:16px 20px;border-bottom:1px solid var(--card-border);
  display:flex;align-items:center;gap:12px;
}
.chat-avatar { width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--accent),var(--accent2));display:flex;align-items:center;justify-content:center;font-size:16px; }
.chat-name { font-weight:700;font-size:15px;color:var(--text); }
.chat-status { font-size:12px;color:var(--success);display:flex;align-items:center;gap:4px; }
.chat-status-dot { width:6px;height:6px;background:var(--success);border-radius:50%;animation:pulse 2s infinite; }
.chat-close { margin-left:auto;background:none;border:none;color:var(--text3);cursor:pointer;font-size:18px;transition:color 0.2s; }
.chat-close:hover { color:var(--text); }
.chat-messages { height:240px;overflow-y:auto;padding:16px;display:flex;flex-direction:column;gap:12px; }
.chat-msg { max-width:75%;word-wrap:break-word; }
.chat-msg-bot { align-self:flex-start; }
.chat-msg-user { align-self:flex-end; }
.chat-bubble {
  padding:10px 14px;border-radius:14px;font-size:13px;line-height:1.5;
}
.chat-bubble-bot { background:var(--card);color:var(--text2);border-radius:4px 14px 14px 14px; }
.chat-bubble-user { background:linear-gradient(135deg,var(--accent),#00BFA5);color:#060912;font-weight:600;border-radius:14px 4px 14px 14px; }
.chat-input-wrap { display:flex;padding:12px;border-top:1px solid var(--card-border);gap:8px; }
.chat-input { flex:1;background:rgba(255,255,255,0.04);border:1px solid var(--card-border);color:var(--text);font-family:var(--font-body);font-size:13px;padding:10px 14px;border-radius:10px;outline:none;transition:border-color 0.2s; }
.chat-input:focus { border-color:var(--accent); }
.chat-send { background:var(--accent);color:#060912;border:none;width:38px;height:38px;border-radius:10px;cursor:pointer;font-size:16px;transition:all 0.2s; }
.chat-send:hover { background:#00BFA5;transform:scale(1.05); }

/* ── NOTIFICATIONS ── */
.notif-panel {
  position:fixed;top:70px;right:20px;z-index:900;width:360px;
  background:var(--bg2);border:1px solid var(--card-border);border-radius:16px;
  box-shadow:var(--shadow);animation:fadeUp 0.3s ease both;overflow:hidden;
}
.notif-header { padding:16px 20px;border-bottom:1px solid var(--card-border);display:flex;align-items:center;justify-content:space-between; }
.notif-title { font-family:var(--font-display);font-size:16px;font-weight:700;color:var(--text); }
.notif-clear { background:none;border:none;color:var(--accent);font-size:12px;font-weight:600;cursor:pointer;font-family:var(--font-body); }
.notif-item { display:flex;gap:12px;padding:14px 20px;border-bottom:1px solid rgba(255,255,255,0.04);transition:background 0.2s;cursor:pointer; }
.notif-item:hover { background:rgba(255,255,255,0.02); }
.notif-item.unread { background:rgba(0,229,195,0.04); }
.notif-icon { font-size:20px;flex-shrink:0;width:36px;height:36px;border-radius:10px;background:var(--card);display:flex;align-items:center;justify-content:center; }
.notif-body { flex:1;min-width:0; }
.notif-text { font-size:13px;color:var(--text2);line-height:1.5; }
.notif-text strong { color:var(--text); }
.notif-time { font-size:11px;color:var(--text3);margin-top:4px; }

/* ── TOAST ── */
.toast {
  position:fixed;bottom:30px;left:50%;transform:translateX(-50%);z-index:9999;
  background:var(--bg2);border:1px solid var(--card-border);color:var(--text);
  padding:14px 28px;border-radius:100px;font-size:14px;font-weight:500;
  box-shadow:var(--shadow);display:flex;align-items:center;gap:10px;
  animation:fadeUp 0.4s cubic-bezier(0.175,0.885,0.32,1.275) both;
  border-left:none;
}
.toast-icon { font-size:18px; }

/* ── PROMO BANNER ── */
.promo {
  background:linear-gradient(135deg,rgba(0,229,195,0.1),rgba(59,130,246,0.1));
  border:1px solid rgba(0,229,195,0.2);border-radius:var(--radius);
  padding:24px 32px;margin-bottom:48px;display:flex;align-items:center;justify-content:space-between;
  flex-wrap:wrap;gap:20px;
}
.promo-text h3 { font-family:var(--font-display);font-size:22px;font-weight:800;color:var(--text);margin-bottom:4px; }
.promo-text p { color:var(--text2);font-size:14px; }
.promo-code {
  background:rgba(0,229,195,0.1);border:2px dashed rgba(0,229,195,0.4);
  color:var(--accent);font-family:var(--font-display);font-size:22px;font-weight:800;
  padding:10px 24px;border-radius:10px;letter-spacing:3px;cursor:pointer;
  transition:all 0.2s;
}
.promo-code:hover { background:rgba(0,229,195,0.15); }

/* ── FOOTER ── */
.footer { background:var(--bg2);border-top:1px solid var(--card-border);padding:80px 24px 30px; }
.footer-inner { max-width:1200px;margin:0 auto; }
.footer-top { display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:60px;margin-bottom:60px; }
.footer-brand p { color:var(--text3);font-size:14px;line-height:1.8;margin-top:16px;max-width:280px; }
.footer-col h5 { font-size:12px;font-weight:700;color:var(--text2);text-transform:uppercase;letter-spacing:1.5px;margin-bottom:20px; }
.footer-col a { display:block;color:var(--text3);font-size:14px;text-decoration:none;margin-bottom:12px;transition:color 0.2s;cursor:pointer; }
.footer-col a:hover { color:var(--accent); }
.footer-bottom { border-top:1px solid var(--card-border);padding-top:28px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px; }
.footer-copy { font-size:13px;color:var(--text3); }
.footer-social { display:flex;gap:12px; }
.social-icon {
  width:36px;height:36px;border-radius:10px;background:var(--card);border:1px solid var(--card-border);
  display:flex;align-items:center;justify-content:center;font-size:14px;cursor:pointer;
  transition:all 0.2s;
}
.social-icon:hover { border-color:var(--accent);color:var(--accent);background:rgba(0,229,195,0.06); }

/* ── MOBILE NAV ── */
@media(max-width:900px) {
  .nav-links { display:none; }
  .hero-h1 { font-size:42px;letter-spacing:-1px; }
  .footer-top { grid-template-columns:1fr 1fr; }
  .dash-sidebar { display:none; }
  .form-grid { grid-template-columns:1fr; }
}
@media(max-width:640px) {
  .booking-card { padding:28px 20px; }
  .auth-card { padding:32px 20px; }
  .hero-actions { flex-direction:column; }
  .footer-top { grid-template-columns:1fr; }
  .booking-steps { display:none; }
}

/* ── MISC ── */
.empty-state { text-align:center;padding:60px;color:var(--text3); }
.empty-icon { font-size:48px;margin-bottom:16px; }
.skeleton {
  background:linear-gradient(90deg,rgba(255,255,255,0.04) 25%,rgba(255,255,255,0.08) 50%,rgba(255,255,255,0.04) 75%);
  background-size:200% 100%;animation:shimmer 1.5s infinite;border-radius:8px;
}
.progress-bar { height:6px;background:rgba(255,255,255,0.06);border-radius:3px;overflow:hidden;margin-top:8px; }
.progress-fill { height:100%;border-radius:3px;transition:width 1s ease; }
.rating-stars { display:flex;gap:3px; }
.star { font-size:14px;cursor:pointer;transition:transform 0.15s; }
.star:hover { transform:scale(1.2); }
`;

/* ═══════════════════════════════════════════════════════════════
   COMPONENT: Navbar
═══════════════════════════════════════════════════════════════ */
function Navbar({ page, setPage, user, setUser, notifOpen, setNotifOpen }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  const navLinks = [
    { id:"home", label:"Home" },
    { id:"services", label:"Services" },
    { id:"providers", label:"Providers" },
    { id:"booking", label:"Book Now" },
  ];

  return (
    <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-logo" onClick={() => setPage("home")}>
        <div className="nav-logo-icon">🔧</div>
        ServiceMe
      </div>
      <div className="nav-links">
        {navLinks.map(l => (
          <button key={l.id} className={`nav-link ${page === l.id ? "active" : ""}`} onClick={() => setPage(l.id)}>
            {l.label}
          </button>
        ))}
        {user && (
          <button className={`nav-link ${["dashboard","admin","provider"].includes(page) ? "active" : ""}`}
            onClick={() => setPage(user.role === "admin" ? "admin" : user.role === "provider" ? "provider" : "dashboard")}>
            Dashboard
          </button>
        )}
      </div>
      <div className="nav-actions">
        {user && (
          <button className="notif-btn" onClick={() => setNotifOpen(o => !o)}>
            🔔 <span className="notif-dot" />
          </button>
        )}
        {user ? (
          <div className="user-pill" onClick={() => setPage(user.role === "admin" ? "admin" : user.role === "provider" ? "provider" : "dashboard")}>
            <div className="user-avatar">{user.name[0].toUpperCase()}</div>
            <span className="user-name">{user.name.split(" ")[0]}</span>
            <span className={`role-badge role-${user.role}`}>{user.role}</span>
          </div>
        ) : (
          <>
            <button className="btn-ghost" onClick={() => setPage("login")}>Sign In</button>
            <button className="btn-primary" onClick={() => setPage("register")}>Get Started →</button>
          </>
        )}
        {user && <button className="btn-ghost" onClick={() => { setUser(null); setPage("home"); }}>Logout</button>}
      </div>
    </nav>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COMPONENT: Ticker
═══════════════════════════════════════════════════════════════ */
function Ticker() {
  const items = ["⚡ Electrical — ৳500+","🔧 Plumbing — ৳400+","❄️ AC Service — ৳700+","🌿 Gardening — ৳350+","🧹 Deep Cleaning — ৳800+","🔒 Security — ৳900+","🎨 Interior Design — ৳1500+","⚙️ Mechanical — ৳550+"];
  const doubled = [...items, ...items];
  return (
    <div className="ticker-wrap">
      <div className="ticker-inner">
        {doubled.map((t, i) => (
          <span key={i} className="ticker-item">{t}<span className="ticker-sep">|</span></span>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Home
═══════════════════════════════════════════════════════════════ */
function HomePage({ setPage }) {
  const [activeFeature, setActiveFeature] = useState(0);
  const features = [
    { icon:"🛡️", title:"Verified & Trusted", desc:"Every technician undergoes rigorous background checks, skill verification, and continuous performance monitoring." },
    { icon:"⚡", title:"Lightning Fast", desc:"Emergency services available 24/7. Most requests matched with a provider within 15 minutes." },
    { icon:"📍", title:"Real-Time Tracking", desc:"Live GPS tracking from dispatch to doorstep. Know exactly where your provider is at all times." },
    { icon:"💰", title:"Transparent Pricing", desc:"No hidden fees, no surprises. Upfront estimates before you confirm any booking." },
    { icon:"⭐", title:"Quality Guarantee", desc:"Not satisfied? We'll redo the job free or give you a full refund — no questions asked." },
    { icon:"🤝", title:"After-Service Support", desc:"24-hour post-service support. Any issues arise, we'll resolve them immediately." },
  ];

  return (
    <>
      <Ticker />
      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" /><div className="hero-orb hero-orb-2" /><div className="hero-orb hero-orb-3" />
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="hero-eyebrow-dot" />
            Bangladesh's #1 Home Service Platform
          </div>
          <h1 className="hero-h1">
            <span className="line1">Your Home, Perfectly</span>
            <span className="line2">Maintained.</span>
          </h1>
          <p className="hero-sub">Connect with 450+ verified, skilled technicians for every home repair, maintenance, and installation need. Fast, affordable, and guaranteed.</p>
          <div className="hero-actions">
            <button className="btn-hero" onClick={() => setPage("booking")}>
              📅 Book a Service <span style={{fontSize:18}}>→</span>
            </button>
            <button className="btn-hero-outline" onClick={() => setPage("services")}>
              🔍 Explore Services
            </button>
          </div>
          <div className="hero-trust">
            <div className="hero-trust-avatars">
              {["#FFD60A","#00D4AA","#3B82F6","#F77F00","#9B5DE5"].map((c,i) => (
                <div key={i} className="hero-trust-av" style={{ background:`linear-gradient(135deg,${c},${c}99)`, zIndex:5-i }}>
                  {["KA","RM","SD","RI","NU"][i]}
                </div>
              ))}
            </div>
            <p><span>12,500+</span> happy customers across Bangladesh</p>
          </div>
        </div>
      </section>

      {/* STATS */}
      <div className="stats-bar">
        <div className="stats-inner">
          {STATS.map((s,i) => (
            <div key={i} className="stat-item animate-fadeUp" style={{animationDelay:`${i*0.1}s`}}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PROMO */}
      <div style={{maxWidth:1200,margin:"0 auto",padding:"60px 24px 0"}}>
        <div className="promo animate-fadeUp">
          <div className="promo-text">
            <h3>🎉 First-Time Offer — 20% OFF</h3>
            <p>Use code at checkout. Valid for your first 3 bookings on any service.</p>
          </div>
          <div className="promo-code" title="Click to copy">FIRSTSM20</div>
        </div>
      </div>

      {/* SERVICES PREVIEW */}
      <div className="section">
        <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:16}} className="section-header">
          <div>
            <div className="section-tag">✦ Our Services</div>
            <h2 className="section-h2">Everything Your Home <em>Needs</em></h2>
            <p className="section-sub">12 professional service categories, all delivered by verified experts with a satisfaction guarantee.</p>
          </div>
          <button className="btn-ghost" onClick={() => setPage("services")} style={{flexShrink:0}}>View All 12 Services →</button>
        </div>
        <div className="services-grid">
          {SERVICES.slice(0,8).map((s,i) => (
            <div key={s.id} className={`svc-card animate-fadeUp delay-${(i%6)+1}`} onClick={() => setPage("booking")}>
              <div className="svc-card-glow" style={{background:`linear-gradient(90deg,${s.color},transparent)`}} />
              <div className="svc-icon-wrap" style={{background:`${s.color}18`}}>
                {s.icon}
              </div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-desc">{s.desc}</div>
              <div className="svc-footer">
                <div>
                  <div className="svc-price">From ৳{s.price}</div>
                  <div className="svc-time">{s.time}</div>
                </div>
                <div className="svc-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="section-full hiw-bg">
        <div className="section" style={{paddingTop:0,paddingBottom:0}}>
          <div className="section-header-center">
            <div className="section-tag">✦ Process</div>
            <h2 className="section-h2">Book a Service in <em>3 Steps</em></h2>
            <p className="section-sub">From problem to solution in under 30 minutes. It really is that simple.</p>
          </div>
          <div className="hiw-steps">
            {[
              ["1","📱","Create Your Request","Browse services, describe your problem, and choose your preferred time slot."],
              ["2","🤝","Get Matched","Our system instantly matches you with the best available verified technician nearby."],
              ["3","🔔","Track & Complete","Receive real-time updates, track your provider live, and rate the experience after."],
            ].map(([n, icon, title, desc], i) => (
              <div key={n} className={`hiw-step animate-fadeUp delay-${i+1}`}>
                <div className="hiw-num"><span className="hiw-num-inner">{n}</span></div>
                <div className="hiw-icon">{icon}</div>
                <div className="hiw-title">{title}</div>
                <div className="hiw-desc">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WHY US */}
      <div className="section">
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:80,alignItems:"center"}}>
          <div>
            <div className="section-tag">✦ Why ServiceMe</div>
            <h2 className="section-h2">Why 12,500+ Customers <em>Choose Us</em></h2>
            <p className="section-sub" style={{marginBottom:36}}>We don't just send anyone. Every technician is background-checked, skill-tested, and continuously reviewed.</p>
            <div style={{display:"flex",flexDirection:"column",gap:4}}>
              {features.map((f,i) => (
                <div key={i}
                  style={{
                    padding:"16px 20px",borderRadius:12,cursor:"pointer",transition:"all 0.2s",
                    background:activeFeature===i?"rgba(0,229,195,0.06)":"transparent",
                    border:`1px solid ${activeFeature===i?"rgba(0,229,195,0.2)":"transparent"}`,
                    display:"flex",gap:16,alignItems:"flex-start"
                  }}
                  onClick={() => setActiveFeature(i)}
                >
                  <span style={{fontSize:22,flexShrink:0}}>{f.icon}</span>
                  <div>
                    <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:15,color:"var(--text)",marginBottom:4}}>{f.title}</div>
                    {activeFeature===i && <div style={{fontSize:13,color:"var(--text2)",lineHeight:1.65,animation:"fadeIn 0.3s ease"}}>{f.desc}</div>}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div style={{background:"var(--bg2)",border:"1px solid var(--card-border)",borderRadius:24,padding:36,position:"relative",overflow:"hidden"}}>
              <div style={{position:"absolute",top:0,left:0,right:0,height:3,background:"linear-gradient(90deg,var(--accent),var(--accent2))"}} />
              <div style={{fontFamily:"var(--font-display)",fontSize:20,fontWeight:800,color:"var(--text)",marginBottom:24}}>⚡ Live Dashboard Preview</div>
              {[
                {label:"Bookings Today",val:47,max:60,color:"var(--accent)"},
                {label:"Active Providers",val:38,max:50,color:"var(--accent2)"},
                {label:"Avg Response Time",val:"8 min",progress:false,color:"var(--gold)"},
                {label:"Customer Satisfaction",val:"98%",progress:false,color:"var(--success)"},
              ].map((m,i) => (
                <div key={i} style={{marginBottom:20}}>
                  <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                    <span style={{fontSize:13,color:"var(--text2)",fontWeight:500}}>{m.label}</span>
                    <span style={{fontFamily:"var(--font-display)",fontWeight:800,color:m.color,fontSize:15}}>{m.val}</span>
                  </div>
                  {m.progress !== false && (
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width:`${(m.val/m.max)*100}%`,background:m.color}} />
                    </div>
                  )}
                </div>
              ))}
              <div style={{marginTop:24,padding:"16px",background:"rgba(0,229,195,0.06)",borderRadius:12,border:"1px solid rgba(0,229,195,0.15)"}}>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:8,height:8,background:"var(--success)",borderRadius:"50%",animation:"pulse 2s infinite"}} />
                  <span style={{fontSize:12,color:"var(--accent)",fontWeight:600}}>3 new bookings in the last 10 minutes</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* TOP PROVIDERS */}
      <div className="section-full reviews-bg" style={{background:"var(--bg2)"}}>
        <div className="section" style={{paddingTop:0,paddingBottom:0}}>
          <div style={{display:"flex",alignItems:"flex-end",justifyContent:"space-between",flexWrap:"wrap",gap:16}} className="section-header">
            <div>
              <div className="section-tag">✦ Top Rated</div>
              <h2 className="section-h2">Our <em>Elite Technicians</em></h2>
              <p className="section-sub">Hand-picked professionals with proven track records and stellar reviews.</p>
            </div>
            <button className="btn-ghost" onClick={() => setPage("providers")}>View All Providers →</button>
          </div>
          <div className="providers-grid">
            {PROVIDERS.slice(0,3).map((p,i) => (
              <div key={p.id} className={`prov-card animate-fadeUp delay-${i+1}`}>
                <div className="prov-header">
                  <div className="prov-avatar" style={{background:`linear-gradient(135deg,${p.color},${p.color}99)`}}>
                    {p.img}
                    {p.online && <div className="prov-online" />}
                  </div>
                  <div className="prov-info">
                    <div className="prov-name">{p.name}</div>
                    <div className="prov-service">{p.service} Specialist</div>
                    <div className="prov-badges">
                      <span className={`badge badge-${p.badge.toLowerCase()}`}>{p.badge}</span>
                      {p.verified && <span className="badge badge-verified">✓ Verified</span>}
                      {p.online && <span className="badge" style={{background:"rgba(16,185,129,0.12)",color:"var(--success)",border:"1px solid rgba(16,185,129,0.2)"}}>● Online</span>}
                    </div>
                  </div>
                </div>
                <div className="prov-stats">
                  <div className="prov-stat"><div className="prov-stat-val">{p.rating}</div><div className="prov-stat-lbl">Rating</div></div>
                  <div className="prov-stat"><div className="prov-stat-val">{p.jobs}</div><div className="prov-stat-lbl">Jobs Done</div></div>
                  <div className="prov-stat"><div className="prov-stat-val">{"★".repeat(Math.round(p.rating))}</div><div className="prov-stat-lbl">Stars</div></div>
                </div>
                <div className="prov-footer">
                  <div>
                    <div className="prov-area">📍 {p.area}</div>
                    <div className="prov-price" style={{marginTop:4}}>From <strong>৳{p.price}</strong></div>
                  </div>
                  <button className="btn-book">Book Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="section">
        <div className="section-header-center">
          <div className="section-tag">✦ Testimonials</div>
          <h2 className="section-h2">What Our Customers <em>Say</em></h2>
        </div>
        <div className="reviews-grid">
          {REVIEWS.slice(0,3).map((r,i) => (
            <div key={i} className={`review-card animate-fadeUp delay-${i+1}`}>
              <div className="review-stars">{"★".repeat(r.rating)}</div>
              <p className="review-text">{r.text}</p>
              <div className="review-author">
                <div className="review-av">{r.avatar}</div>
                <div>
                  <div className="review-name">{r.name}</div>
                  <div className="review-meta">{r.service} · {r.date}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{
        background:"linear-gradient(135deg,rgba(0,229,195,0.08),rgba(59,130,246,0.08))",
        border:"1px solid rgba(0,229,195,0.12)",
        borderRadius:24,margin:"0 24px 100px",padding:"80px 40px",textAlign:"center",
        position:"relative",overflow:"hidden",
      }}>
        <div style={{position:"absolute",inset:0,background:"radial-gradient(ellipse 70% 70% at 50% 50%,rgba(0,229,195,0.05),transparent)"}} />
        <div style={{position:"relative",zIndex:1}}>
          <div style={{fontSize:48,marginBottom:16}}>🏠</div>
          <h2 style={{fontFamily:"var(--font-display)",fontSize:"clamp(28px,4vw,48px)",fontWeight:900,color:"var(--text)",marginBottom:16,letterSpacing:-1}}>
            Ready to Fix Your Home?
          </h2>
          <p style={{color:"var(--text2)",fontSize:16,marginBottom:36,maxWidth:500,margin:"0 auto 36px",lineHeight:1.7}}>
            Join 12,500+ homeowners who trust ServiceMe. Book in 2 minutes, get help in under an hour.
          </p>
          <div style={{display:"flex",gap:16,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-hero" onClick={() => setPage("booking")}>📅 Book Now — It's Free</button>
            <button className="btn-hero-outline" onClick={() => setPage("register")}>Create Account →</button>
          </div>
        </div>
      </div>
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Services
═══════════════════════════════════════════════════════════════ */
function ServicesPage({ setPage }) {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const cats = ["All","Technical","Maintenance","Outdoor","Construction","Home"];
  const filtered = SERVICES.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.desc.toLowerCase().includes(search.toLowerCase());
    const matchCat = cat === "All" || s.cat === cat.toLowerCase();
    return matchSearch && matchCat;
  });

  return (
    <div className="section animate-fadeIn" style={{paddingTop:120,minHeight:"80vh"}}>
      <div className="section-header">
        <div className="section-tag">✦ All Services</div>
        <h2 className="section-h2">Find the Right <em>Service</em></h2>
        <p className="section-sub">Browse all {SERVICES.length} home maintenance services. All providers are verified and insured.</p>
      </div>
      <div className="search-bar">
        <span style={{padding:"0 16px",fontSize:18,color:"var(--text3)"}}>🔍</span>
        <input className="search-input" placeholder="Search for a service (e.g. 'AC repair', 'plumber')..." value={search} onChange={e => setSearch(e.target.value)} />
        <button className="search-btn">Search</button>
      </div>
      <div className="filter-chips">
        {cats.map(c => <button key={c} className={`chip ${cat===c?"on":""}`} onClick={() => setCat(c)}>{c}</button>)}
      </div>
      {filtered.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">🔍</div><p>No services found. Try a different search or category.</p></div>
      ) : (
        <div className="services-grid">
          {filtered.map((s,i) => (
            <div key={s.id} className={`svc-card animate-scaleIn`} style={{animationDelay:`${i*0.05}s`}} onClick={() => setPage("booking")}>
              <div className="svc-card-glow" style={{background:`linear-gradient(90deg,${s.color},transparent)`}} />
              <div className="svc-icon-wrap" style={{background:`${s.color}18`}}>{s.icon}</div>
              <div className="svc-name">{s.name}</div>
              <div className="svc-desc">{s.desc}</div>
              <div className="svc-footer">
                <div>
                  <div className="svc-price">From ৳{s.price}</div>
                  <div className="svc-time">⏱ {s.time}</div>
                </div>
                <div className="svc-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Providers
═══════════════════════════════════════════════════════════════ */
function ProvidersPage({ setPage }) {
  const [filter, setFilter] = useState("All");
  const serviceTypes = ["All", ...new Set(PROVIDERS.map(p => p.service))];
  const filtered = filter === "All" ? PROVIDERS : PROVIDERS.filter(p => p.service === filter);
  return (
    <div className="section animate-fadeIn" style={{paddingTop:120,minHeight:"80vh"}}>
      <div className="section-header">
        <div className="section-tag">✦ Our Team</div>
        <h2 className="section-h2">Verified <em>Professionals</em></h2>
        <p className="section-sub">Every technician is background-checked, skill-tested, and insured. Your safety is our priority.</p>
      </div>
      <div className="filter-chips">
        {serviceTypes.map(s => <button key={s} className={`chip ${filter===s?"on":""}`} onClick={() => setFilter(s)}>{s}</button>)}
      </div>
      <div className="providers-grid">
        {filtered.map((p,i) => (
          <div key={p.id} className={`prov-card animate-fadeUp`} style={{animationDelay:`${i*0.1}s`}}>
            <div className="prov-header">
              <div className="prov-avatar" style={{background:`linear-gradient(135deg,${p.color},${p.color}99)`}}>
                {p.img}
                {p.online && <div className="prov-online" />}
              </div>
              <div className="prov-info">
                <div className="prov-name">{p.name}</div>
                <div className="prov-service">{p.service} Specialist</div>
                <div className="prov-badges">
                  <span className={`badge badge-${p.badge.toLowerCase()}`}>{p.badge}</span>
                  {p.verified && <span className="badge badge-verified">✓ Verified</span>}
                  {p.online && <span className="badge" style={{background:"rgba(16,185,129,0.12)",color:"var(--success)",border:"1px solid rgba(16,185,129,0.2)"}}>● Online</span>}
                </div>
              </div>
            </div>
            <div className="prov-stats">
              <div className="prov-stat"><div className="prov-stat-val">{p.rating}</div><div className="prov-stat-lbl">Rating</div></div>
              <div className="prov-stat"><div className="prov-stat-val">{p.jobs}</div><div className="prov-stat-lbl">Completed</div></div>
              <div className="prov-stat"><div className="prov-stat-val">{"★".repeat(Math.round(p.rating))}</div><div className="prov-stat-lbl">Stars</div></div>
            </div>
            <div className="prov-footer">
              <div>
                <div className="prov-area">📍 {p.area}</div>
                <div className="prov-price" style={{marginTop:4}}>From <strong>৳{p.price}</strong></div>
              </div>
              <button className="btn-book" onClick={() => setPage("booking")}>Book Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Booking
═══════════════════════════════════════════════════════════════ */
function BookingPage({ user, setPage, showToast }) {
  const [step, setStep] = useState(1);
  const [done, setDone] = useState(false);
  const [bookingId] = useState(`SM${Math.floor(Math.random()*90000+10000)}`);
  const [form, setForm] = useState({
    name: user?.name || "", phone:"", email: user?.email || "",
    service:"", date:"", time:"", address:"", area:"", notes:"", urgency:"normal",
  });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  const canNext1 = form.name && form.phone && form.service;
  const canNext2 = form.date && form.time && form.address;

  const submit = () => {
    if (!canNext2) { showToast("Please complete all required fields"); return; }
    setDone(true);
    showToast("🎉 Booking confirmed! Ref: " + bookingId);
  };

  if (done) return (
    <div className="booking-wrap animate-fadeIn">
      <div className="booking-card">
        <div className="success-wrap">
          <div className="success-icon">🎉</div>
          <h2 className="success-h2">Booking Confirmed!</h2>
          <p className="success-p">Your service has been successfully booked. A verified {form.service} technician will contact you at <strong>{form.phone}</strong> within 15 minutes.</p>
          <div className="tracking-card">
            <div className="tracking-id">{bookingId}</div>
            <div className="tracking-label">Your Booking Reference</div>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:28,textAlign:"left"}}>
            {[["🛠️","Service",form.service],["📅","Date",form.date],["⏰","Time",form.time],["📍","Address",form.address.slice(0,30)+"..."]].map(([icon,label,val]) => (
              <div key={label} style={{background:"rgba(255,255,255,0.03)",borderRadius:10,padding:"12px 16px",border:"1px solid rgba(255,255,255,0.06)"}}>
                <div style={{fontSize:11,color:"var(--text3)",marginBottom:4,textTransform:"uppercase",letterSpacing:"0.5px"}}>{icon} {label}</div>
                <div style={{fontSize:13,fontWeight:600,color:"var(--text)"}}>{val}</div>
              </div>
            ))}
          </div>
          <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
            <button className="btn-primary" onClick={() => { setDone(false); setStep(1); setForm({name:"",phone:"",email:"",service:"",date:"",time:"",address:"",area:"",notes:"",urgency:"normal"}); }}>Book Another</button>
            <button className="btn-ghost" onClick={() => setPage(user ? "dashboard" : "home")}>
              {user ? "Go to Dashboard" : "Back to Home"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="booking-wrap animate-fadeIn">
      <div className="booking-card">
        {/* Steps */}
        <div className="booking-steps">
          {[["1","Service Details"],["2","Schedule"],["3","Confirm"]].map(([n,label],i) => (
            <div key={n} style={{display:"flex",alignItems:"center",flex:1}}>
              <div className={`bstep ${step===i+1?"active":""} ${step>i+1?"done":""}`} style={{width:"100%"}}>
                <div className="bstep-num">{step>i+1?"✓":n}</div>
                <div className="bstep-label">{label}</div>
              </div>
              {i<2 && <div className="bstep-line" />}
            </div>
          ))}
        </div>

        {/* Step 1 */}
        {step === 1 && (
          <div className="animate-slideLeft">
            <div className="form-title">📋 Service Details</div>
            <p className="form-sub">Tell us what you need and who you are.</p>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" placeholder="Your full name" value={form.name} onChange={e => set("name",e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Phone Number *</label>
                <input className="form-input" placeholder="01XXXXXXXXX" value={form.phone} onChange={e => set("phone",e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Email Address</label>
                <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email",e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Service Type *</label>
                <select className="form-select" value={form.service} onChange={e => set("service",e.target.value)}>
                  <option value="">— Select a service —</option>
                  {SERVICES.map(s => <option key={s.id} value={s.name}>{s.icon} {s.name} (from ৳{s.price})</option>)}
                </select>
              </div>
              <div className="form-group form-full">
                <label className="form-label">Urgency Level</label>
                <div style={{display:"flex",gap:12,flexWrap:"wrap"}}>
                  {[["normal","⏱ Normal (24–48hr)","rgba(255,255,255,0.06)"],["today","🔥 Same Day (+20%)","rgba(245,158,11,0.1)"],["emergency","🚨 Emergency (+50%)","rgba(239,68,68,0.1)"]].map(([val,label,bg]) => (
                    <div key={val} onClick={() => set("urgency",val)} style={{
                      flex:1,minWidth:140,padding:"12px 16px",borderRadius:12,cursor:"pointer",
                      border:`1.5px solid ${form.urgency===val?"var(--accent)":"var(--card-border)"}`,
                      background:form.urgency===val?bg:"transparent",transition:"all 0.2s",textAlign:"center",
                      fontSize:13,fontWeight:600,color:form.urgency===val?"var(--text)":"var(--text2)",
                    }}>{label}</div>
                  ))}
                </div>
              </div>
              <div className="form-group form-full">
                <label className="form-label">Problem Description</label>
                <textarea className="form-textarea" placeholder="Describe your issue in detail. The more info you provide, the faster we can help..." value={form.notes} onChange={e => set("notes",e.target.value)} />
              </div>
            </div>
            <button className="submit-btn" onClick={() => { if(canNext1) setStep(2); else showToast("Please fill required fields"); }} style={{background:canNext1?"":"rgba(255,255,255,0.06)",color:canNext1?"#060912":"var(--text3)"}}>
              {canNext1 ? "Continue to Schedule →" : "Fill required fields to continue"}
            </button>
          </div>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <div className="animate-slideLeft">
            <div className="form-title">📅 Schedule Your Visit</div>
            <p className="form-sub">Choose when and where you need the service.</p>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Preferred Date *</label>
                <input className="form-input" type="date" value={form.date} onChange={e => set("date",e.target.value)} min={new Date().toISOString().split("T")[0]} />
              </div>
              <div className="form-group">
                <label className="form-label">Preferred Time *</label>
                <select className="form-select" value={form.time} onChange={e => set("time",e.target.value)}>
                  <option value="">— Choose time slot —</option>
                  {["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","1:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM","6:00 PM"].map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div className="form-group form-full">
                <label className="form-label">Full Address *</label>
                <input className="form-input" placeholder="House/Apt number, Road, Block/Sector" value={form.address} onChange={e => set("address",e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Area / Thana</label>
                <select className="form-select" value={form.area} onChange={e => set("area",e.target.value)}>
                  <option value="">— Select area —</option>
                  {["Mirpur","Dhanmondi","Gulshan","Uttara","Banani","Mohammadpur","Tejgaon","Rampura","Badda","Wari","Old Dhaka"].map(a => <option key={a}>{a}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">City</label>
                <input className="form-input" value="Dhaka" readOnly style={{opacity:0.6}} />
              </div>
            </div>
            <div style={{display:"flex",gap:12,marginTop:12}}>
              <button className="btn-ghost" onClick={() => setStep(1)} style={{flex:"0 0 auto",padding:"18px 28px",borderRadius:14,fontSize:15}}>← Back</button>
              <button className="submit-btn" style={{flex:1}} onClick={() => { if(canNext2) setStep(3); else showToast("Please fill required fields"); }}>
                Review Booking →
              </button>
            </div>
          </div>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <div className="animate-slideLeft">
            <div className="form-title">✅ Review & Confirm</div>
            <p className="form-sub">Double-check your booking details before confirming.</p>
            <div style={{background:"rgba(255,255,255,0.02)",border:"1px solid var(--card-border)",borderRadius:16,padding:24,marginBottom:24}}>
              {[
                ["👤 Name",form.name],["📞 Phone",form.phone],["🛠️ Service",form.service],
                ["⚡ Urgency",form.urgency.charAt(0).toUpperCase()+form.urgency.slice(1)],
                ["📅 Date",form.date],["⏰ Time",form.time],["📍 Address",form.address],
                ["🗺️ Area",form.area||"—"],
              ].map(([label,val]) => (
                <div key={label} style={{display:"flex",justifyContent:"space-between",padding:"10px 0",borderBottom:"1px solid rgba(255,255,255,0.04)"}}>
                  <span style={{fontSize:13,color:"var(--text3)"}}>{label}</span>
                  <span style={{fontSize:13,fontWeight:600,color:"var(--text)",textAlign:"right",maxWidth:"60%"}}>{val}</span>
                </div>
              ))}
            </div>
            <div style={{background:"rgba(0,229,195,0.06)",border:"1px solid rgba(0,229,195,0.15)",borderRadius:12,padding:"14px 20px",marginBottom:24,fontSize:13,color:"var(--text2)",lineHeight:1.6}}>
              💡 <strong style={{color:"var(--accent)"}}>No payment now.</strong> Pay after the service is complete. We accept bKash, Nagad, card, and cash.
            </div>
            <div style={{display:"flex",gap:12}}>
              <button className="btn-ghost" onClick={() => setStep(2)} style={{flex:"0 0 auto",padding:"18px 28px",borderRadius:14,fontSize:15}}>← Back</button>
              <button className="submit-btn" style={{flex:1}} onClick={submit}>🎉 Confirm Booking</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Auth (Login / Register)
═══════════════════════════════════════════════════════════════ */
function AuthPage({ mode, setPage, setUser, showToast }) {
  const [isLogin, setIsLogin] = useState(mode === "login");
  const [role, setRole] = useState("customer");
  const [form, setForm] = useState({ name:"", email:"", phone:"", password:"", confirm:"" });
  const set = (k,v) => setForm(f => ({...f,[k]:v}));

  const submit = () => {
    if (!form.email || !form.password) { showToast("Please fill all required fields"); return; }
    if (!isLogin && form.password !== form.confirm) { showToast("Passwords do not match"); return; }
    const name = isLogin ? form.email.split("@")[0] : form.name || form.email.split("@")[0];
    setUser({ name, email: form.email, role });
    showToast(`✅ ${isLogin ? "Welcome back" : "Account created"}! Hello, ${name}`);
    setPage(role === "admin" ? "admin" : role === "provider" ? "provider" : "dashboard");
  };

  return (
    <div className="auth-wrap">
      <div className="auth-bg" />
      <div className="auth-card animate-scaleIn">
        <div className="auth-logo">
          <div style={{fontSize:40,marginBottom:8}}>🔧</div>
          <div className="auth-title">{isLogin ? "Welcome Back!" : "Join ServiceMe"}</div>
          <p className="auth-sub">{isLogin ? "Sign in to manage your bookings and profile." : "Create your account and get your first booking in minutes."}</p>
        </div>

        <div className="auth-tabs">
          <button className={`auth-tab ${role==="customer"?"on":""}`} onClick={() => setRole("customer")}>👤 Customer</button>
          <button className={`auth-tab ${role==="provider"?"on":""}`} onClick={() => setRole("provider")}>🔧 Provider</button>
          <button className={`auth-tab ${role==="admin"?"on":""}`} onClick={() => setRole("admin")}>⚙️ Admin</button>
        </div>

        {!isLogin && (
          <div className="form-group" style={{marginBottom:16}}>
            <label className="form-label">Full Name</label>
            <div className="input-icon-wrap">
              <span className="input-icon">👤</span>
              <input className="form-input" placeholder="Your full name" value={form.name} onChange={e => set("name",e.target.value)} />
            </div>
          </div>
        )}
        <div className="form-group" style={{marginBottom:16}}>
          <label className="form-label">Email Address</label>
          <div className="input-icon-wrap">
            <span className="input-icon">✉️</span>
            <input className="form-input" type="email" placeholder="you@example.com" value={form.email} onChange={e => set("email",e.target.value)} />
          </div>
        </div>
        {!isLogin && (
          <div className="form-group" style={{marginBottom:16}}>
            <label className="form-label">Phone Number</label>
            <div className="input-icon-wrap">
              <span className="input-icon">📞</span>
              <input className="form-input" placeholder="01XXXXXXXXX" value={form.phone} onChange={e => set("phone",e.target.value)} />
            </div>
          </div>
        )}
        <div className="form-group" style={{marginBottom:16}}>
          <label className="form-label">Password</label>
          <div className="input-icon-wrap">
            <span className="input-icon">🔒</span>
            <input className="form-input" type="password" placeholder="••••••••" value={form.password} onChange={e => set("password",e.target.value)} />
          </div>
        </div>
        {!isLogin && (
          <div className="form-group" style={{marginBottom:20}}>
            <label className="form-label">Confirm Password</label>
            <div className="input-icon-wrap">
              <span className="input-icon">🔒</span>
              <input className="form-input" type="password" placeholder="Repeat password" value={form.confirm} onChange={e => set("confirm",e.target.value)} />
            </div>
          </div>
        )}

        <button className="submit-btn" onClick={submit}>
          {isLogin ? `Sign In as ${role.charAt(0).toUpperCase()+role.slice(1)} →` : `Create ${role.charAt(0).toUpperCase()+role.slice(1)} Account →`}
        </button>

        <div className="divider"><span>or continue with</span></div>
        <button className="social-btn">🇧🇩 Continue with bKash</button>
        <button className="social-btn">🔵 Continue with Google</button>

        <div className="auth-switch">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button onClick={() => setIsLogin(!isLogin)}>{isLogin ? "Register Free" : "Sign In"}</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Customer Dashboard
═══════════════════════════════════════════════════════════════ */
function CustomerDashboard({ user, setPage, showToast }) {
  const [tab, setTab] = useState("overview");
  const [rating, setRating] = useState(0);

  const bookings = [
    { id:"#SM94821", service:"Electrical", date:"Dec 8, 2025", time:"10:00 AM", tech:"Karim Ahmed", status:"confirmed", amount:600 },
    { id:"#SM94756", service:"Plumbing",   date:"Dec 6, 2025", time:"2:00 PM",  tech:"Rahim Mia",  status:"done",      amount:500 },
    { id:"#SM94698", service:"AC Service", date:"Nov 28, 2025",time:"11:00 AM", tech:"Sumon Das",  status:"done",      amount:800 },
    { id:"#SM94532", service:"Gardening",  date:"Nov 15, 2025",time:"9:00 AM",  tech:"Nasir Uddin",status:"cancelled", amount:0   },
  ];

  const sideItems = [
    ["📊","overview","Overview"],["📅","bookings","My Bookings"],["⭐","reviews","Leave Review"],
    ["👤","profile","My Profile"],["💳","payments","Payments"],["🔔","notifs","Notifications"],
  ];

  return (
    <div className="dash-layout animate-fadeIn" style={{marginTop:70}}>
      <aside className="dash-sidebar">
        <div style={{padding:"0 12px 24px",borderBottom:"1px solid var(--card-border)",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--accent),var(--accent2))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontWeight:800,fontSize:16,color:"#060912"}}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div>
              <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:15,color:"var(--text)"}}>{user?.name}</div>
              <div style={{fontSize:11,color:"var(--text3)"}}>{user?.email}</div>
            </div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Main Menu</div>
          {sideItems.map(([icon,id,label]) => (
            <button key={id} className={`sidebar-btn ${tab===id?"active":""}`} onClick={() => setTab(id)}>
              <span className="sidebar-icon">{icon}</span>{label}
              {id==="notifs" && <span className="sidebar-notif">3</span>}
            </button>
          ))}
        </div>
        <div className="sidebar-section" style={{marginTop:"auto"}}>
          <button className="sidebar-btn" onClick={() => setPage("booking")}>
            <span className="sidebar-icon">➕</span>New Booking
          </button>
          <button className="sidebar-btn" onClick={() => setPage("home")}>
            <span className="sidebar-icon">🏠</span>Back to Home
          </button>
        </div>
      </aside>

      <main className="dash-main">
        {tab === "overview" && (
          <div className="animate-fadeIn">
            <div className="dash-header">
              <div className="dash-greeting">Good day, {user?.name?.split(" ")[0]} 👋</div>
              <p className="dash-sub">Here's a summary of your ServiceMe activity.</p>
            </div>
            <div className="kpi-grid">
              {[
                {icon:"📅",val:"4",label:"Total Bookings",trend:"↑ 2 this month",up:true},
                {icon:"✅",val:"2",label:"Completed",trend:"All successful",up:true},
                {icon:"⏳",val:"1",label:"Upcoming",trend:"Next: Dec 8",up:true},
                {icon:"💰",val:"৳1,900",label:"Total Spent",trend:"Avg ৳633/service",up:false},
              ].map((k,i) => (
                <div key={i} className="kpi-card animate-fadeUp" style={{animationDelay:`${i*0.1}s`}}>
                  <div className="kpi-card-bg">{k.icon}</div>
                  <div className="kpi-icon">{k.icon}</div>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-trend ${k.up?"up":"down"}`}>{k.trend}</div>
                </div>
              ))}
            </div>
            <div className="data-table-wrap">
              <div className="table-header">
                <div className="table-title">Recent Bookings</div>
                <button className="btn-ghost" style={{fontSize:12,padding:"6px 14px"}} onClick={() => setTab("bookings")}>View All</button>
              </div>
              <table className="tbl">
                <thead><tr><th>ID</th><th>Service</th><th>Date</th><th>Technician</th><th>Status</th><th>Amount</th></tr></thead>
                <tbody>
                  {bookings.slice(0,3).map(b => (
                    <tr key={b.id}>
                      <td style={{fontWeight:700,color:"var(--accent)",fontFamily:"var(--font-display)"}}>{b.id}</td>
                      <td>{b.service}</td>
                      <td style={{color:"var(--text3)"}}>{b.date} · {b.time}</td>
                      <td>{b.tech}</td>
                      <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{b.amount ? "৳"+b.amount : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="btn-primary" style={{marginTop:8}} onClick={() => setPage("booking")}>+ Book New Service</button>
          </div>
        )}

        {tab === "bookings" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">My Bookings</div><p className="dash-sub">Track all your service requests.</p></div>
            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">All Bookings ({bookings.length})</div></div>
              <table className="tbl">
                <thead><tr><th>ID</th><th>Service</th><th>Date & Time</th><th>Technician</th><th>Status</th><th>Amount</th><th>Action</th></tr></thead>
                <tbody>
                  {bookings.map(b => (
                    <tr key={b.id}>
                      <td style={{fontWeight:700,color:"var(--accent)",fontFamily:"var(--font-display)"}}>{b.id}</td>
                      <td style={{fontWeight:600}}>{b.service}</td>
                      <td style={{color:"var(--text3)"}}>{b.date}<br/><span style={{fontSize:12}}>{b.time}</span></td>
                      <td>{b.tech}</td>
                      <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{b.amount ? "৳"+b.amount : "—"}</td>
                      <td>
                        {b.status==="done" && <button className="btn-book" style={{padding:"6px 14px",fontSize:12}} onClick={() => setTab("reviews")}>Review</button>}
                        {b.status==="confirmed" && <button className="btn-book" style={{padding:"6px 14px",fontSize:12,background:"var(--accent2)"}}>Track</button>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="animate-fadeIn" style={{maxWidth:560}}>
            <div className="dash-header"><div className="dash-greeting">Leave a Review</div><p className="dash-sub">Help others by sharing your experience.</p></div>
            <div style={{background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:var_r,padding:28}}>
              <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:17,marginBottom:6,color:"var(--text)"}}>Rate your last service</div>
              <div style={{fontSize:13,color:"var(--text2)",marginBottom:20}}>AC Service · Sumon Das · Nov 28</div>
              <div style={{marginBottom:20}}>
                <div className="form-label" style={{marginBottom:10}}>Your Rating *</div>
                <div className="rating-stars" style={{fontSize:36}}>
                  {[1,2,3,4,5].map(n => (
                    <span key={n} className="star" onClick={() => setRating(n)} style={{color:n<=rating?"#F59E0B":"var(--text3)"}}>★</span>
                  ))}
                </div>
                <div style={{fontSize:12,color:"var(--text3)",marginTop:6}}>{["","Poor","Fair","Good","Very Good","Excellent"][rating] || "Click to rate"}</div>
              </div>
              <div className="form-group" style={{marginBottom:16}}>
                <label className="form-label">Your Review</label>
                <textarea className="form-textarea" placeholder="Share your experience with the technician and the service quality..." />
              </div>
              <button className="submit-btn" onClick={() => { showToast("✅ Review submitted! Thank you."); setRating(0); }}>Submit Review</button>
            </div>
          </div>
        )}

        {tab === "profile" && (
          <div className="animate-fadeIn" style={{maxWidth:560}}>
            <div className="dash-header"><div className="dash-greeting">My Profile</div><p className="dash-sub">Manage your account information.</p></div>
            <div style={{background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:16,padding:32}}>
              <div style={{display:"flex",alignItems:"center",gap:20,marginBottom:32}}>
                <div style={{width:72,height:72,borderRadius:"50%",background:"linear-gradient(135deg,var(--accent),var(--accent2))",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontWeight:800,fontSize:28,color:"#060912"}}>{user?.name?.[0]}</div>
                <div>
                  <div style={{fontFamily:"var(--font-display)",fontWeight:800,fontSize:20,color:"var(--text)"}}>{user?.name}</div>
                  <div style={{fontSize:13,color:"var(--text3)"}}>{user?.email}</div>
                  <span className="role-badge role-customer" style={{marginTop:6,display:"inline-block"}}>Customer</span>
                </div>
              </div>
              <div className="form-grid">
                {[["Full Name",user?.name],["Email",user?.email],["Phone","01700-000000"],["Member Since","December 2025"]].map(([label,val]) => (
                  <div key={label} className="form-group">
                    <label className="form-label">{label}</label>
                    <input className="form-input" defaultValue={val} />
                  </div>
                ))}
              </div>
              <button className="submit-btn" style={{marginTop:8}} onClick={() => showToast("✅ Profile updated!")}>Save Changes</button>
            </div>
          </div>
        )}

        {tab === "payments" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">Payment History</div><p className="dash-sub">Your transaction records.</p></div>
            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">Transactions</div></div>
              <table className="tbl">
                <thead><tr><th>Date</th><th>Service</th><th>Method</th><th>Amount</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    ["Dec 6, 2025","Plumbing","bKash","৳500","Paid"],
                    ["Nov 28, 2025","AC Service","Cash","৳800","Paid"],
                    ["Nov 15, 2025","Gardening","—","—","Cancelled"],
                  ].map(([date,svc,method,amt,status],i) => (
                    <tr key={i}>
                      <td style={{color:"var(--text3)"}}>{date}</td>
                      <td style={{fontWeight:600}}>{svc}</td>
                      <td>{method}</td>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{amt}</td>
                      <td><span className={`status-badge ${status==="Paid"?"status-done":"status-cancelled"}`}>{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "notifs" && (
          <div className="animate-fadeIn" style={{maxWidth:600}}>
            <div className="dash-header"><div className="dash-greeting">Notifications</div><p className="dash-sub">Your recent alerts and updates.</p></div>
            {[
              {icon:"✅",text:"Your booking #SM94821 has been confirmed. Karim Ahmed will arrive at 10:00 AM.",time:"2 hours ago",unread:true},
              {icon:"📍",text:"Karim Ahmed is on the way to your location. ETA: 12 minutes.",time:"Yesterday",unread:true},
              {icon:"⭐",text:"Service completed! Please rate your experience with Rahim Mia.",time:"2 days ago",unread:true},
              {icon:"🎉",text:"Your first booking earned you 50 ServiceMe points! Keep earning rewards.",time:"1 week ago",unread:false},
            ].map((n,i) => (
              <div key={i} className={`notif-item animate-fadeUp`} style={{animationDelay:`${i*0.1}s`,background:n.unread?"rgba(0,229,195,0.03)":"transparent",borderRadius:12,marginBottom:4}}>
                <div className="notif-icon">{n.icon}</div>
                <div className="notif-body">
                  <div className="notif-text">{n.text}</div>
                  <div className="notif-time">{n.time}</div>
                </div>
                {n.unread && <div style={{width:8,height:8,borderRadius:"50%",background:"var(--accent)",flexShrink:0,marginTop:6}} />}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

// helper so CSS string can reference variable
const var_r = "var(--radius)";

/* ═══════════════════════════════════════════════════════════════
   PAGE: Admin Panel
═══════════════════════════════════════════════════════════════ */
function AdminPanel({ user, setPage, showToast }) {
  const [tab, setTab] = useState("overview");

  const allBookings = [
    { id:"#SM94821", customer:"Nadia Rahman",  service:"Electrical",  tech:"Karim Ahmed",  date:"Dec 8",  status:"confirmed", amount:600 },
    { id:"#SM94756", customer:"Farhan Hossain",service:"Plumbing",    tech:"Rahim Mia",    date:"Dec 6",  status:"done",      amount:500 },
    { id:"#SM94698", customer:"Tasnim Akter",  service:"AC Service",  tech:"Sumon Das",    date:"Nov 28", status:"done",      amount:800 },
    { id:"#SM94532", customer:"Jabir Khan",    service:"Gardening",   tech:"Nasir Uddin",  date:"Nov 15", status:"cancelled", amount:0   },
    { id:"#SM94411", customer:"Ruma Begum",    service:"Civil Work",  tech:"Ratan Islam",  date:"Nov 10", status:"done",      amount:1200},
  ];

  const monthData = [42,58,73,65,89,95,108,87,112,134,121,147];
  const maxVal = Math.max(...monthData);

  const sideItems = [
    ["📊","overview","Overview"],["📅","bookings","All Bookings"],["👥","users","Users"],
    ["🔧","providers","Providers"],["💰","revenue","Revenue"],["⚙️","settings","Settings"],
  ];

  return (
    <div className="dash-layout animate-fadeIn" style={{marginTop:70}}>
      <aside className="dash-sidebar">
        <div style={{padding:"0 12px 24px",borderBottom:"1px solid var(--card-border)",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--danger),#ff8c69)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20}}>⚙️</div>
            <div>
              <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:15,color:"var(--text)"}}>{user?.name}</div>
              <span className="role-badge role-admin">Administrator</span>
            </div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Admin Menu</div>
          {sideItems.map(([icon,id,label]) => (
            <button key={id} className={`sidebar-btn ${tab===id?"active":""}`} onClick={() => setTab(id)}>
              <span className="sidebar-icon">{icon}</span>{label}
              {id==="bookings" && <span className="sidebar-notif">5</span>}
            </button>
          ))}
        </div>
        <button className="sidebar-btn" style={{marginTop:"auto"}} onClick={() => setPage("home")}>
          <span className="sidebar-icon">🏠</span>View Site
        </button>
      </aside>

      <main className="dash-main">
        {tab === "overview" && (
          <div className="animate-fadeIn">
            <div className="dash-header">
              <div className="dash-greeting">Admin Dashboard ⚙️</div>
              <p className="dash-sub">Platform-wide analytics and management.</p>
            </div>
            <div className="kpi-grid">
              {[
                {icon:"📅",val:"1,247",label:"Total Bookings",trend:"↑ 18% this month",up:true,color:"var(--accent)"},
                {icon:"👥",val:"12,504",label:"Registered Users",trend:"↑ 234 this week",up:true,color:"var(--accent2)"},
                {icon:"🔧",val:"452",label:"Active Providers",trend:"↑ 12 this week",up:true,color:"var(--gold)"},
                {icon:"💰",val:"৳8.4L",label:"Total Revenue",trend:"↑ 23% vs last month",up:true,color:"var(--success)"},
                {icon:"⭐",val:"4.87",label:"Platform Rating",trend:"↑ 0.04 pts",up:true,color:"#F59E0B"},
                {icon:"⚡",val:"8.2 min",label:"Avg Response",trend:"↓ 1.3 min faster",up:true,color:"var(--accent3)"},
              ].map((k,i) => (
                <div key={i} className="kpi-card animate-fadeUp" style={{animationDelay:`${i*0.08}s`,borderTop:`3px solid ${k.color}`}}>
                  <div className="kpi-card-bg">{k.icon}</div>
                  <div className="kpi-icon">{k.icon}</div>
                  <div className="kpi-val" style={{color:k.color}}>{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-trend ${k.up?"up":"down"}`}>{k.trend}</div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="data-table-wrap" style={{marginBottom:28}}>
              <div className="table-header">
                <div className="table-title">📈 Monthly Bookings (2025)</div>
                <span style={{fontSize:13,color:"var(--text3)"}}>Total: 1,247 bookings</span>
              </div>
              <div style={{padding:"24px 28px"}}>
                <div className="chart-bar-wrap">
                  {monthData.map((val,i) => (
                    <div key={i} className="chart-bar-col">
                      <div className="chart-bar-val">{val}</div>
                      <div className="chart-bar" title={`${["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"][i]}: ${val}`}
                        style={{
                          height:`${(val/maxVal)*100}%`,
                          background:`linear-gradient(180deg,var(--accent),var(--accent2))`,
                          opacity: i === 11 ? 1 : 0.6 + (i/monthData.length)*0.4,
                        }}
                      />
                      <div className="chart-bar-label">{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">Recent Bookings</div></div>
              <table className="tbl">
                <thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Technician</th><th>Date</th><th>Status</th><th>Amount</th></tr></thead>
                <tbody>
                  {allBookings.slice(0,5).map(b => (
                    <tr key={b.id}>
                      <td style={{fontWeight:700,color:"var(--accent)",fontFamily:"var(--font-display)"}}>{b.id}</td>
                      <td style={{fontWeight:600}}>{b.customer}</td>
                      <td>{b.service}</td>
                      <td>{b.tech}</td>
                      <td style={{color:"var(--text3)"}}>{b.date}</td>
                      <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{b.amount?"৳"+b.amount:"—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "bookings" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">All Bookings</div><p className="dash-sub">Manage and monitor all service requests.</p></div>
            <div className="data-table-wrap">
              <div className="table-header">
                <div className="table-title">All Bookings (1,247)</div>
                <div className="table-actions">
                  <button className="btn-ghost" style={{fontSize:12,padding:"6px 14px"}}>Export CSV</button>
                  <button className="btn-primary" style={{fontSize:12,padding:"6px 14px"}} onClick={() => showToast("📩 Report sent to admin email!")}>Send Report</button>
                </div>
              </div>
              <table className="tbl">
                <thead><tr><th>ID</th><th>Customer</th><th>Service</th><th>Technician</th><th>Date</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
                <tbody>
                  {allBookings.map(b => (
                    <tr key={b.id}>
                      <td style={{fontWeight:700,color:"var(--accent)",fontFamily:"var(--font-display)"}}>{b.id}</td>
                      <td style={{fontWeight:600}}>{b.customer}</td>
                      <td>{b.service}</td>
                      <td>{b.tech}</td>
                      <td style={{color:"var(--text3)"}}>{b.date}</td>
                      <td><span className={`status-badge status-${b.status}`}>{b.status}</span></td>
                      <td style={{fontWeight:700}}>{b.amount?"৳"+b.amount:"—"}</td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button onClick={() => showToast("✅ Status updated!")} style={{background:"rgba(0,229,195,0.1)",border:"1px solid rgba(0,229,195,0.2)",color:"var(--accent)",borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>Update</button>
                          <button onClick={() => showToast("🗑️ Booking removed")} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",color:"var(--danger)",borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "providers" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">Provider Management</div><p className="dash-sub">Verify and manage service providers.</p></div>
            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">All Providers (452)</div></div>
              <table className="tbl">
                <thead><tr><th>Name</th><th>Service</th><th>Rating</th><th>Jobs</th><th>Area</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {PROVIDERS.map(p => (
                    <tr key={p.id}>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{p.name}</td>
                      <td>{p.service}</td>
                      <td style={{color:"var(--gold)"}}>★ {p.rating}</td>
                      <td>{p.jobs}</td>
                      <td style={{color:"var(--text3)"}}>{p.area}</td>
                      <td><span className={`status-badge ${p.verified?"status-active":"status-pending"}`}>{p.verified?"Verified":"Pending"}</span></td>
                      <td>
                        <div style={{display:"flex",gap:6}}>
                          <button onClick={() => showToast(`✅ ${p.name} verified!`)} style={{background:"rgba(16,185,129,0.1)",border:"1px solid rgba(16,185,129,0.2)",color:"var(--success)",borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>Verify</button>
                          <button onClick={() => showToast(`🚫 ${p.name} suspended`)} style={{background:"rgba(239,68,68,0.1)",border:"1px solid rgba(239,68,68,0.2)",color:"var(--danger)",borderRadius:8,padding:"5px 10px",cursor:"pointer",fontSize:12,fontWeight:600}}>Suspend</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "users" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">User Management</div><p className="dash-sub">View and manage registered customers.</p></div>
            <div className="kpi-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
              {[{icon:"👥",val:"12,504",label:"Total Users"},{icon:"🆕",val:"234",label:"New This Week"},{icon:"🔄",val:"8,921",label:"Monthly Active"}].map((k,i) => (
                <div key={i} className="kpi-card">
                  <div className="kpi-icon">{k.icon}</div>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                </div>
              ))}
            </div>
            <div className="data-table-wrap">
              <table className="tbl">
                <thead><tr><th>Name</th><th>Email</th><th>Bookings</th><th>Joined</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    ["Nadia Rahman","nadia@email.com",8,"Nov 2025","active"],
                    ["Farhan Hossain","farhan@email.com",3,"Oct 2025","active"],
                    ["Tasnim Akter","tasnim@email.com",12,"Sep 2025","active"],
                    ["Jabir Khan","jabir@email.com",1,"Dec 2025","active"],
                  ].map(([name,email,bookings,joined,status],i) => (
                    <tr key={i}>
                      <td style={{fontWeight:700,color:"var(--text)"}}>{name}</td>
                      <td style={{color:"var(--text3)"}}>{email}</td>
                      <td>{bookings}</td>
                      <td style={{color:"var(--text3)"}}>{joined}</td>
                      <td><span className="status-badge status-active">{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "revenue" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">Revenue Analytics</div><p className="dash-sub">Track income and financial performance.</p></div>
            <div className="kpi-grid">
              {[
                {icon:"💰",val:"৳8.4L",label:"Total Revenue",up:true,trend:"↑ 23% this month"},
                {icon:"📊",val:"৳67K",label:"Avg Monthly",up:true,trend:"↑ 8% vs Q3"},
                {icon:"🤝",val:"12.5%",label:"Commission Rate",up:false,trend:"On all transactions"},
                {icon:"📈",val:"৳1.05L",label:"This Month",up:true,trend:"Best month ever!"},
              ].map((k,i) => (
                <div key={i} className="kpi-card animate-fadeUp" style={{animationDelay:`${i*0.1}s`}}>
                  <div className="kpi-icon">{k.icon}</div>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-trend ${k.up?"up":"down"}`}>{k.trend}</div>
                </div>
              ))}
            </div>
            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">Revenue by Service Category</div></div>
              <div style={{padding:"24px 28px"}}>
                {[
                  ["Electrical","৳2.1L",62],["AC Service","৳1.8L",54],["Plumbing","৳1.4L",42],
                  ["Civil Work","৳1.2L",36],["Deep Cleaning","৳0.9L",27],["Others","৳1.0L",30],
                ].map(([name,rev,pct],i) => (
                  <div key={i} style={{marginBottom:18}}>
                    <div style={{display:"flex",justifyContent:"space-between",marginBottom:6}}>
                      <span style={{fontSize:13,fontWeight:600,color:"var(--text)"}}>{name}</span>
                      <span style={{fontSize:13,fontWeight:700,color:"var(--accent)"}}>{rev}</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-fill" style={{width:`${pct}%`,background:`linear-gradient(90deg,var(--accent),var(--accent2))`}} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "settings" && (
          <div className="animate-fadeIn" style={{maxWidth:600}}>
            <div className="dash-header"><div className="dash-greeting">Platform Settings</div><p className="dash-sub">Configure ServiceMe platform options.</p></div>
            {[
              {label:"Platform Name",val:"ServiceMe",type:"text"},
              {label:"Support Email",val:"support@serviceme.com.bd",type:"email"},
              {label:"Support Phone",val:"01700-000000",type:"text"},
              {label:"Commission Rate (%)",val:"12.5",type:"number"},
              {label:"Max Booking Advance (days)",val:"30",type:"number"},
            ].map((s,i) => (
              <div key={i} className="form-group" style={{marginBottom:16}}>
                <label className="form-label">{s.label}</label>
                <input className="form-input" type={s.type} defaultValue={s.val} />
              </div>
            ))}
            <button className="submit-btn" style={{marginTop:8}} onClick={() => showToast("✅ Settings saved!")}>Save Settings</button>
          </div>
        )}
      </main>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PAGE: Provider Panel
═══════════════════════════════════════════════════════════════ */
function ProviderPanel({ user, setPage, showToast }) {
  const [tab, setTab] = useState("overview");
  const [jobs, setJobs] = useState([
    { id:"#SM94900", customer:"Nadia Rahman",  service:"AC Service",  address:"House 12, Road 5, Dhanmondi",     date:"Dec 9, 2025", time:"10:00 AM", amount:800, urgent:false },
    { id:"#SM94901", customer:"Amir Hossain",  service:"AC Service",  address:"Apt 3B, Gulshan 1, Dhaka",        date:"Dec 9, 2025", time:"2:00 PM",  amount:700, urgent:true  },
    { id:"#SM94890", customer:"Ruma Begum",    service:"AC Service",  address:"House 88, Mirpur 10, Dhaka",       date:"Dec 10, 2025",time:"11:00 AM", amount:900, urgent:false },
  ]);
  const [accepted, setAccepted] = useState([]);

  const acceptJob = (id) => {
    const j = jobs.find(j=>j.id===id);
    setJobs(prev => prev.filter(j=>j.id!==id));
    setAccepted(prev => [...prev, {...j, status:"accepted"}]);
    showToast(`✅ Job ${id} accepted!`);
  };

  const sideItems = [
    ["📊","overview","Overview"],["🔔","jobs","Available Jobs"],["📅","schedule","My Schedule"],
    ["⭐","reviews","My Reviews"],["💰","earnings","Earnings"],["👤","profile","Profile"],
  ];

  return (
    <div className="dash-layout animate-fadeIn" style={{marginTop:70}}>
      <aside className="dash-sidebar">
        <div style={{padding:"0 12px 24px",borderBottom:"1px solid var(--card-border)",marginBottom:20}}>
          <div style={{display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:44,height:44,borderRadius:"50%",background:"linear-gradient(135deg,var(--gold),#f77f00)",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"var(--font-display)",fontWeight:800,fontSize:16,color:"#060912"}}>
              {user?.name?.[0]}
            </div>
            <div>
              <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:15,color:"var(--text)"}}>{user?.name}</div>
              <span className="role-badge role-provider">Provider</span>
            </div>
          </div>
          <div style={{marginTop:16,padding:"10px 14px",background:"rgba(16,185,129,0.08)",border:"1px solid rgba(16,185,129,0.15)",borderRadius:10}}>
            <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
              <span style={{fontSize:12,color:"var(--text3)"}}>Today's Target</span>
              <span style={{fontSize:12,fontWeight:700,color:"var(--success)"}}>3/5 jobs</span>
            </div>
            <div className="progress-bar"><div className="progress-fill" style={{width:"60%",background:"var(--success)"}} /></div>
          </div>
        </div>
        <div className="sidebar-section">
          <div className="sidebar-label">Provider Menu</div>
          {sideItems.map(([icon,id,label]) => (
            <button key={id} className={`sidebar-btn ${tab===id?"active":""}`} onClick={() => setTab(id)}>
              <span className="sidebar-icon">{icon}</span>{label}
              {id==="jobs" && jobs.length > 0 && <span className="sidebar-notif">{jobs.length}</span>}
            </button>
          ))}
        </div>
        <div style={{padding:"0 12px",marginTop:8}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",padding:"12px 16px",background:"rgba(0,229,195,0.06)",border:"1px solid rgba(0,229,195,0.15)",borderRadius:12}}>
            <div>
              <div style={{fontSize:12,color:"var(--text3)",marginBottom:2}}>Online Status</div>
              <div style={{fontSize:13,fontWeight:700,color:"var(--success)"}}>● Available</div>
            </div>
            <div style={{width:44,height:24,background:"var(--success)",borderRadius:100,cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"flex-end",padding:"0 4px"}} onClick={() => showToast("Status updated")}>
              <div style={{width:16,height:16,background:"#fff",borderRadius:"50%"}} />
            </div>
          </div>
        </div>
      </aside>

      <main className="dash-main">
        {tab === "overview" && (
          <div className="animate-fadeIn">
            <div className="dash-header">
              <div className="dash-greeting">Welcome, {user?.name?.split(" ")[0]} 🔧</div>
              <p className="dash-sub">Your performance dashboard for today.</p>
            </div>
            <div className="kpi-grid">
              {[
                {icon:"✅",val:"198",label:"Jobs Completed",trend:"↑ 8 this week",up:true},
                {icon:"⭐",val:"4.8",label:"Average Rating",trend:"Top 10% of providers",up:true},
                {icon:"💰",val:"৳1.2L",label:"Total Earned",trend:"৳18K this month",up:true},
                {icon:"🔔",val:`${jobs.length}`,label:"Pending Jobs",trend:"Awaiting your action",up:false},
              ].map((k,i) => (
                <div key={i} className="kpi-card animate-fadeUp" style={{animationDelay:`${i*0.1}s`}}>
                  <div className="kpi-card-bg">{k.icon}</div>
                  <div className="kpi-icon">{k.icon}</div>
                  <div className="kpi-val">{k.val}</div>
                  <div className="kpi-label">{k.label}</div>
                  <div className={`kpi-trend ${k.up?"up":"down"}`}>{k.trend}</div>
                </div>
              ))}
            </div>
            <div style={{background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:var_r,padding:24}}>
              <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:17,marginBottom:20,color:"var(--text)"}}>📊 Weekly Earnings</div>
              <div className="chart-bar-wrap">
                {[3200,4800,3600,5200,7800,6400,4200].map((val,i) => (
                  <div key={i} className="chart-bar-col">
                    <div className="chart-bar-val" style={{fontSize:9}}>৳{(val/1000).toFixed(1)}K</div>
                    <div className="chart-bar" style={{height:`${(val/7800)*100}%`,background:`linear-gradient(180deg,var(--gold),#f77f00)`}} />
                    <div className="chart-bar-label">{["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === "jobs" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">Available Jobs 🔔</div><p className="dash-sub">New service requests matching your skills.</p></div>
            {jobs.length === 0 ? (
              <div className="empty-state"><div className="empty-icon">🎉</div><p>No pending jobs! All caught up. Check back soon.</p></div>
            ) : (
              jobs.map((j,i) => (
                <div key={j.id} className={`job-card animate-fadeUp`} style={{animationDelay:`${i*0.1}s`}}>
                  {j.urgent && <div style={{position:"absolute" ,top:16,right:16,background:"rgba(239,68,68,0.15)",border:"1px solid rgba(239,68,68,0.3)",color:"var(--danger)",fontSize:11,fontWeight:700,padding:"3px 10px",borderRadius:100}}>🚨 URGENT</div>}
                  <div className="job-icon">❄️</div>
                  <div className="job-info">
                    <div className="job-title">{j.service} Service</div>
                    <div className="job-meta">👤 {j.customer} · 📅 {j.date} · ⏰ {j.time}</div>
                    <div className="job-meta">📍 {j.address}</div>
                    <div className="job-tags">
                      <span className="job-tag">{j.id}</span>
                      <span className="job-tag" style={{color:"var(--success)",background:"rgba(16,185,129,0.1)"}}>৳{j.amount}</span>
                    </div>
                  </div>
                  <div className="job-actions">
                    <button className="btn-accept" onClick={() => acceptJob(j.id)}>Accept</button>
                    <button className="btn-decline" onClick={() => { setJobs(prev=>prev.filter(jj=>jj.id!==j.id)); showToast("Job declined"); }}>Decline</button>
                  </div>
                </div>
              ))
            )}
            {accepted.length > 0 && (
              <>
                <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:17,color:"var(--text)",margin:"28px 0 16px"}}>✅ Accepted Jobs</div>
                {accepted.map((j,i) => (
                  <div key={i} className="job-card" style={{opacity:0.75,borderColor:"rgba(16,185,129,0.2)"}}>
                    <div className="job-icon">❄️</div>
                    <div className="job-info">
                      <div className="job-title">{j.service} — {j.customer}</div>
                      <div className="job-meta">📅 {j.date} · ⏰ {j.time} · 📍 {j.address}</div>
                      <div className="job-tags">
                        <span className="status-badge status-confirmed">Accepted</span>
                        <span className="job-tag" style={{color:"var(--success)"}}>৳{j.amount}</span>
                      </div>
                    </div>
                    <button className="btn-book" onClick={() => showToast("🎉 Job marked as completed!")} style={{flexShrink:0}}>Mark Done</button>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {tab === "schedule" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">My Schedule 📅</div><p className="dash-sub">Upcoming confirmed appointments.</p></div>
            {[
              {time:"10:00 AM",service:"AC Service",customer:"Nadia Rahman",address:"Dhanmondi",status:"confirmed"},
              {time:"2:00 PM", service:"AC Service",customer:"Amir Hossain",address:"Gulshan 1",status:"confirmed"},
            ].map((a,i) => (
              <div key={i} style={{display:"flex",gap:16,alignItems:"flex-start",marginBottom:16}}>
                <div style={{width:80,flexShrink:0,textAlign:"center"}}>
                  <div style={{fontFamily:"var(--font-display)",fontWeight:700,fontSize:14,color:"var(--accent)"}}>{a.time}</div>
                  <div style={{fontSize:11,color:"var(--text3)",marginTop:4}}>Dec 9</div>
                </div>
                <div style={{flex:1,background:"var(--card)",border:"1px solid var(--card-border)",borderLeft:"4px solid var(--accent)",borderRadius:"0 12px 12px 0",padding:"16px 20px"}}>
                  <div style={{fontWeight:700,fontSize:15,color:"var(--text)",marginBottom:4}}>{a.service}</div>
                  <div style={{fontSize:13,color:"var(--text2)"}}>👤 {a.customer} · 📍 {a.address}</div>
                  <div style={{marginTop:10}}><span className="status-badge status-confirmed">{a.status}</span></div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "earnings" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">My Earnings 💰</div><p className="dash-sub">Track your income and payouts.</p></div>
            <div className="kpi-grid" style={{gridTemplateColumns:"repeat(3,1fr)"}}>
              {[{icon:"💰",val:"৳18,400",label:"This Month"},{icon:"📊",val:"৳1.2L",label:"All Time"},{icon:"⏳",val:"৳5,600",label:"Pending Payout"}].map((k,i) => (
                <div key={i} className="kpi-card"><div className="kpi-icon">{k.icon}</div><div className="kpi-val">{k.val}</div><div className="kpi-label">{k.label}</div></div>
              ))}
            </div>
            <div className="data-table-wrap">
              <div className="table-header"><div className="table-title">Recent Payouts</div></div>
              <table className="tbl">
                <thead><tr><th>Job</th><th>Service</th><th>Date</th><th>Gross</th><th>Commission</th><th>Net</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    ["#SM94756","Plumbing","Dec 6","৳500","৳63","৳437","paid"],
                    ["#SM94698","AC Service","Nov 28","৳800","৳100","৳700","paid"],
                    ["#SM94411","Civil Work","Nov 10","৳1200","৳150","৳1050","paid"],
                  ].map(([id,svc,date,gross,comm,net,status],i) => (
                    <tr key={i}>
                      <td style={{color:"var(--accent)",fontWeight:700}}>{id}</td>
                      <td>{svc}</td>
                      <td style={{color:"var(--text3)"}}>{date}</td>
                      <td style={{color:"var(--text)"}}>{gross}</td>
                      <td style={{color:"var(--danger)"}}>{comm}</td>
                      <td style={{fontWeight:700,color:"var(--success)"}}>{net}</td>
                      <td><span className="status-badge status-done">{status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "reviews" && (
          <div className="animate-fadeIn">
            <div className="dash-header"><div className="dash-greeting">My Reviews ⭐</div><p className="dash-sub">Feedback from your customers.</p></div>
            <div style={{display:"flex",alignItems:"center",gap:40,background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:var_r,padding:28,marginBottom:24}}>
              <div style={{textAlign:"center",flexShrink:0}}>
                <div style={{fontFamily:"var(--font-display)",fontSize:56,fontWeight:900,color:"var(--gold)",lineHeight:1}}>4.8</div>
                <div style={{color:"var(--gold)",fontSize:18,margin:"6px 0"}}>★★★★★</div>
                <div style={{fontSize:12,color:"var(--text3)"}}>198 reviews</div>
              </div>
              <div style={{flex:1}}>
                {[[5,82],[4,12],[3,4],[2,1],[1,1]].map(([stars,pct]) => (
                  <div key={stars} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
                    <span style={{fontSize:12,color:"var(--text3)",width:12}}>{stars}</span>
                    <span style={{color:"var(--gold)",fontSize:12}}>★</span>
                    <div className="progress-bar" style={{flex:1,marginTop:0}}>
                      <div className="progress-fill" style={{width:`${pct}%`,background:"var(--gold)"}} />
                    </div>
                    <span style={{fontSize:12,color:"var(--text3)",width:30}}>{pct}%</span>
                  </div>
                ))}
              </div>
            </div>
            {REVIEWS.slice(0,3).map((r,i) => (
              <div key={i} className="review-card animate-fadeUp" style={{animationDelay:`${i*0.1}s`,marginBottom:16}}>
                <div className="review-stars">{"★".repeat(r.rating)}</div>
                <p className="review-text">{r.text}</p>
                <div className="review-author">
                  <div className="review-av">{r.avatar}</div>
                  <div>
                    <div className="review-name">{r.name}</div>
                    <div className="review-meta">{r.service} · {r.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "profile" && (
          <div className="animate-fadeIn" style={{maxWidth:580}}>
            <div className="dash-header"><div className="dash-greeting">My Profile 👤</div><p className="dash-sub">Update your professional information.</p></div>
            <div style={{background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:var_r,padding:32}}>
              {[["Full Name",user?.name,"text"],["Email",user?.email,"email"],["Phone","01700-000000","text"],["Service Type","AC Service","text"],["Coverage Area","Dhaka, Mirpur, Uttara","text"],["Hourly Rate (৳)","800","number"]].map(([label,val,type]) => (
                <div key={label} className="form-group" style={{marginBottom:16}}>
                  <label className="form-label">{label}</label>
                  <input className="form-input" type={type} defaultValue={val} />
                </div>
              ))}
              <div className="form-group" style={{marginBottom:20}}>
                <label className="form-label">About Me</label>
                <textarea className="form-textarea" defaultValue="10+ years experience in AC installation and maintenance. Certified technician with expertise in all major brands." />
              </div>
              <button className="submit-btn" onClick={() => showToast("✅ Profile updated!")}>Save Changes</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COMPONENT: Live Chat
═══════════════════════════════════════════════════════════════ */
function LiveChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { type:"bot", text:"👋 Hi there! I'm the ServiceMe support bot. How can I help you today?" },
    { type:"bot", text:"You can ask me about booking a service, pricing, or tracking your appointment!" },
  ]);
  const [input, setInput] = useState("");

  const botReplies = [
    "Great question! You can book any service by clicking 'Book Now' in the navigation.",
    "Our prices start from ৳350 for gardening and go up to ৳1,500 for interior design work.",
    "All our technicians are fully verified and background-checked for your safety.",
    "You can track your technician in real-time through your customer dashboard.",
    "We support bKash, Nagad, card payments, and cash — all at your convenience!",
    "For urgent issues, select 'Emergency' when booking and a technician will arrive in under 60 minutes.",
  ];

  const send = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { type:"user", text:input }]);
    setInput("");
    setTimeout(() => {
      setMessages(prev => [...prev, { type:"bot", text:botReplies[Math.floor(Math.random()*botReplies.length)] }]);
    }, 800);
  };

  return (
    <>
      <button className="chat-fab" onClick={() => setOpen(o => !o)} title="Live Support">
        {open ? "✕" : "💬"}
      </button>
      {open && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-avatar">🤖</div>
            <div>
              <div className="chat-name">ServiceMe Support</div>
              <div className="chat-status"><div className="chat-status-dot" />Online now</div>
            </div>
            <button className="chat-close" onClick={() => setOpen(false)}>✕</button>
          </div>
          <div className="chat-messages">
            {messages.map((m,i) => (
              <div key={i} className={`chat-msg chat-msg-${m.type}`}>
                <div className={`chat-bubble chat-bubble-${m.type}`}>{m.text}</div>
              </div>
            ))}
          </div>
          <div className="chat-input-wrap">
            <input className="chat-input" placeholder="Type a message..." value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key==="Enter" && send()} />
            <button className="chat-send" onClick={send}>➤</button>
          </div>
        </div>
      )}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COMPONENT: Notifications Panel
═══════════════════════════════════════════════════════════════ */
function NotifPanel({ onClose }) {
  const notifs = [
    { icon:"✅",text:"Your booking <strong>#SM94821</strong> is confirmed!",time:"2 hrs ago",unread:true },
    { icon:"🔧",text:"<strong>Karim Ahmed</strong> is on the way. ETA 12 min.",time:"Yesterday",unread:true },
    { icon:"⭐",text:"Don't forget to rate your recent Plumbing service.",time:"2 days ago",unread:true },
    { icon:"🎉",text:"New service available: <strong>Smart Home Setup</strong>!",time:"1 week ago",unread:false },
  ];
  return (
    <div className="notif-panel">
      <div className="notif-header">
        <div className="notif-title">Notifications</div>
        <button className="notif-clear" onClick={onClose}>Mark all read</button>
      </div>
      {notifs.map((n,i) => (
        <div key={i} className={`notif-item ${n.unread?"unread":""}`} onClick={onClose}>
          <div className="notif-icon">{n.icon}</div>
          <div className="notif-body">
            <div className="notif-text" dangerouslySetInnerHTML={{__html:n.text}} />
            <div className="notif-time">{n.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   COMPONENT: Footer
═══════════════════════════════════════════════════════════════ */
function Footer({ setPage }) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo" style={{marginBottom:0}}>
              <div className="nav-logo-icon">🔧</div>ServiceMe
            </div>
            <p>Bangladesh's most trusted on-demand home maintenance platform. Verified technicians, guaranteed results, 24/7 support.</p>
            <div style={{display:"flex",gap:8,marginTop:20}}>
              {["📱 App Store","▶ Google Play"].map(s => (
                <div key={s} style={{background:"var(--card)",border:"1px solid var(--card-border)",borderRadius:10,padding:"8px 14px",fontSize:12,fontWeight:600,color:"var(--text2)",cursor:"pointer"}}>{s}</div>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h5>Services</h5>
            {["Electrical","Plumbing","AC Service","Gardening","Civil Work","Deep Cleaning"].map(s => <a key={s} onClick={() => setPage("services")}>{s}</a>)}
          </div>
          <div className="footer-col">
            <h5>Company</h5>
            {["About Us","How It Works","Our Technicians","Careers","Blog","Press"].map(s => <a key={s}>{s}</a>)}
          </div>
          <div className="footer-col">
            <h5>Support</h5>
            <a>📞 01700-000000</a>
            <a>✉️ hello@serviceme.com.bd</a>
            <a>📍 Dhaka, Bangladesh</a>
            <a>Privacy Policy</a>
            <a>Terms of Service</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p className="footer-copy">© 2025 ServiceMe. Built by Green University CSE — Design Project I (CSE 308)</p>
          <div className="footer-social">
            {["📘","📷","🐦","▶"].map((s,i) => <div key={i} className="social-icon">{s}</div>)}
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════════ */
export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifOpen, setNotifOpen] = useState(false);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3500);
  };

  const noFooterPages = ["admin","provider","dashboard"];

  return (
    <div style={{minHeight:"100vh"}}>
      <style>{CSS}</style>
      <Navbar page={page} setPage={setPage} user={user} setUser={setUser} notifOpen={notifOpen} setNotifOpen={setNotifOpen} />

      {notifOpen && <NotifPanel onClose={() => setNotifOpen(false)} />}

      <div style={{paddingTop: ["admin","provider","dashboard"].includes(page) ? 0 : 70}}>
        {page === "home"     && <HomePage setPage={setPage} />}
        {page === "services" && <ServicesPage setPage={setPage} />}
        {page === "providers"&& <ProvidersPage setPage={setPage} />}
        {page === "booking"  && <BookingPage user={user} setPage={setPage} showToast={showToast} />}
        {page === "login"    && <AuthPage mode="login"    setPage={setPage} setUser={setUser} showToast={showToast} />}
        {page === "register" && <AuthPage mode="register" setPage={setPage} setUser={setUser} showToast={showToast} />}
        {page === "dashboard"&& user && <CustomerDashboard user={user} setPage={setPage} showToast={showToast} />}
        {page === "admin"    && user && <AdminPanel        user={user} setPage={setPage} showToast={showToast} />}
        {page === "provider" && user && <ProviderPanel     user={user} setPage={setPage} showToast={showToast} />}
        {(page === "dashboard" || page === "admin" || page === "provider") && !user && <AuthPage mode="login" setPage={setPage} setUser={setUser} showToast={showToast} />}
      </div>

      {!noFooterPages.includes(page) && <Footer setPage={setPage} />}

      <LiveChat />
      {toast && <div className="toast"><span className="toast-icon">✨</span>{toast}</div>}
    </div>
  );
}
