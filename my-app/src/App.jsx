import { useState, useEffect, useRef } from "react";

// ── Storage helpers ──────────────────────────────────────────────
const STORAGE_KEYS = {
  hero: "mua_hero",
  about: "mua_about",
  services: "mua_services",
  packages: "mua_packages",
  gallery: "mua_gallery",
  testimonials: "mua_testimonials",
  contact: "mua_contact",
};

const defaultData = {
  hero: {
    name: "Aisha Sharma",
    tagline: "Where Beauty Meets Art",
    subtitle: "Luxury Bridal & Occasion Makeup Artist · On-Location Services",
    cta: "Book Your Look",
    bg: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1400&q=80",
  },
  about: {
    title: "Hello, I'm Aisha",
    text: "With over 8 years of artistry, I believe every woman deserves to feel like the most beautiful version of herself on her most special day. I travel to you — bringing a luxury salon experience right to your doorstep. From delicate bridal looks to bold party glam, every face I touch is a canvas I treat with love.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    years: "8+",
    brides: "500+",
    events: "1200+",
  },
  services: [
    { id: 1, icon: "💍", title: "Bridal Makeup", desc: "Timeless, long-lasting bridal looks tailored to your skin tone and vision." },
    { id: 2, icon: "💫", title: "Engagement Glam", desc: "Radiant looks that photograph beautifully for your roka or engagement ceremony." },
    { id: 3, icon: "🌙", title: "Mehndi Makeup", desc: "Vibrant, colourful looks that complement your mehndi celebration perfectly." },
    { id: 4, icon: "🌼", title: "Haldi Makeup", desc: "Fresh, dewy, minimal looks that glow under the haldi ceremony light." },
    { id: 5, icon: "📸", title: "Pre-Wedding Shoot", desc: "Camera-ready looks with HD & airbrush techniques for flawless photos." },
    { id: 6, icon: "🍼", title: "Baby Shower", desc: "Soft, pastel-inspired looks for the mom-to-be on her special day." },
    { id: 7, icon: "✨", title: "Party Glam", desc: "Bold, glamorous looks for cocktail parties, receptions, and festive nights." },
    { id: 8, icon: "🎭", title: "Editorial / Shoot", desc: "High-fashion and concept-driven artistry for photoshoots and campaigns." },
  ],
  packages: [
    { id: 1, name: "Pearl", price: "₹4,999", tag: "", features: ["1 Makeup Look", "Party / Function", "HD Makeup", "On-Location", "1 hr session"] },
    { id: 2, name: "Gold", price: "₹9,999", tag: "Most Popular", features: ["2 Makeup Looks", "Bridal + Reception", "Airbrush Finish", "On-Location", "Touch-up Kit Included"] },
    { id: 3, name: "Diamond", price: "₹18,999", tag: "Luxury", features: ["Full Wedding Package", "All Ceremonies", "Airbrush + HD", "On-Location", "Hairstyling Included", "Assistant Artist"] },
  ],
  gallery: [
    { id: 1, url: "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80", tag: "Bridal" },
    { id: 2, url: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80", tag: "Party" },
    { id: 3, url: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=600&q=80", tag: "Engagement" },
    { id: 4, url: "https://images.unsplash.com/photo-1519415510236-718bdfcd89c8?w=600&q=80", tag: "Bridal" },
    { id: 5, url: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80", tag: "Mehndi" },
    { id: 6, url: "https://images.unsplash.com/photo-1500840216050-6ffa99d75160?w=600&q=80", tag: "Party" },
  ],
  testimonials: [
    { id: 1, name: "Priya Mehta", event: "Bridal Makeup", text: "Aisha made me feel like an absolute queen on my wedding day. The makeup lasted 14 hours and looked perfect in every photo!", stars: 5 },
    { id: 2, name: "Riya Kapoor", event: "Pre-Wedding Shoot", text: "I've never felt so confident in front of a camera. Her airbrush technique is absolutely flawless. Highly recommend!", stars: 5 },
    { id: 3, name: "Sneha Joshi", event: "Engagement Glam", text: "She understood my vision better than I did. The look was elegant, modern, and so ME. Thank you Aisha!", stars: 5 },
  ],
  contact: {
    phone: "+91 98765 43210",
    email: "aisha@beautybyaisha.com",
    instagram: "@beautybyaisha",
    whatsapp: "+919876543210",
    city: "Mumbai, Maharashtra",
  },
};

async function storageGet(key) {
  try { const res = await window.storage.get(key); return res ? JSON.parse(res.value) : null; }
  catch { return null; }
}
async function storageSet(key, value) {
  try { await window.storage.set(key, JSON.stringify(value)); } catch (e) { console.error(e); }
}

// ── Global Styles ────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
    :root{
      --pink:#f4c2c2;--pink-light:#fdf0f0;--pink-mid:#e8a0a0;
      --gold:#c9a96e;--gold-light:#e8d5b0;--gold-dark:#a07840;
      --nude:#e8d5c4;--nude-light:#faf5f0;
      --white:#ffffff;--text-dark:#2c1a1a;--text-mid:#5a3a3a;--text-light:#8a6a6a;
      --border:#f0ddd0;
      --shadow:0 4px 30px rgba(180,100,100,0.08);
      --shadow-hover:0 12px 40px rgba(180,100,100,0.18);
      --radius:16px;
      --font-display:'Cormorant Garamond',serif;
      --font-body:'Jost',sans-serif;
    }
    html{scroll-behavior:smooth;}
    body{font-family:var(--font-body);color:var(--text-dark);background:var(--white);-webkit-font-smoothing:antialiased;overflow-x:hidden;}
    img{max-width:100%;display:block;}
    ::-webkit-scrollbar{width:4px;}
    ::-webkit-scrollbar-track{background:var(--nude-light);}
    ::-webkit-scrollbar-thumb{background:var(--pink-mid);border-radius:4px;}
    @keyframes fadeUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes float{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
    @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
    .section{padding:80px 20px;}
    @media(max-width:600px){.section{padding:56px 16px;}}
    .container{max-width:1100px;margin:0 auto;}
    .section-label{font-family:var(--font-body);font-size:11px;font-weight:600;letter-spacing:3px;text-transform:uppercase;color:var(--gold);margin-bottom:10px;}
    .section-title{font-family:var(--font-display);font-size:clamp(30px,6vw,52px);font-weight:400;color:var(--text-dark);line-height:1.15;margin-bottom:16px;}
    .section-sub{font-size:15px;color:var(--text-light);line-height:1.7;max-width:520px;}
    .divider{display:flex;align-items:center;gap:12px;margin:14px 0 32px;}
    .divider-line{flex:1;max-width:60px;height:1px;background:var(--gold-light);}
    .divider-diamond{width:6px;height:6px;background:var(--gold);transform:rotate(45deg);}
    .btn-primary{display:inline-flex;align-items:center;gap:8px;background:linear-gradient(135deg,var(--gold) 0%,var(--gold-dark) 100%);color:white;border:none;outline:none;padding:14px 32px;border-radius:50px;font-family:var(--font-body);font-size:14px;font-weight:500;letter-spacing:1px;cursor:pointer;transition:all 0.3s ease;text-decoration:none;box-shadow:0 4px 20px rgba(160,120,64,0.3);}
    .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(160,120,64,0.4);}
    .btn-outline{display:inline-flex;align-items:center;gap:8px;background:transparent;color:var(--gold-dark);border:1.5px solid var(--gold);padding:12px 28px;border-radius:50px;font-family:var(--font-body);font-size:14px;font-weight:500;letter-spacing:1px;cursor:pointer;transition:all 0.3s ease;}
    .btn-outline:hover{background:var(--gold);color:white;}
    .admin-input{width:100%;border:1.5px solid var(--border);border-radius:10px;padding:10px 14px;font-family:var(--font-body);font-size:14px;color:var(--text-dark);background:var(--white);outline:none;transition:border 0.2s;}
    .admin-input:focus{border-color:var(--gold);}
    .admin-textarea{width:100%;border:1.5px solid var(--border);border-radius:10px;padding:10px 14px;font-family:var(--font-body);font-size:14px;color:var(--text-dark);background:var(--white);outline:none;resize:vertical;min-height:90px;transition:border 0.2s;}
    .admin-textarea:focus{border-color:var(--gold);}
    .admin-label{font-size:12px;font-weight:600;letter-spacing:1px;color:var(--text-mid);text-transform:uppercase;margin-bottom:6px;display:block;}
    .admin-card{background:white;border:1.5px solid var(--border);border-radius:var(--radius);padding:20px;margin-bottom:16px;}
    .admin-save-btn{background:linear-gradient(135deg,var(--gold),var(--gold-dark));color:white;border:none;padding:10px 24px;border-radius:50px;font-family:var(--font-body);font-size:13px;font-weight:500;cursor:pointer;transition:all 0.2s;}
    .admin-save-btn:hover{opacity:0.9;transform:translateY(-1px);}
    .admin-delete-btn{background:#fff0f0;color:#c0392b;border:1px solid #f5c6c6;padding:7px 16px;border-radius:50px;font-size:12px;cursor:pointer;font-family:var(--font-body);}
    .admin-add-btn{background:var(--pink-light);color:var(--gold-dark);border:1.5px dashed var(--gold-light);padding:12px 24px;border-radius:var(--radius);font-size:14px;cursor:pointer;font-family:var(--font-body);width:100%;margin-top:8px;transition:all 0.2s;}
    .admin-add-btn:hover{background:var(--gold-light);}
  `}</style>
);

// ── Navbar ───────────────────────────────────────────────────────
function Navbar({ onAdminClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const links = ["About","Services","Gallery","Packages","Testimonials","Contact"];
  const scrollTo = (id) => { document.getElementById(id.toLowerCase())?.scrollIntoView({behavior:"smooth"}); setMenuOpen(false); };
  return (
    <>
      <style>{`
        .navbar{position:fixed;top:0;left:0;right:0;z-index:999;transition:all 0.4s ease;padding:16px 20px;}
        .navbar.scrolled{background:rgba(255,255,255,0.95);backdrop-filter:blur(12px);box-shadow:0 2px 20px rgba(180,100,100,0.08);padding:10px 20px;}
        .nav-inner{max-width:1100px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;}
        .nav-logo{font-family:var(--font-display);font-size:22px;font-weight:500;color:white;transition:color 0.3s;cursor:pointer;}
        .navbar.scrolled .nav-logo{color:var(--text-dark);}
        .nav-links{display:flex;gap:24px;list-style:none;}
        .nav-links a{font-size:12px;font-weight:500;letter-spacing:1.5px;text-transform:uppercase;color:rgba(255,255,255,0.85);cursor:pointer;text-decoration:none;transition:color 0.2s;}
        .navbar.scrolled .nav-links a{color:var(--text-mid);}
        .nav-links a:hover{color:var(--gold)!important;}
        .nav-admin{font-size:11px;padding:8px 16px;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.4);color:white;border-radius:50px;cursor:pointer;font-family:var(--font-body);font-weight:500;letter-spacing:1px;text-transform:uppercase;transition:all 0.2s;}
        .navbar.scrolled .nav-admin{background:var(--gold-light);border-color:var(--gold);color:var(--gold-dark);}
        .hamburger{display:none;flex-direction:column;gap:5px;cursor:pointer;padding:4px;background:none;border:none;}
        .hamburger span{width:22px;height:2px;border-radius:2px;background:white;transition:all 0.3s;display:block;}
        .navbar.scrolled .hamburger span{background:var(--text-dark);}
        .mobile-menu{position:fixed;inset:0;background:rgba(255,245,245,0.98);backdrop-filter:blur(20px);z-index:998;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;animation:fadeIn 0.25s ease;}
        .mobile-menu a{font-family:var(--font-display);font-size:30px;font-weight:400;color:var(--text-dark);cursor:pointer;text-decoration:none;letter-spacing:1px;transition:color 0.2s;}
        .mobile-menu a:hover{color:var(--gold);}
        .mobile-close{position:absolute;top:24px;right:24px;font-size:26px;background:none;border:none;cursor:pointer;color:var(--text-dark);}
        @media(max-width:768px){.nav-links,.nav-admin-d{display:none!important;}.hamburger{display:flex;}}
      `}</style>
      <nav className={`navbar${scrolled?" scrolled":""}`}>
        <div className="nav-inner">
          <div className="nav-logo" onClick={()=>window.scrollTo({top:0,behavior:"smooth"})}>Beauty by Aisha</div>
          <ul className="nav-links">{links.map(l=><li key={l}><a onClick={()=>scrollTo(l)}>{l}</a></li>)}</ul>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <button className="nav-admin nav-admin-d" onClick={onAdminClick}>Admin</button>
            <button className="hamburger" onClick={()=>setMenuOpen(true)}><span/><span/><span/></button>
          </div>
        </div>
      </nav>
      {menuOpen&&(
        <div className="mobile-menu">
          <button className="mobile-close" onClick={()=>setMenuOpen(false)}>✕</button>
          {links.map(l=><a key={l} onClick={()=>scrollTo(l)}>{l}</a>)}
          <button className="btn-primary" onClick={()=>{onAdminClick();setMenuOpen(false);}}>Admin Panel</button>
        </div>
      )}
    </>
  );
}

// ── Hero ─────────────────────────────────────────────────────────
function Hero({data}) {
  return (
    <>
      <style>{`
        .hero{min-height:100svh;position:relative;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;}
        .hero-bg{position:absolute;inset:0;background-size:cover;background-position:center;filter:brightness(0.42);transform:scale(1.06);animation:float 14s ease-in-out infinite;}
        .hero-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(60,20,20,0.15) 0%,rgba(150,60,60,0.1) 50%,rgba(30,5,5,0.55) 100%);}
        .hero-content{position:relative;z-index:2;padding:100px 24px 80px;animation:fadeUp 1s ease both;}
        .hero-badge{display:inline-block;font-size:10px;letter-spacing:3px;text-transform:uppercase;color:var(--gold-light);font-weight:500;border:1px solid rgba(201,169,110,0.4);padding:7px 18px;border-radius:50px;margin-bottom:24px;backdrop-filter:blur(4px);background:rgba(255,255,255,0.05);}
        .hero-name{font-family:var(--font-display);font-size:clamp(42px,11vw,96px);font-weight:300;color:white;line-height:1.05;margin-bottom:8px;letter-spacing:-1px;}
        .hero-tagline{font-family:var(--font-display);font-size:clamp(18px,4.5vw,36px);font-style:italic;color:var(--gold-light);margin-bottom:14px;font-weight:300;}
        .hero-sub{font-size:clamp(12px,2.5vw,14px);color:rgba(255,255,255,0.65);letter-spacing:1.5px;margin-bottom:40px;font-weight:300;}
        .hero-btns{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;}
        .hero-scroll{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);z-index:2;display:flex;flex-direction:column;align-items:center;gap:6px;color:rgba(255,255,255,0.45);font-size:9px;letter-spacing:2px;text-transform:uppercase;animation:float 2.5s ease-in-out infinite;}
        .hero-scroll-line{width:1px;height:36px;background:rgba(255,255,255,0.25);}
      `}</style>
      <section className="hero" id="hero">
        <div className="hero-bg" style={{backgroundImage:`url(${data.bg})`}}/>
        <div className="hero-overlay"/>
        <div className="hero-content">
          <div className="hero-badge">✦ Luxury On-Location Artistry ✦</div>
          <h1 className="hero-name">{data.name}</h1>
          <p className="hero-tagline">"{data.tagline}"</p>
          <p className="hero-sub">{data.subtitle}</p>
          <div className="hero-btns">
            <button className="btn-primary" onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>{data.cta} ✦</button>
            <button className="btn-outline" style={{color:"white",borderColor:"rgba(255,255,255,0.4)"}} onClick={()=>document.getElementById("gallery")?.scrollIntoView({behavior:"smooth"})}>View Work</button>
          </div>
        </div>
        <div className="hero-scroll"><div className="hero-scroll-line"/>scroll</div>
      </section>
    </>
  );
}

// ── About ────────────────────────────────────────────────────────
function About({data}) {
  return (
    <>
      <style>{`
        .about-grid{display:grid;grid-template-columns:1fr 1fr;gap:60px;align-items:center;}
        @media(max-width:768px){.about-grid{grid-template-columns:1fr;gap:32px;}.about-img-col{order:-1;}}
        .about-img{width:100%;aspect-ratio:3/4;object-fit:cover;border-radius:20px;box-shadow:var(--shadow-hover);}
        .about-img-wrap{position:relative;}
        .about-badge{position:absolute;bottom:-16px;right:12px;background:white;border-radius:14px;padding:14px 18px;box-shadow:var(--shadow-hover);text-align:center;}
        .about-badge-num{font-family:var(--font-display);font-size:24px;font-weight:500;color:var(--gold);display:block;}
        .about-badge-lbl{font-size:10px;color:var(--text-light);letter-spacing:1px;}
        .about-stats{display:flex;gap:16px;margin-top:32px;flex-wrap:wrap;}
        .about-stat{text-align:center;background:var(--nude-light);border-radius:14px;padding:14px 18px;flex:1;min-width:70px;}
        .about-stat-num{font-family:var(--font-display);font-size:26px;font-weight:500;color:var(--gold-dark);}
        .about-stat-lbl{font-size:10px;color:var(--text-light);letter-spacing:1px;margin-top:3px;}
        .about-quote{font-family:var(--font-display);font-size:17px;font-style:italic;color:var(--pink-mid);margin:18px 0;border-left:3px solid var(--gold-light);padding-left:16px;line-height:1.6;}
      `}</style>
      <section className="section" id="about" style={{background:"var(--nude-light)"}}>
        <div className="container">
          <div className="about-grid">
            <div className="about-img-col about-img-wrap">
              <img src={data.image} alt="Makeup Artist" className="about-img"/>
              <div className="about-badge">
                <span className="about-badge-num">✦</span>
                <span className="about-badge-lbl">On-Location</span>
              </div>
            </div>
            <div>
              <p className="section-label">About Me</p>
              <h2 className="section-title">{data.title}</h2>
              <div className="divider"><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
              <p className="about-quote">"Your beauty is my canvas, your confidence is my masterpiece."</p>
              <p style={{fontSize:15,color:"var(--text-mid)",lineHeight:1.8}}>{data.text}</p>
              <div className="about-stats">
                <div className="about-stat"><div className="about-stat-num">{data.years}</div><div className="about-stat-lbl">Years Exp.</div></div>
                <div className="about-stat"><div className="about-stat-num">{data.brides}</div><div className="about-stat-lbl">Happy Brides</div></div>
                <div className="about-stat"><div className="about-stat-num">{data.events}</div><div className="about-stat-lbl">Events Done</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ── Services ─────────────────────────────────────────────────────
function Services({data}) {
  return (
    <>
      <style>{`
        .services-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:18px;margin-top:44px;}
        @media(max-width:480px){.services-grid{grid-template-columns:1fr 1fr;gap:10px;}}
        .svc-card{background:white;border:1.5px solid var(--border);border-radius:20px;padding:26px 20px;transition:all 0.3s ease;position:relative;overflow:hidden;}
        .svc-card::before{content:'';position:absolute;inset:0;background:linear-gradient(135deg,var(--pink-light) 0%,transparent 60%);opacity:0;transition:opacity 0.3s;}
        .svc-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-hover);border-color:var(--pink);}
        .svc-card:hover::before{opacity:1;}
        .svc-icon{font-size:30px;margin-bottom:12px;}
        .svc-title{font-family:var(--font-display);font-size:19px;font-weight:500;color:var(--text-dark);margin-bottom:7px;}
        .svc-desc{font-size:13px;color:var(--text-light);line-height:1.7;}
        @media(max-width:480px){.svc-card{padding:18px 14px;}.svc-icon{font-size:24px;}.svc-title{font-size:15px;}.svc-desc{font-size:11px;}}
      `}</style>
      <section className="section" id="services">
        <div className="container" style={{textAlign:"center"}}>
          <p className="section-label">What I Offer</p>
          <h2 className="section-title">Services</h2>
          <div className="divider" style={{justifyContent:"center"}}><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
          <p className="section-sub" style={{margin:"0 auto"}}>Every occasion deserves a unique look. I specialise in creating personalised makeup experiences that celebrate who you are.</p>
          <div className="services-grid">
            {data.map(s=>(
              <div key={s.id} className="svc-card">
                <div className="svc-icon">{s.icon}</div>
                <div className="svc-title">{s.title}</div>
                <div className="svc-desc">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ── Gallery ──────────────────────────────────────────────────────
function Gallery({data}) {
  const tags = ["All",...Array.from(new Set(data.map(g=>g.tag)))];
  const [active,setActive] = useState("All");
  const [lightbox,setLightbox] = useState(null);
  const filtered = active==="All"?data:data.filter(g=>g.tag===active);
  return (
    <>
      <style>{`
        .gal-filters{display:flex;gap:8px;flex-wrap:wrap;justify-content:center;margin:36px 0 28px;}
        .gal-filter{padding:8px 18px;border-radius:50px;border:1.5px solid var(--border);background:white;color:var(--text-light);font-size:12px;cursor:pointer;font-family:var(--font-body);transition:all 0.2s;font-weight:500;}
        .gal-filter.active{background:var(--gold);border-color:var(--gold);color:white;}
        .gal-filter:hover:not(.active){border-color:var(--gold);color:var(--gold);}
        .gal-grid{columns:3;column-gap:10px;}
        @media(max-width:600px){.gal-grid{columns:2;column-gap:8px;}}
        .gal-item{break-inside:avoid;margin-bottom:10px;border-radius:12px;overflow:hidden;cursor:pointer;position:relative;}
        @media(max-width:600px){.gal-item{border-radius:8px;margin-bottom:8px;}}
        .gal-item img{width:100%;display:block;transition:transform 0.4s ease;}
        .gal-item:hover img{transform:scale(1.04);}
        .gal-overlay{position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(40,10,10,0.6) 100%);opacity:0;transition:opacity 0.3s;display:flex;align-items:flex-end;padding:12px;}
        .gal-item:hover .gal-overlay{opacity:1;}
        .gal-tag{font-size:10px;letter-spacing:2px;text-transform:uppercase;color:white;font-weight:500;}
        .lightbox{position:fixed;inset:0;z-index:9999;background:rgba(20,5,5,0.95);display:flex;align-items:center;justify-content:center;padding:20px;animation:fadeIn 0.2s ease;}
        .lightbox img{max-height:90vh;max-width:90vw;border-radius:12px;object-fit:contain;}
        .lightbox-close{position:absolute;top:20px;right:20px;color:white;font-size:30px;cursor:pointer;background:none;border:none;line-height:1;}
      `}</style>
      <section className="section" id="gallery" style={{background:"var(--nude-light)"}}>
        <div className="container" style={{textAlign:"center"}}>
          <p className="section-label">Portfolio</p>
          <h2 className="section-title">My Work</h2>
          <div className="divider" style={{justifyContent:"center"}}><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
          <div className="gal-filters">
            {tags.map(t=><button key={t} className={`gal-filter${active===t?" active":""}`} onClick={()=>setActive(t)}>{t}</button>)}
          </div>
          <div className="gal-grid">
            {filtered.map(g=>(
              <div key={g.id} className="gal-item" onClick={()=>setLightbox(g)}>
                <img src={g.url} alt={g.tag} loading="lazy"/>
                <div className="gal-overlay"><span className="gal-tag">{g.tag}</span></div>
              </div>
            ))}
          </div>
        </div>
        {lightbox&&(
          <div className="lightbox" onClick={()=>setLightbox(null)}>
            <button className="lightbox-close">✕</button>
            <img src={lightbox.url} alt={lightbox.tag}/>
          </div>
        )}
      </section>
    </>
  );
}

// ── Packages ─────────────────────────────────────────────────────
function Packages({data}) {
  return (
    <>
      <style>{`
        .pkg-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:22px;margin-top:44px;}
        @media(max-width:480px){.pkg-grid{grid-template-columns:1fr;}}
        .pkg-card{background:white;border:1.5px solid var(--border);border-radius:24px;padding:34px 26px;position:relative;transition:all 0.3s ease;text-align:center;}
        .pkg-card.pop{border-color:var(--gold);background:linear-gradient(160deg,#fff9f0 0%,#fff 100%);box-shadow:0 8px 40px rgba(201,169,110,0.2);}
        .pkg-card:hover{transform:translateY(-5px);box-shadow:var(--shadow-hover);}
        .pkg-badge{position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,var(--gold),var(--gold-dark));color:white;font-size:10px;font-weight:600;letter-spacing:2px;text-transform:uppercase;padding:5px 16px;border-radius:50px;white-space:nowrap;}
        .pkg-name{font-family:var(--font-display);font-size:26px;font-weight:400;color:var(--text-dark);margin-bottom:6px;}
        .pkg-price{font-family:var(--font-display);font-size:38px;font-weight:500;color:var(--gold-dark);margin-bottom:22px;}
        .pkg-features{list-style:none;margin-bottom:26px;}
        .pkg-features li{font-size:13px;color:var(--text-mid);padding:8px 0;border-bottom:1px solid var(--border);display:flex;align-items:center;gap:8px;text-align:left;}
        .pkg-features li::before{content:"✦";color:var(--gold);font-size:9px;flex-shrink:0;}
      `}</style>
      <section className="section" id="packages">
        <div className="container" style={{textAlign:"center"}}>
          <p className="section-label">Investment</p>
          <h2 className="section-title">Packages</h2>
          <div className="divider" style={{justifyContent:"center"}}><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
          <p className="section-sub" style={{margin:"0 auto"}}>Transparent pricing because you deserve to know exactly what you're investing in.</p>
          <div className="pkg-grid">
            {data.map(p=>(
              <div key={p.id} className={`pkg-card${p.tag==="Most Popular"?" pop":""}`}>
                {p.tag&&<div className="pkg-badge">{p.tag}</div>}
                <div className="pkg-name">{p.name}</div>
                <div className="pkg-price">{p.price}</div>
                <ul className="pkg-features">{p.features.map((f,i)=><li key={i}>{f}</li>)}</ul>
                <button className="btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={()=>document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})}>Book Now</button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// ── Testimonials ─────────────────────────────────────────────────
function Testimonials({data}) {
  const [idx,setIdx] = useState(0);
  useEffect(()=>{
    const t = setInterval(()=>setIdx(i=>(i+1)%data.length),4500);
    return ()=>clearInterval(t);
  },[data.length]);
  const t = data[idx]||data[0];
  return (
    <>
      <style>{`
        .testi-bg{background:linear-gradient(160deg,var(--pink-light) 0%,var(--nude-light) 100%);}
        .testi-card{background:white;border-radius:24px;padding:44px 36px;max-width:660px;margin:44px auto 0;text-align:center;box-shadow:var(--shadow-hover);}
        @media(max-width:480px){.testi-card{padding:32px 22px;}}
        .testi-q{font-family:var(--font-display);font-size:72px;color:var(--pink);line-height:0.4;margin-bottom:18px;display:block;}
        .testi-text{font-family:var(--font-display);font-size:clamp(16px,3vw,20px);font-style:italic;color:var(--text-mid);line-height:1.7;margin-bottom:22px;}
        .testi-stars{color:var(--gold);font-size:16px;margin-bottom:14px;letter-spacing:3px;}
        .testi-name{font-size:13px;font-weight:600;color:var(--text-dark);letter-spacing:1px;text-transform:uppercase;}
        .testi-event{font-size:11px;color:var(--text-light);margin-top:4px;}
        .testi-dots{display:flex;gap:8px;justify-content:center;margin-top:28px;}
        .testi-dot{width:7px;height:7px;border-radius:50%;background:var(--border);cursor:pointer;transition:all 0.2s;}
        .testi-dot.on{background:var(--gold);transform:scale(1.4);}
      `}</style>
      <section className="section testi-bg" id="testimonials">
        <div className="container" style={{textAlign:"center"}}>
          <p className="section-label">Love Stories</p>
          <h2 className="section-title">What Brides Say</h2>
          <div className="divider" style={{justifyContent:"center"}}><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
          <div className="testi-card" key={idx} style={{animation:"fadeIn 0.4s ease"}}>
            <span className="testi-q">"</span>
            <p className="testi-text">{t.text}</p>
            <div className="testi-stars">{"★".repeat(t.stars)}</div>
            <div className="testi-name">{t.name}</div>
            <div className="testi-event">{t.event}</div>
          </div>
          <div className="testi-dots">
            {data.map((_,i)=><div key={i} className={`testi-dot${i===idx?" on":""}`} onClick={()=>setIdx(i)}/>)}
          </div>
        </div>
      </section>
    </>
  );
}

// ── Contact ──────────────────────────────────────────────────────
function Contact({data}) {
  const [form,setForm] = useState({name:"",event:"",date:"",msg:""});
  const [sent,setSent] = useState(false);
  const submit = () => {
    if(!form.name||!form.event) return;
    setSent(true); setForm({name:"",event:"",date:"",msg:""});
    setTimeout(()=>setSent(false),4000);
  };
  return (
    <>
      <style>{`
        .contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:56px;align-items:start;}
        @media(max-width:768px){.contact-grid{grid-template-columns:1fr;gap:36px;}}
        .cinfo-item{display:flex;align-items:flex-start;gap:14px;margin-bottom:22px;}
        .cinfo-icon{width:42px;height:42px;border-radius:12px;background:var(--pink-light);display:flex;align-items:center;justify-content:center;font-size:18px;flex-shrink:0;}
        .cinfo-label{font-size:10px;letter-spacing:1.5px;text-transform:uppercase;color:var(--text-light);}
        .cinfo-val{font-size:14px;color:var(--text-dark);font-weight:500;margin-top:3px;}
        .cform{background:white;border-radius:22px;padding:32px 28px;box-shadow:var(--shadow);border:1.5px solid var(--border);}
        @media(max-width:480px){.cform{padding:22px 18px;}}
        .form-row{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
        @media(max-width:480px){.form-row{grid-template-columns:1fr;}}
        .form-field{margin-bottom:16px;}
        .form-lbl{font-size:11px;font-weight:600;letter-spacing:1px;color:var(--text-mid);text-transform:uppercase;margin-bottom:6px;display:block;}
        .form-inp{width:100%;border:1.5px solid var(--border);border-radius:12px;padding:11px 15px;font-family:var(--font-body);font-size:14px;color:var(--text-dark);background:var(--nude-light);outline:none;transition:border 0.2s;}
        .form-inp:focus{border-color:var(--gold);background:white;}
        .form-sel{width:100%;border:1.5px solid var(--border);border-radius:12px;padding:11px 15px;font-family:var(--font-body);font-size:14px;color:var(--text-dark);background:var(--nude-light);outline:none;appearance:none;}
        .form-sel:focus{border-color:var(--gold);background:white;}
        .success{background:#f0faf4;border:1px solid #a8dfbe;color:#2d7a4f;border-radius:12px;padding:12px 16px;font-size:13px;text-align:center;margin-top:14px;animation:fadeUp 0.3s ease;}
        .wa-btn{display:flex;align-items:center;gap:10px;background:#25D366;color:white;border:none;padding:13px 24px;border-radius:50px;font-family:var(--font-body);font-size:13px;font-weight:500;cursor:pointer;width:100%;justify-content:center;transition:all 0.2s;margin-top:14px;}
        .wa-btn:hover{background:#1ebe59;transform:translateY(-2px);}
      `}</style>
      <section className="section" id="contact" style={{background:"var(--nude-light)"}}>
        <div className="container">
          <div style={{textAlign:"center",marginBottom:44}}>
            <p className="section-label">Get In Touch</p>
            <h2 className="section-title">Book Your Look</h2>
            <div className="divider" style={{justifyContent:"center"}}><div className="divider-line"/><div className="divider-diamond"/><div className="divider-line"/></div>
            <p className="section-sub" style={{margin:"0 auto"}}>Ready to look and feel your absolute best? Let's create magic together.</p>
          </div>
          <div className="contact-grid">
            <div>
              {[{icon:"📞",label:"Phone",val:data.phone},{icon:"📧",label:"Email",val:data.email},{icon:"📍",label:"Location",val:data.city},{icon:"📸",label:"Instagram",val:data.instagram}].map(i=>(
                <div key={i.label} className="cinfo-item">
                  <div className="cinfo-icon">{i.icon}</div>
                  <div><div className="cinfo-label">{i.label}</div><div className="cinfo-val">{i.val}</div></div>
                </div>
              ))}
              <button className="wa-btn" onClick={()=>window.open(`https://wa.me/${data.whatsapp.replace(/\D/g,"")}`)}>💬 Chat on WhatsApp</button>
            </div>
            <div className="cform">
              <h3 style={{fontFamily:"var(--font-display)",fontSize:22,marginBottom:22,color:"var(--text-dark)"}}>Enquiry Form</h3>
              <div className="form-row">
                <div className="form-field"><label className="form-lbl">Your Name</label><input className="form-inp" placeholder="Priya Mehta" value={form.name} onChange={e=>setForm({...form,name:e.target.value})}/></div>
                <div className="form-field"><label className="form-lbl">Event Date</label><input className="form-inp" type="date" value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></div>
              </div>
              <div className="form-field">
                <label className="form-lbl">Event Type</label>
                <select className="form-sel" value={form.event} onChange={e=>setForm({...form,event:e.target.value})}>
                  <option value="">Select occasion...</option>
                  {["Bridal Makeup","Engagement","Mehndi","Haldi","Pre-Wedding Shoot","Baby Shower","Party Glam","Other"].map(o=><option key={o} value={o}>{o}</option>)}
                </select>
              </div>
              <div className="form-field"><label className="form-lbl">Message</label><textarea className="form-inp" rows={4} placeholder="Tell me about your dream look..." value={form.msg} onChange={e=>setForm({...form,msg:e.target.value})} style={{resize:"vertical"}}/></div>
              <button className="btn-primary" style={{width:"100%",justifyContent:"center"}} onClick={submit}>Send Enquiry ✦</button>
              {sent&&<div className="success">✓ Thank you! I'll get back to you within 24 hours 💕</div>}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// ── Footer ───────────────────────────────────────────────────────
function Footer({heroData,contactData}) {
  return (
    <>
      <style>{`
        .footer{background:var(--text-dark);color:rgba(255,255,255,0.55);text-align:center;padding:48px 20px;}
        .footer-logo{font-family:var(--font-display);font-size:30px;color:white;margin-bottom:6px;}
        .footer-tagline{font-family:var(--font-display);font-style:italic;font-size:15px;color:var(--gold-light);margin-bottom:26px;}
        .footer-links{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin-bottom:28px;}
        .footer-links a{font-size:11px;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.45);cursor:pointer;text-decoration:none;transition:color 0.2s;}
        .footer-links a:hover{color:var(--gold-light);}
        .footer-socials{display:flex;gap:12px;justify-content:center;margin-bottom:28px;}
        .footer-social{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;font-size:16px;cursor:pointer;transition:all 0.2s;background:rgba(255,255,255,0.04);}
        .footer-social:hover{border-color:var(--gold);background:rgba(201,169,110,0.15);}
        .footer-div{width:50px;height:1px;background:rgba(255,255,255,0.1);margin:0 auto 28px;}
        .footer-copy{font-size:11px;}
      `}</style>
      <footer className="footer">
        <div className="footer-logo">{heroData?.name||"Beauty by Aisha"}</div>
        <div className="footer-tagline">"{heroData?.tagline||"Where Beauty Meets Art"}"</div>
        <div className="footer-div"/>
        <div className="footer-links">
          {["About","Services","Gallery","Packages","Contact"].map(l=><a key={l} onClick={()=>document.getElementById(l.toLowerCase())?.scrollIntoView({behavior:"smooth"})}>{l}</a>)}
        </div>
        <div className="footer-socials">
          <div className="footer-social" title="Instagram">📸</div>
          <div className="footer-social" title="WhatsApp" onClick={()=>window.open(`https://wa.me/${(contactData?.whatsapp||"").replace(/\D/g,"")}`)}>💬</div>
          <div className="footer-social" title="Email">📧</div>
        </div>
        <div className="footer-copy">© {new Date().getFullYear()} {heroData?.name||"Beauty by Aisha"} · All Rights Reserved · Made with 💕</div>
      </footer>
    </>
  );
}

// ── Admin Login ──────────────────────────────────────────────────
const ADMIN_USER = "aisha";
const ADMIN_PASS = "beauty2024";

function AdminLogin({onLogin}) {
  const [u,setU] = useState(""); const [p,setP] = useState(""); const [err,setErr] = useState(false);
  const submit = () => { if(u===ADMIN_USER&&p===ADMIN_PASS) onLogin(); else setErr(true); };
  return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--nude-light)",padding:20}}>
      <div style={{background:"white",border:"1.5px solid var(--border)",borderRadius:24,padding:"44px 36px",width:"100%",maxWidth:380,textAlign:"center",boxShadow:"var(--shadow-hover)"}}>
        <div style={{fontSize:40,marginBottom:10}}>💄</div>
        <h2 style={{fontFamily:"var(--font-display)",fontSize:26,marginBottom:5}}>Admin Panel</h2>
        <p style={{fontSize:13,color:"var(--text-light)",marginBottom:30}}>Sign in to manage your portfolio</p>
        <div style={{textAlign:"left",marginBottom:14}}><label className="admin-label">Username</label><input className="admin-input" value={u} onChange={e=>{setU(e.target.value);setErr(false);}} placeholder="aisha"/></div>
        <div style={{textAlign:"left",marginBottom:22}}><label className="admin-label">Password</label><input className="admin-input" type="password" value={p} onChange={e=>{setP(e.target.value);setErr(false);}} placeholder="••••••••" onKeyDown={e=>e.key==="Enter"&&submit()}/></div>
        {err&&<p style={{color:"#c0392b",fontSize:13,marginBottom:14}}>❌ Invalid credentials. Try again.</p>}
        <button className="admin-save-btn" style={{width:"100%",padding:"12px 0",fontSize:14}} onClick={submit}>Sign In</button>
        <p style={{fontSize:11,color:"var(--text-light)",marginTop:14}}>Default: aisha / beauty2024</p>
      </div>
    </div>
  );
}

// ── Admin Panel ──────────────────────────────────────────────────
function AdminPanel({siteData,onSave,onClose}) {
  const [tab,setTab] = useState("hero");
  const [hero,setHero] = useState(siteData.hero);
  const [about,setAbout] = useState(siteData.about);
  const [services,setServices] = useState(siteData.services);
  const [packages,setPackages] = useState(siteData.packages);
  const [gallery,setGallery] = useState(siteData.gallery);
  const [testimonials,setTestimonials] = useState(siteData.testimonials);
  const [contact,setContact] = useState(siteData.contact);
  const [saving,setSaving] = useState(false);
  const [saved,setSaved] = useState(false);
  const fileRef = useRef();

  const tabs = [
    {key:"hero",label:"🌸 Hero"},{key:"about",label:"👤 About"},{key:"services",label:"✨ Services"},
    {key:"packages",label:"💰 Packages"},{key:"gallery",label:"🖼️ Gallery"},
    {key:"testimonials",label:"💬 Reviews"},{key:"contact",label:"📞 Contact"},
  ];

  const handleSave = async () => {
    setSaving(true);
    await onSave({hero,about,services,packages,gallery,testimonials,contact});
    setSaving(false); setSaved(true); setTimeout(()=>setSaved(false),2500);
  };

  const handleImgUpload = (e) => {
    Array.from(e.target.files).forEach(file=>{
      const reader = new FileReader();
      reader.onload = ev => setGallery(g=>[...g,{id:Date.now()+Math.random(),url:ev.target.result,tag:"Bridal"}]);
      reader.readAsDataURL(file);
    });
  };

  const galleryTags = ["Bridal","Engagement","Mehndi","Haldi","Pre-Wedding","Baby Shower","Party","Editorial"];

  return (
    <div style={{minHeight:"100vh",background:"var(--nude-light)"}}>
      <style>{`
        .adm-tabs{display:flex;gap:3px;flex-wrap:wrap;padding:8px;background:white;border-bottom:1px solid var(--border);position:sticky;top:0;z-index:10;}
        .adm-tab{padding:8px 12px;border-radius:9px;border:none;background:none;font-family:var(--font-body);font-size:12px;cursor:pointer;transition:all 0.2s;color:var(--text-light);white-space:nowrap;}
        .adm-tab.on{background:var(--pink-light);color:var(--gold-dark);font-weight:600;}
        .adm-tab:hover:not(.on){background:var(--nude-light);}
        .adm-hdr{background:linear-gradient(135deg,var(--text-dark) 0%,#3d1a1a 100%);color:white;padding:14px 18px;display:flex;align-items:center;justify-content:space-between;}
        .adm-body{padding:18px;max-width:780px;margin:0 auto;}
        @media(max-width:480px){.adm-body{padding:14px;}}
        .adm-stitle{font-family:var(--font-display);font-size:20px;color:var(--text-dark);margin-bottom:18px;}
        .adm-sticky-bar{position:fixed;bottom:0;left:0;right:0;background:white;border-top:1px solid var(--border);padding:10px 16px;display:flex;gap:10px;justify-content:center;z-index:10;}
      `}</style>

      <div className="adm-hdr">
        <div>
          <div style={{fontFamily:"var(--font-display)",fontSize:18}}>💄 Admin Panel</div>
          <div style={{fontSize:10,opacity:0.55,letterSpacing:1}}>Manage your portfolio</div>
        </div>
        <div style={{display:"flex",gap:8}}>
          <button className="admin-save-btn" onClick={handleSave} disabled={saving}>{saving?"Saving...":saved?"✓ Saved!":"Save All"}</button>
          <button onClick={onClose} style={{background:"rgba(255,255,255,0.1)",border:"1px solid rgba(255,255,255,0.2)",color:"white",padding:"8px 14px",borderRadius:50,cursor:"pointer",fontSize:12,fontFamily:"var(--font-body)"}}>✕ Close</button>
        </div>
      </div>

      <div className="adm-tabs">
        {tabs.map(t=><button key={t.key} className={`adm-tab${tab===t.key?" on":""}`} onClick={()=>setTab(t.key)}>{t.label}</button>)}
      </div>

      <div className="adm-body">

        {/* HERO */}
        {tab==="hero"&&(
          <div>
            <div className="adm-stitle">Hero Section</div>
            {[{label:"Artist Name",key:"name"},{label:"Tagline",key:"tagline"},{label:"Subtitle",key:"subtitle"},{label:"CTA Button Text",key:"cta"},{label:"Background Image URL",key:"bg"}].map(f=>(
              <div key={f.key} style={{marginBottom:14}}>
                <label className="admin-label">{f.label}</label>
                <input className="admin-input" value={hero[f.key]} onChange={e=>setHero({...hero,[f.key]:e.target.value})}/>
              </div>
            ))}
            {hero.bg&&<img src={hero.bg} style={{width:"100%",borderRadius:12,marginTop:6,maxHeight:180,objectFit:"cover"}} alt="preview"/>}
          </div>
        )}

        {/* ABOUT */}
        {tab==="about"&&(
          <div>
            <div className="adm-stitle">About Section</div>
            {[{label:"Section Title",key:"title"},{label:"Profile Image URL",key:"image"},{label:"Years of Experience",key:"years"},{label:"Happy Brides Count",key:"brides"},{label:"Total Events",key:"events"}].map(f=>(
              <div key={f.key} style={{marginBottom:14}}>
                <label className="admin-label">{f.label}</label>
                <input className="admin-input" value={about[f.key]} onChange={e=>setAbout({...about,[f.key]:e.target.value})}/>
              </div>
            ))}
            <div style={{marginBottom:14}}><label className="admin-label">Bio Text</label><textarea className="admin-textarea" value={about.text} onChange={e=>setAbout({...about,text:e.target.value})}/></div>
            {about.image&&<img src={about.image} style={{width:110,borderRadius:12,marginTop:6}} alt="preview"/>}
          </div>
        )}

        {/* SERVICES */}
        {tab==="services"&&(
          <div>
            <div className="adm-stitle">Services</div>
            {services.map((s,i)=>(
              <div key={s.id} className="admin-card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <span style={{fontWeight:600,color:"var(--text-mid)",fontSize:13}}>Service #{i+1}</span>
                  <button className="admin-delete-btn" onClick={()=>setServices(services.filter(x=>x.id!==s.id))}>Delete</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"70px 1fr",gap:10,marginBottom:10}}>
                  <div><label className="admin-label">Icon</label><input className="admin-input" value={s.icon} onChange={e=>setServices(services.map(x=>x.id===s.id?{...x,icon:e.target.value}:x))}/></div>
                  <div><label className="admin-label">Title</label><input className="admin-input" value={s.title} onChange={e=>setServices(services.map(x=>x.id===s.id?{...x,title:e.target.value}:x))}/></div>
                </div>
                <label className="admin-label">Description</label>
                <textarea className="admin-textarea" value={s.desc} onChange={e=>setServices(services.map(x=>x.id===s.id?{...x,desc:e.target.value}:x))}/>
              </div>
            ))}
            <button className="admin-add-btn" onClick={()=>setServices([...services,{id:Date.now(),icon:"💫",title:"New Service",desc:"Description here"}])}>+ Add New Service</button>
          </div>
        )}

        {/* PACKAGES */}
        {tab==="packages"&&(
          <div>
            <div className="adm-stitle">Packages</div>
            {packages.map((p,i)=>(
              <div key={p.id} className="admin-card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <span style={{fontWeight:600,fontSize:13,color:"var(--text-mid)"}}>Package #{i+1}</span>
                  <button className="admin-delete-btn" onClick={()=>setPackages(packages.filter(x=>x.id!==p.id))}>Delete</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                  <div><label className="admin-label">Name</label><input className="admin-input" value={p.name} onChange={e=>setPackages(packages.map(x=>x.id===p.id?{...x,name:e.target.value}:x))}/></div>
                  <div><label className="admin-label">Price</label><input className="admin-input" value={p.price} onChange={e=>setPackages(packages.map(x=>x.id===p.id?{...x,price:e.target.value}:x))}/></div>
                </div>
                <div style={{marginBottom:10}}><label className="admin-label">Badge Tag (e.g. "Most Popular")</label><input className="admin-input" value={p.tag} onChange={e=>setPackages(packages.map(x=>x.id===p.id?{...x,tag:e.target.value}:x))}/></div>
                <label className="admin-label">Features (one per line)</label>
                <textarea className="admin-textarea" value={p.features.join("\n")} onChange={e=>setPackages(packages.map(x=>x.id===p.id?{...x,features:e.target.value.split("\n")}:x))}/>
              </div>
            ))}
            <button className="admin-add-btn" onClick={()=>setPackages([...packages,{id:Date.now(),name:"New Package",price:"₹0",tag:"",features:["Feature 1"]}])}>+ Add New Package</button>
          </div>
        )}

        {/* GALLERY */}
        {tab==="gallery"&&(
          <div>
            <div className="adm-stitle">Gallery</div>
            <div style={{border:"2px dashed var(--gold-light)",borderRadius:14,padding:"24px 16px",textAlign:"center",background:"var(--pink-light)",marginBottom:20,cursor:"pointer"}} onClick={()=>fileRef.current.click()}>
              <div style={{fontSize:30,marginBottom:6}}>📸</div>
              <div style={{fontFamily:"var(--font-display)",fontSize:16,color:"var(--text-mid)"}}>Upload Photos</div>
              <div style={{fontSize:12,color:"var(--text-light)",marginTop:3}}>Click to select images from your device (multiple allowed)</div>
              <input ref={fileRef} type="file" multiple accept="image/*" style={{display:"none"}} onChange={handleImgUpload}/>
            </div>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(120px,1fr))",gap:10}}>
              {gallery.map(g=>(
                <div key={g.id} style={{position:"relative",borderRadius:10,overflow:"hidden",border:"1px solid var(--border)"}}>
                  <img src={g.url} style={{width:"100%",aspectRatio:"1",objectFit:"cover"}} alt={g.tag}/>
                  <div style={{padding:"5px 7px",background:"white"}}>
                    <select style={{width:"100%",fontSize:10,border:"none",background:"none",color:"var(--text-mid)",fontFamily:"var(--font-body)"}} value={g.tag} onChange={e=>setGallery(gallery.map(x=>x.id===g.id?{...x,tag:e.target.value}:x))}>
                      {galleryTags.map(t=><option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                  <button onClick={()=>setGallery(gallery.filter(x=>x.id!==g.id))} style={{position:"absolute",top:5,right:5,background:"rgba(0,0,0,0.65)",color:"white",border:"none",borderRadius:"50%",width:24,height:24,cursor:"pointer",fontSize:12,lineHeight:1}}>✕</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS */}
        {tab==="testimonials"&&(
          <div>
            <div className="adm-stitle">Testimonials</div>
            {testimonials.map((t,i)=>(
              <div key={t.id} className="admin-card">
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12}}>
                  <span style={{fontWeight:600,fontSize:13,color:"var(--text-mid)"}}>Review #{i+1}</span>
                  <button className="admin-delete-btn" onClick={()=>setTestimonials(testimonials.filter(x=>x.id!==t.id))}>Delete</button>
                </div>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginBottom:10}}>
                  <div><label className="admin-label">Client Name</label><input className="admin-input" value={t.name} onChange={e=>setTestimonials(testimonials.map(x=>x.id===t.id?{...x,name:e.target.value}:x))}/></div>
                  <div><label className="admin-label">Event Type</label><input className="admin-input" value={t.event} onChange={e=>setTestimonials(testimonials.map(x=>x.id===t.id?{...x,event:e.target.value}:x))}/></div>
                </div>
                <div style={{marginBottom:10}}><label className="admin-label">Stars (1–5)</label><input className="admin-input" type="number" min={1} max={5} value={t.stars} onChange={e=>setTestimonials(testimonials.map(x=>x.id===t.id?{...x,stars:parseInt(e.target.value)}:x))}/></div>
                <label className="admin-label">Review Text</label>
                <textarea className="admin-textarea" value={t.text} onChange={e=>setTestimonials(testimonials.map(x=>x.id===t.id?{...x,text:e.target.value}:x))}/>
              </div>
            ))}
            <button className="admin-add-btn" onClick={()=>setTestimonials([...testimonials,{id:Date.now(),name:"Client Name",event:"Bridal Makeup",text:"Amazing experience!",stars:5}])}>+ Add New Review</button>
          </div>
        )}

        {/* CONTACT */}
        {tab==="contact"&&(
          <div>
            <div className="adm-stitle">Contact Info</div>
            {[{label:"Phone Number",key:"phone"},{label:"Email Address",key:"email"},{label:"Instagram Handle",key:"instagram"},{label:"WhatsApp (with country code, e.g. +919876543210)",key:"whatsapp"},{label:"City / Location",key:"city"}].map(f=>(
              <div key={f.key} style={{marginBottom:14}}>
                <label className="admin-label">{f.label}</label>
                <input className="admin-input" value={contact[f.key]} onChange={e=>setContact({...contact,[f.key]:e.target.value})}/>
              </div>
            ))}
          </div>
        )}

        <div style={{height:80}}/>
        <div className="adm-sticky-bar">
          <button className="admin-save-btn" onClick={handleSave} disabled={saving} style={{padding:"11px 36px",fontSize:14}}>{saving?"Saving...":saved?"✓ Saved!":"💾 Save All Changes"}</button>
          <button onClick={onClose} style={{border:"1.5px solid var(--border)",background:"white",color:"var(--text-mid)",padding:"11px 22px",borderRadius:50,cursor:"pointer",fontSize:13,fontFamily:"var(--font-body)"}}>Back to Site</button>
        </div>
      </div>
    </div>
  );
}

// ── App Root ─────────────────────────────────────────────────────
export default function App() {
  const [siteData,setSiteData] = useState(null);
  const [view,setView] = useState("site");
  const [loaded,setLoaded] = useState(false);

  useEffect(()=>{
    (async()=>{
      const loaded={};
      for(const [k,sk] of Object.entries(STORAGE_KEYS)){
        const val = await storageGet(sk);
        loaded[k] = val||defaultData[k];
      }
      setSiteData(loaded);
      setLoaded(true);
    })();
  },[]);

  const handleSave = async(updated)=>{
    for(const [k,sk] of Object.entries(STORAGE_KEYS)) await storageSet(sk,updated[k]);
    setSiteData(updated);
  };

  if(!loaded) return (
    <div style={{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"var(--nude-light)",flexDirection:"column",gap:14}}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400&family=Jost:wght@400&display=swap');:root{--nude-light:#faf5f0;--text-mid:#5a3a3a;--font-display:'Cormorant Garamond',serif;}`}</style>
      <div style={{fontSize:44,animation:"pulse 1.5s ease infinite"}}>💄</div>
      <div style={{fontFamily:"var(--font-display)",fontSize:22,color:"var(--text-mid)"}}>Loading your portfolio...</div>
    </div>
  );

  if(view==="adminLogin") return <><GlobalStyle/><AdminLogin onLogin={()=>setView("admin")}/></>;
  if(view==="admin") return <><GlobalStyle/><AdminPanel siteData={siteData} onSave={handleSave} onClose={()=>setView("site")}/></>;

  return (
    <>
      <GlobalStyle/>
      <Navbar onAdminClick={()=>setView("adminLogin")}/>
      <Hero data={siteData.hero}/>
      <About data={siteData.about}/>
      <Services data={siteData.services}/>
      <Gallery data={siteData.gallery}/>
      <Packages data={siteData.packages}/>
      <Testimonials data={siteData.testimonials}/>
      <Contact data={siteData.contact}/>
      <Footer heroData={siteData.hero} contactData={siteData.contact}/>
    </>
  );
}