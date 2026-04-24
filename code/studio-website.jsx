import { useState, useEffect } from "react";

const translations = {
  ar: {
    nav: { home: "الرئيسية", services: "خدماتنا", work: "أعمالنا", about: "من نحن", contact: "تواصل معنا" },
    hero: {
      subtitle: "استوديو تصميم رقمي",
      title1: "نصمم تجارب",
      title2: "رقمية استثنائية",
      desc: "نحوّل أفكارك إلى مواقع وتطبيقات ذكية تجذب عملاءك وتبني علامتك التجارية بأسلوب احترافي لا يُنسى",
      cta1: "ابدأ مشروعك",
      cta2: "شاهد أعمالنا"
    },
    stats: { projects: "مشروع منجز", clients: "عميل سعيد", years: "سنوات خبرة", rating: "تقييم العملاء" },
    services: {
      title: "خدماتنا",
      subtitle: "حلول رقمية متكاملة تناسب طموحاتك",
      items: [
        { icon: "🌐", title: "تصميم المواقع", desc: "مواقع احترافية بتصاميم فريدة تعكس هوية علامتك التجارية وتجذب عملاءك المستهدفين", features: ["تصميم UI/UX", "متجاوب مع الموبايل", "سرعة عالية"] },
        { icon: "📱", title: "تطبيقات الموبايل", desc: "تطبيقات ذكية لـ iOS و Android بتجربة مستخدم سلسة وأداء استثنائي", features: ["iOS & Android", "تجربة مستخدم سلسة", "إشعارات ذكية"] },
        { icon: "🛒", title: "المتاجر الإلكترونية", desc: "منصات بيع متكاملة مع بوابات دفع آمنة وإدارة مخزون ذكية", features: ["بوابات دفع آمنة", "إدارة المخزون", "تقارير المبيعات"] },
        { icon: "⚡", title: "الأنظمة الذكية", desc: "حلول برمجية مخصصة تُؤتمت عملياتك وترفع كفاءة فريقك", features: ["أتمتة العمليات", "لوحات تحكم", "تكامل API"] }
      ]
    },
    work: {
      title: "أعمالنا",
      subtitle: "مشاريع نفتخر بها",
      items: [
        { title: "متجر الأناقة", cat: "متجر إلكتروني", desc: "منصة بيع أزياء فاخرة مع تجربة تسوق سلسة" },
        { title: "تطبيق صحتي", cat: "تطبيق موبايل", desc: "تطبيق متابعة صحية ذكي مع إشعارات مخصصة" },
        { title: "لوحة تحكم المبيعات", cat: "نظام إدارة", desc: "داشبورد تحليلي شامل لمتابعة أداء المبيعات" },
        { title: "موقع المعماري", cat: "موقع احترافي", desc: "بورتفوليو معماري بتصميم أنيق يعرض المشاريع" },
        { title: "منصة التعلم", cat: "منصة تعليمية", desc: "نظام تعليمي متكامل مع فيديوهات وشهادات" },
        { title: "تطبيق التوصيل", cat: "تطبيق موبايل", desc: "تطبيق توصيل سريع مع تتبع مباشر للطلبات" }
      ]
    },
    process: {
      title: "كيف نعمل",
      subtitle: "أربع خطوات نحو مشروعك",
      steps: [
        { num: "01", title: "الاكتشاف", desc: "نفهم رؤيتك وأهدافك ونحلل السوق والمنافسين" },
        { num: "02", title: "التصميم", desc: "نصمم واجهات مستخدم فريدة تعكس هوية علامتك" },
        { num: "03", title: "التطوير", desc: "نبني المشروع بأحدث التقنيات مع اختبارات شاملة" },
        { num: "04", title: "الإطلاق", desc: "ننشر مشروعك وندعمك بعد الإطلاق لضمان النجاح" }
      ]
    },
    testimonials: {
      title: "آراء عملائنا",
      items: [
        { name: "أحمد المنصور", role: "مدير متجر الأناقة", text: "فريق محترف جداً، النتيجة فاقت توقعاتي بمراحل. الموقع زاد مبيعاتنا 300% خلال 3 أشهر" },
        { name: "سارة الخالد", role: "مؤسسة تطبيق صحتي", text: "تجربة رائعة من البداية للنهاية. التطبيق يعمل بسلاسة والدعم الفني ممتاز" },
        { name: "محمد العلي", role: "مدير شركة البناء الذكي", text: "لوحة التحكم غيّرت طريقة إدارتنا للمشاريع. أنصح بهم بشدة لأي مشروع تقني" }
      ]
    },
    contact: {
      title: "ابدأ مشروعك معنا",
      subtitle: "أرسل لنا تفاصيل مشروعك وسنتواصل معك خلال 24 ساعة",
      name: "الاسم الكامل",
      email: "البريد الإلكتروني",
      project: "نوع المشروع",
      projectTypes: ["موقع إلكتروني", "تطبيق موبايل", "متجر إلكتروني", "نظام مخصص"],
      message: "تفاصيل المشروع",
      send: "أرسل الطلب",
      info: { email: "hello@studio.com", phone: "+964 770 123 4567", location: "بغداد، العراق" }
    },
    footer: { rights: "جميع الحقوق محفوظة", made: "صُنع بـ ❤️ في العراق" }
  },
  en: {
    nav: { home: "Home", services: "Services", work: "Work", about: "About", contact: "Contact" },
    hero: {
      subtitle: "Digital Design Studio",
      title1: "We Craft",
      title2: "Digital Experiences",
      desc: "We transform your ideas into smart websites and applications that attract customers and build your brand in an unforgettable professional style",
      cta1: "Start Your Project",
      cta2: "View Our Work"
    },
    stats: { projects: "Projects Done", clients: "Happy Clients", years: "Years Experience", rating: "Client Rating" },
    services: {
      title: "Our Services",
      subtitle: "Comprehensive digital solutions for your ambitions",
      items: [
        { icon: "🌐", title: "Web Design", desc: "Professional websites with unique designs reflecting your brand identity and attracting target customers", features: ["UI/UX Design", "Mobile Responsive", "High Speed"] },
        { icon: "📱", title: "Mobile Apps", desc: "Smart iOS & Android apps with seamless user experience and exceptional performance", features: ["iOS & Android", "Smooth UX", "Smart Notifications"] },
        { icon: "🛒", title: "E-Commerce", desc: "Complete selling platforms with secure payment gateways and smart inventory management", features: ["Secure Payments", "Inventory Mgmt", "Sales Reports"] },
        { icon: "⚡", title: "Smart Systems", desc: "Custom software solutions that automate operations and boost team efficiency", features: ["Automation", "Dashboards", "API Integration"] }
      ]
    },
    work: {
      title: "Our Work",
      subtitle: "Projects we're proud of",
      items: [
        { title: "Elegance Store", cat: "E-Commerce", desc: "Luxury fashion platform with seamless shopping experience" },
        { title: "HealthApp", cat: "Mobile App", desc: "Smart health tracking app with personalized notifications" },
        { title: "Sales Dashboard", cat: "Management System", desc: "Comprehensive analytics dashboard for sales performance" },
        { title: "Architect Portfolio", cat: "Professional Site", desc: "Elegant architectural portfolio showcasing projects" },
        { title: "Learning Platform", cat: "Educational", desc: "Complete learning system with videos and certificates" },
        { title: "Delivery App", cat: "Mobile App", desc: "Fast delivery app with real-time order tracking" }
      ]
    },
    process: {
      title: "How We Work",
      subtitle: "Four steps to your project",
      steps: [
        { num: "01", title: "Discovery", desc: "We understand your vision, goals, and analyze the market" },
        { num: "02", title: "Design", desc: "We create unique interfaces reflecting your brand identity" },
        { num: "03", title: "Development", desc: "We build with latest tech and comprehensive testing" },
        { num: "04", title: "Launch", desc: "We deploy and support you post-launch for success" }
      ]
    },
    testimonials: {
      title: "Client Reviews",
      items: [
        { name: "Ahmed Al-Mansour", role: "Elegance Store Manager", text: "Very professional team. Results exceeded expectations. The website increased our sales by 300% in 3 months" },
        { name: "Sara Al-Khaled", role: "HealthApp Founder", text: "Amazing experience from start to finish. The app runs smoothly and tech support is excellent" },
        { name: "Mohammed Al-Ali", role: "Smart Build CEO", text: "The dashboard transformed how we manage projects. Highly recommend for any tech project" }
      ]
    },
    contact: {
      title: "Start Your Project",
      subtitle: "Send us your project details and we'll contact you within 24 hours",
      name: "Full Name",
      email: "Email Address",
      project: "Project Type",
      projectTypes: ["Website", "Mobile App", "E-Commerce", "Custom System"],
      message: "Project Details",
      send: "Send Request",
      info: { email: "hello@studio.com", phone: "+964 770 123 4567", location: "Baghdad, Iraq" }
    },
    footer: { rights: "All Rights Reserved", made: "Made with ❤️ in Iraq" }
  }
};

export default function App() {
  const [lang, setLang] = useState("ar");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeSection, setActiveSection] = useState("home");
  const [formData, setFormData] = useState({ name: "", email: "", project: "", message: "" });
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const t = translations[lang];
  const isRTL = lang === "ar";

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % t.testimonials.items.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [t.testimonials.items.length]);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const navBg = scrollY > 50;

  return (
    <div dir={isRTL ? "rtl" : "ltr"} style={{ fontFamily: isRTL ? "'Noto Kufi Arabic', sans-serif" : "'Cormorant Garamond', serif", background: "#FAF8F5", color: "#2C2C2C", overflowX: "hidden" }}>
      <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&family=DM+Sans:wght@300;400;500;700&display=swap" rel="stylesheet" />

      <style>{`
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        
        @keyframes fadeUp { from { opacity: 0; transform: translateY(40px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideIn { from { opacity: 0; transform: translateX(${isRTL ? '40px' : '-40px'}); } to { opacity: 1; transform: translateX(0); } }
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-20px); } }
        @keyframes grain { 0%, 100% { transform: translate(0, 0); } 10% { transform: translate(-5%, -10%); } 30% { transform: translate(3%, -15%); } 50% { transform: translate(-10%, 5%); } 70% { transform: translate(7%, -8%); } 90% { transform: translate(-3%, 10%); } }
        @keyframes shimmer { 0% { background-position: -1000px 0; } 100% { background-position: 1000px 0; } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.5; } }
        @keyframes borderDraw { from { width: 0; } to { width: 60px; } }
        
        .grain::before {
          content: ''; position: fixed; top: -50%; left: -50%; right: -50%; bottom: -50%;
          width: 200%; height: 200%;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
          animation: grain 8s steps(10) infinite; pointer-events: none; z-index: 1000;
        }
        
        .nav-link { position: relative; cursor: pointer; transition: color 0.3s; font-size: 14px; letter-spacing: 1px; text-transform: uppercase; }
        .nav-link::after { content: ''; position: absolute; bottom: -4px; ${isRTL ? 'right' : 'left'}: 0; width: 0; height: 1.5px; background: #5C6B4F; transition: width 0.3s; }
        .nav-link:hover::after { width: 100%; }
        .nav-link:hover { color: #5C6B4F !important; }
        
        .service-card { transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1); border: 1px solid rgba(92,107,79,0.1); position: relative; overflow: hidden; }
        .service-card::before { content: ''; position: absolute; top: 0; ${isRTL ? 'right' : 'left'}: 0; width: 0; height: 3px; background: linear-gradient(90deg, #5C6B4F, #8B7355); transition: width 0.5s; }
        .service-card:hover::before { width: 100%; }
        .service-card:hover { transform: translateY(-8px); box-shadow: 0 20px 60px rgba(92,107,79,0.15); border-color: rgba(92,107,79,0.3); }
        
        .work-card { position: relative; overflow: hidden; cursor: pointer; }
        .work-card .overlay { position: absolute; inset: 0; background: linear-gradient(to top, rgba(44,44,44,0.9) 0%, rgba(92,107,79,0.4) 50%, transparent 100%); opacity: 0; transition: opacity 0.5s; display: flex; align-items: flex-end; padding: 30px; }
        .work-card:hover .overlay { opacity: 1; }
        .work-card:hover img { transform: scale(1.08); }
        
        .cta-btn { position: relative; overflow: hidden; transition: all 0.4s; }
        .cta-btn::before { content: ''; position: absolute; top: 0; left: -100%; width: 100%; height: 100%; background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent); transition: left 0.6s; }
        .cta-btn:hover::before { left: 100%; }
        .cta-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(92,107,79,0.3); }
        
        .input-field { transition: all 0.3s; border: 1.5px solid rgba(92,107,79,0.2); }
        .input-field:focus { outline: none; border-color: #5C6B4F; box-shadow: 0 0 0 4px rgba(92,107,79,0.08); }
        
        .step-card { position: relative; }
        .step-card::after { content: ''; position: absolute; top: 50%; ${isRTL ? 'left' : 'right'}: -30px; width: 60px; height: 1px; background: linear-gradient(${isRTL ? 'to left' : 'to right'}, #5C6B4F, transparent); }
        .step-card:last-child::after { display: none; }
        
        .lang-btn { cursor: pointer; transition: all 0.3s; }
        .lang-btn:hover { background: #5C6B4F !important; color: #FAF8F5 !important; }
        
        @media (max-width: 768px) {
          .step-card::after { display: none; }
        }

        .testimonial-card { transition: all 0.6s ease; }
        
        ::selection { background: rgba(92,107,79,0.3); color: #2C2C2C; }
      `}</style>

      <div className="grain" />

      {/* Navigation */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: navBg ? "16px 0" : "24px 0",
        background: navBg ? "rgba(250,248,245,0.95)" : "transparent",
        backdropFilter: navBg ? "blur(20px)" : "none",
        borderBottom: navBg ? "1px solid rgba(92,107,79,0.1)" : "none",
        transition: "all 0.4s"
      }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => scrollTo("home")}>
            <div style={{
              width: 44, height: 44, borderRadius: "50%",
              background: "linear-gradient(135deg, #5C6B4F, #8B7355)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#FAF8F5", fontSize: 18, fontWeight: 700,
              fontFamily: "'Cormorant Garamond', serif",
              letterSpacing: -1
            }}>S</div>
            <span style={{ fontWeight: 600, fontSize: 20, letterSpacing: 2, fontFamily: "'Cormorant Garamond', serif" }}>STUDIO</span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 32 }}>
            <div style={{ display: "flex", gap: 28, alignItems: "center" }} className="desktop-nav">
              {Object.entries(t.nav).map(([key, val]) => (
                <span key={key} className="nav-link" onClick={() => scrollTo(key)} style={{ color: "#2C2C2C", fontFamily: "'DM Sans', sans-serif", fontWeight: 400 }}>{val}</span>
              ))}
            </div>
            <button className="lang-btn" onClick={() => setLang(lang === "ar" ? "en" : "ar")} style={{
              padding: "6px 16px", borderRadius: 20, border: "1.5px solid #5C6B4F",
              background: "transparent", color: "#5C6B4F", fontSize: 13,
              fontWeight: 600, fontFamily: "'DM Sans', sans-serif", letterSpacing: 1
            }}>
              {lang === "ar" ? "EN" : "عربي"}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section id="home" style={{
        minHeight: "100vh", display: "flex", alignItems: "center", position: "relative",
        background: "linear-gradient(165deg, #FAF8F5 0%, #F0EDE8 40%, #E8E2DA 100%)",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "10%", [isRTL ? "left" : "right"]: "-5%",
          width: 500, height: 500, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(92,107,79,0.08) 0%, transparent 70%)",
          animation: "float 8s ease-in-out infinite"
        }} />
        <div style={{
          position: "absolute", bottom: "15%", [isRTL ? "right" : "left"]: "10%",
          width: 300, height: 300, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(139,115,85,0.06) 0%, transparent 70%)",
          animation: "float 10s ease-in-out infinite 2s"
        }} />
        <div style={{
          position: "absolute", top: "20%", [isRTL ? "right" : "left"]: "5%",
          width: 1, height: 120, background: "linear-gradient(to bottom, transparent, #5C6B4F, transparent)",
          opacity: 0.3
        }} />

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "120px 24px 80px", position: "relative", zIndex: 2, width: "100%" }}>
          <div style={{ maxWidth: 750 }}>
            <div style={{ animation: "fadeUp 0.8s ease-out", marginBottom: 24 }}>
              <span style={{
                display: "inline-block", padding: "8px 20px", borderRadius: 24,
                background: "rgba(92,107,79,0.08)", border: "1px solid rgba(92,107,79,0.15)",
                fontSize: 13, fontWeight: 500, color: "#5C6B4F", letterSpacing: 2,
                fontFamily: "'DM Sans', sans-serif", textTransform: "uppercase"
              }}>{t.hero.subtitle}</span>
            </div>
            <h1 style={{
              fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 300, lineHeight: 1.1,
              animation: "fadeUp 0.8s ease-out 0.2s both", marginBottom: 28, letterSpacing: -1
            }}>
              {t.hero.title1}<br />
              <span style={{ fontWeight: 700, color: "#5C6B4F", fontStyle: "italic" }}>{t.hero.title2}</span>
            </h1>
            <p style={{
              fontSize: 18, lineHeight: 1.8, color: "#666", maxWidth: 560,
              animation: "fadeUp 0.8s ease-out 0.4s both",
              fontFamily: isRTL ? "'Noto Kufi Arabic', sans-serif" : "'DM Sans', sans-serif",
              fontWeight: 300
            }}>{t.hero.desc}</p>
            <div style={{ display: "flex", gap: 16, marginTop: 40, animation: "fadeUp 0.8s ease-out 0.6s both", flexWrap: "wrap" }}>
              <button className="cta-btn" onClick={() => scrollTo("contact")} style={{
                padding: "16px 36px", borderRadius: 32, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #5C6B4F, #4A5740)", color: "#FAF8F5",
                fontSize: 15, fontWeight: 500, letterSpacing: 0.5,
                fontFamily: isRTL ? "'Noto Kufi Arabic', sans-serif" : "'DM Sans', sans-serif"
              }}>{t.hero.cta1}</button>
              <button className="cta-btn" onClick={() => scrollTo("work")} style={{
                padding: "16px 36px", borderRadius: 32, cursor: "pointer",
                background: "transparent", border: "1.5px solid #5C6B4F", color: "#5C6B4F",
                fontSize: 15, fontWeight: 500, letterSpacing: 0.5,
                fontFamily: isRTL ? "'Noto Kufi Arabic', sans-serif" : "'DM Sans', sans-serif"
              }}>{t.hero.cta2}</button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section style={{ background: "#2C2C2C", padding: "50px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 40, textAlign: "center" }}>
          {[
            { val: "150+", label: t.stats.projects },
            { val: "120+", label: t.stats.clients },
            { val: "8+", label: t.stats.years },
            { val: "4.9", label: t.stats.rating }
          ].map((s, i) => (
            <div key={i} style={{ animation: `fadeUp 0.6s ease-out ${i * 0.15}s both` }}>
              <div style={{ fontSize: 40, fontWeight: 300, color: "#FAF8F5", fontFamily: "'Cormorant Garamond', serif", letterSpacing: -1 }}>{s.val}</div>
              <div style={{ fontSize: 13, color: "rgba(250,248,245,0.6)", marginTop: 6, fontFamily: "'DM Sans', sans-serif", letterSpacing: 1, textTransform: "uppercase" }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" style={{ padding: "100px 24px", background: "#FAF8F5" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 300, marginBottom: 14, letterSpacing: -0.5 }}>
              {t.services.title}
            </h2>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #5C6B4F, #8B7355)", margin: "0 auto 16px", animation: "borderDraw 1s ease-out" }} />
            <p style={{ color: "#888", fontSize: 16, fontFamily: "'DM Sans', sans-serif" }}>{t.services.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {t.services.items.map((s, i) => (
              <div key={i} className="service-card" style={{
                padding: 36, borderRadius: 16, background: "#FFFFFF",
                animation: `fadeUp 0.6s ease-out ${i * 0.15}s both`
              }}>
                <div style={{ fontSize: 36, marginBottom: 20 }}>{s.icon}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 12, color: "#2C2C2C" }}>{s.title}</h3>
                <p style={{ color: "#777", fontSize: 14, lineHeight: 1.7, marginBottom: 20, fontFamily: "'DM Sans', sans-serif" }}>{s.desc}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {s.features.map((f, j) => (
                    <span key={j} style={{
                      padding: "4px 12px", borderRadius: 12, fontSize: 12,
                      background: "rgba(92,107,79,0.08)", color: "#5C6B4F",
                      fontFamily: "'DM Sans', sans-serif"
                    }}>{f}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Work */}
      <section id="work" style={{ padding: "100px 24px", background: "#F0EDE8" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 300, marginBottom: 14 }}>{t.work.title}</h2>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #5C6B4F, #8B7355)", margin: "0 auto 16px" }} />
            <p style={{ color: "#888", fontSize: 16, fontFamily: "'DM Sans', sans-serif" }}>{t.work.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))", gap: 24 }}>
            {t.work.items.map((w, i) => (
              <div key={i} className="work-card" style={{
                borderRadius: 16, height: 320, background: `linear-gradient(${135 + i * 30}deg, ${["#5C6B4F", "#8B7355", "#6B7F5C", "#7A6B55", "#4A5740", "#9B8565"][i]} 0%, ${["#4A5740", "#6B5A42", "#5C6B4F", "#5C4D3C", "#3A4530", "#7A6B55"][i]} 100%)`,
                animation: `fadeUp 0.6s ease-out ${i * 0.1}s both`, overflow: "hidden"
              }}>
                <div style={{ padding: 30, height: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", position: "relative", zIndex: 2 }}>
                  <span style={{
                    display: "inline-block", padding: "4px 12px", borderRadius: 12, fontSize: 11,
                    background: "rgba(250,248,245,0.15)", color: "#FAF8F5", marginBottom: 10,
                    fontFamily: "'DM Sans', sans-serif", letterSpacing: 1, textTransform: "uppercase",
                    backdropFilter: "blur(10px)", width: "fit-content"
                  }}>{w.cat}</span>
                  <h3 style={{ fontSize: 24, fontWeight: 600, color: "#FAF8F5", marginBottom: 8 }}>{w.title}</h3>
                  <p style={{ fontSize: 14, color: "rgba(250,248,245,0.7)", fontFamily: "'DM Sans', sans-serif" }}>{w.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="about" style={{ padding: "100px 24px", background: "#FAF8F5" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 300, marginBottom: 14 }}>{t.process.title}</h2>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #5C6B4F, #8B7355)", margin: "0 auto 16px" }} />
            <p style={{ color: "#888", fontSize: 16, fontFamily: "'DM Sans', sans-serif" }}>{t.process.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 32 }}>
            {t.process.steps.map((s, i) => (
              <div key={i} className="step-card" style={{ textAlign: "center", animation: `fadeUp 0.6s ease-out ${i * 0.15}s both` }}>
                <div style={{
                  fontSize: 48, fontWeight: 200, color: "rgba(92,107,79,0.2)",
                  fontFamily: "'Cormorant Garamond', serif", marginBottom: 16
                }}>{s.num}</div>
                <h3 style={{ fontSize: 20, fontWeight: 600, marginBottom: 10, color: "#5C6B4F" }}>{s.title}</h3>
                <p style={{ color: "#888", fontSize: 14, lineHeight: 1.7, fontFamily: "'DM Sans', sans-serif" }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: "100px 24px", background: "linear-gradient(135deg, #2C2C2C, #3a3a3a)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto", textAlign: "center" }}>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 300, marginBottom: 14, color: "#FAF8F5" }}>{t.testimonials.title}</h2>
          <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #5C6B4F, #8B7355)", margin: "0 auto 50px" }} />
          
          <div className="testimonial-card" style={{ padding: "40px 20px" }}>
            <div style={{ fontSize: 48, color: "rgba(92,107,79,0.4)", marginBottom: 20, fontFamily: "'Cormorant Garamond', serif" }}>"</div>
            <p style={{
              fontSize: 20, lineHeight: 1.8, color: "rgba(250,248,245,0.85)",
              fontWeight: 300, marginBottom: 30, minHeight: 80
            }}>{t.testimonials.items[currentTestimonial].text}</p>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#FAF8F5" }}>{t.testimonials.items[currentTestimonial].name}</div>
            <div style={{ fontSize: 13, color: "rgba(250,248,245,0.5)", marginTop: 4, fontFamily: "'DM Sans', sans-serif" }}>{t.testimonials.items[currentTestimonial].role}</div>
          </div>

          <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 30 }}>
            {t.testimonials.items.map((_, i) => (
              <button key={i} onClick={() => setCurrentTestimonial(i)} style={{
                width: i === currentTestimonial ? 32 : 8, height: 8, borderRadius: 4,
                background: i === currentTestimonial ? "#5C6B4F" : "rgba(250,248,245,0.2)",
                border: "none", cursor: "pointer", transition: "all 0.4s"
              }} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" style={{ padding: "100px 24px", background: "#FAF8F5" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <h2 style={{ fontSize: "clamp(32px, 5vw, 48px)", fontWeight: 300, marginBottom: 14 }}>{t.contact.title}</h2>
            <div style={{ width: 60, height: 2, background: "linear-gradient(90deg, #5C6B4F, #8B7355)", margin: "0 auto 16px" }} />
            <p style={{ color: "#888", fontSize: 16, fontFamily: "'DM Sans', sans-serif" }}>{t.contact.subtitle}</p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 60 }}>
            <div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, color: "#888", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5 }}>{t.contact.name}</label>
                <input className="input-field" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} style={{
                  width: "100%", padding: "14px 18px", borderRadius: 12, fontSize: 15,
                  background: "#FFFFFF", fontFamily: "inherit", direction: isRTL ? "rtl" : "ltr"
                }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, color: "#888", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5 }}>{t.contact.email}</label>
                <input className="input-field" type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{
                  width: "100%", padding: "14px 18px", borderRadius: 12, fontSize: 15,
                  background: "#FFFFFF", fontFamily: "inherit", direction: "ltr"
                }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ display: "block", fontSize: 13, color: "#888", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5 }}>{t.contact.project}</label>
                <select className="input-field" value={formData.project} onChange={e => setFormData({...formData, project: e.target.value})} style={{
                  width: "100%", padding: "14px 18px", borderRadius: 12, fontSize: 15,
                  background: "#FFFFFF", fontFamily: "inherit", direction: isRTL ? "rtl" : "ltr", cursor: "pointer"
                }}>
                  <option value="">—</option>
                  {t.contact.projectTypes.map((p, i) => <option key={i} value={p}>{p}</option>)}
                </select>
              </div>
              <div style={{ marginBottom: 24 }}>
                <label style={{ display: "block", fontSize: 13, color: "#888", marginBottom: 8, fontFamily: "'DM Sans', sans-serif", letterSpacing: 0.5 }}>{t.contact.message}</label>
                <textarea className="input-field" rows={4} value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})} style={{
                  width: "100%", padding: "14px 18px", borderRadius: 12, fontSize: 15,
                  background: "#FFFFFF", fontFamily: "inherit", resize: "vertical", direction: isRTL ? "rtl" : "ltr"
                }} />
              </div>
              <button className="cta-btn" style={{
                width: "100%", padding: "16px", borderRadius: 12, border: "none", cursor: "pointer",
                background: "linear-gradient(135deg, #5C6B4F, #4A5740)", color: "#FAF8F5",
                fontSize: 16, fontWeight: 500, fontFamily: isRTL ? "'Noto Kufi Arabic', sans-serif" : "'DM Sans', sans-serif"
              }}>{t.contact.send}</button>
            </div>
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 32 }}>
              {[
                { icon: "📧", label: t.contact.info.email },
                { icon: "📱", label: t.contact.info.phone },
                { icon: "📍", label: t.contact.info.location }
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 16, animation: `slideIn 0.6s ease-out ${i * 0.15}s both` }}>
                  <div style={{
                    width: 52, height: 52, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(92,107,79,0.08)", fontSize: 22
                  }}>{c.icon}</div>
                  <span style={{ fontSize: 16, color: "#555", fontFamily: "'DM Sans', sans-serif" }}>{c.label}</span>
                </div>
              ))}
              <div style={{
                marginTop: 20, padding: 24, borderRadius: 16,
                background: "linear-gradient(135deg, rgba(92,107,79,0.06), rgba(139,115,85,0.06))",
                border: "1px solid rgba(92,107,79,0.1)"
              }}>
                <p style={{ fontSize: 14, color: "#888", lineHeight: 1.8, fontFamily: "'DM Sans', sans-serif" }}>
                  {isRTL ? "نرد على جميع الرسائل خلال 24 ساعة. مشروعك مهم لنا ونضمن لك تجربة احترافية من البداية." : "We respond to all messages within 24 hours. Your project matters to us and we guarantee a professional experience from the start."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "#2C2C2C", padding: "50px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 12, marginBottom: 20 }}>
            <div style={{
              width: 36, height: 36, borderRadius: "50%",
              background: "linear-gradient(135deg, #5C6B4F, #8B7355)",
              display: "flex", alignItems: "center", justifyContent: "center",
              color: "#FAF8F5", fontSize: 16, fontWeight: 700,
              fontFamily: "'Cormorant Garamond', serif"
            }}>S</div>
            <span style={{ fontWeight: 600, fontSize: 18, color: "#FAF8F5", letterSpacing: 2, fontFamily: "'Cormorant Garamond', serif" }}>STUDIO</span>
          </div>
          <p style={{ fontSize: 13, color: "rgba(250,248,245,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
            © 2026 Studio. {t.footer.rights}
          </p>
          <p style={{ fontSize: 12, color: "rgba(250,248,245,0.25)", marginTop: 8, fontFamily: "'DM Sans', sans-serif" }}>
            {t.footer.made}
          </p>
        </div>
      </footer>
    </div>
  );
}
