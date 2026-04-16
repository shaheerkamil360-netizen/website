import { useState, useEffect } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, ChevronRight, CheckCircle2, Mail, MapPin, Phone,
  Instagram, Linkedin, Facebook, Twitter, TrendingUp, Users,
  Search, PenTool, Megaphone, Globe, Star, BarChart3, Zap, Menu, X
} from "lucide-react";
import logoImg from "@assets/nxtmedia_logo-06_1776359986876.png";
import brassMonkeyImg from "@/assets/brass-monkey.png";
import nexusImg from "@/assets/nexus.png";
import auraPayImg from "@/assets/aura-pay.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

type Lang = "en" | "ar";

const t = {
  en: {
    navServices: "Services",
    navWork: "Work",
    navProcess: "Process",
    navPricing: "Pricing",
    navCta: "Book a Meeting",
    badge: "Digital Partner for Pakistan & The Gulf",
    heroH1a: "Grow Your Brand",
    heroH1b: "Through Social Media",
    heroSub: "We create scroll-stopping content, run high-ROI ad campaigns, and build brand identities that dominate the Pakistan and Gulf markets.",
    heroCta1: "Start Growing",
    heroCta2: "View Our Work",
    iso1: "ISO 9001:2015",
    iso2: "ISO 27001:2013",
    iso3: "Carbon Negative",
    iso4: "Google Partner",
    servicesLabel: "WHAT WE DO",
    servicesH2: "Full-Spectrum Digital Marketing",
    servicesSub: "From content to conversions — every service you need to dominate your market.",
    services: [
      {
        title: "Meta Marketing",
        sub: "Facebook & Instagram Ads",
        desc: "Precision-targeted campaigns on Facebook and Instagram that convert. We manage everything — creative, audiences, budget optimization, and reporting.",
      },
      {
        title: "Google Ads & PPC",
        sub: "Search, Display & Shopping",
        desc: "Show up at the exact moment customers are searching. We run data-driven Google campaigns that maximize every rupee and dirham of your ad budget.",
      },
      {
        title: "Influencer Marketing",
        sub: "Micro to Mega Influencers",
        desc: "Connect your brand with trusted voices in Pakistan, UAE, KSA, and beyond. We manage influencer outreach, contracting, and campaign execution end-to-end.",
      },
      {
        title: "Content Creation",
        sub: "Reels, Posts & Stories",
        desc: "Scroll-stopping visuals, engaging reels, and high-retention videos. Our creative team produces content that looks native to every platform.",
      },
      {
        title: "Brand Identity",
        sub: "Logo, Design & Strategy",
        desc: "A brand is more than a logo. We craft complete visual identities — from brand guidelines and color systems to the voice that makes you unforgettable.",
      },
      {
        title: "Social Media Management",
        sub: "Daily Posting & Community",
        desc: "Consistent, on-brand presence across all platforms. We handle scheduling, community management, hashtag strategy, and monthly performance reports.",
      },
      {
        title: "Website Design & Dev",
        sub: "Landing Pages & Full Sites",
        desc: "High-converting websites and landing pages built for speed and results. Fully responsive, SEO-optimized, and designed to turn visitors into customers.",
      },
      {
        title: "SEO & Analytics",
        sub: "Organic Growth & Insights",
        desc: "Rank higher, get found, and understand your audience. We build long-term organic growth strategies backed by real data and clear monthly reports.",
      },
    ],
    workLabel: "SELECTED WORK",
    workH2: "Results We're Proud Of",
    workSub: "Real campaigns. Real growth. Real impact.",
    works: [
      {
        category: "Social Media & Brand Identity",
        title: "Brass Monkey",
        desc: "Complete brand overhaul and social media launch for the world's first internet-controlled ice bath — growing from 0 to 50K followers in 90 days.",
      },
      {
        category: "Performance Marketing, UAE",
        title: "Aura Pay Dubai",
        desc: "Meta and Google Ads campaign that reduced cost-per-acquisition by 42% for a UAE fintech startup entering a competitive market.",
      },
      {
        category: "Influencer & Content Strategy",
        title: "Nexus by Hexagon",
        desc: "Regional influencer campaign across 12 creators in Pakistan and KSA, generating 4.2M impressions and 180% increase in website traffic.",
      },
    ],
    viewAll: "View All Projects",
    readCase: "Read Case Study",
    processLabel: "HOW WE WORK",
    processH2: "From Brief to Results",
    processSub: "A focused process built for speed and outcomes.",
    process: [
      { num: "01", title: "Discovery", desc: "We learn your brand, goals, audience, and competitive landscape in depth." },
      { num: "02", title: "Strategy", desc: "A tailored growth plan with clear KPIs, channels, and a content blueprint." },
      { num: "03", title: "Execution", desc: "Our team creates, launches, and manages campaigns with daily optimization." },
      { num: "04", title: "Scale", desc: "We analyze results, double down on what works, and grow your brand month over month." },
    ],
    pricingLabel: "PRICING",
    pricingH2: "Social Media Packages",
    pricingSub: "Transparent packages. No surprises. Flexible for AED or PKR.",
    plans: [
      {
        name: "Core",
        desc: "Establish your presence",
        badge: null,
        features: [
          "2 Platforms (FB & Instagram)",
          "Alternate-day posting",
          "4 Static Posts / month",
          "4 Reels / month",
          "Ads Management",
          "Lead Generation",
          "Content Calendar",
        ],
      },
      {
        name: "Essential",
        desc: "Grow with consistency",
        badge: null,
        features: [
          "2 Platforms (FB & Instagram)",
          "Alternate-day posting",
          "10 Static Posts / month",
          "Reels included",
          "Ads Creative & Management",
          "Lead Generation",
          "Content Calendar + Reporting",
        ],
      },
      {
        name: "Elite",
        desc: "Dominate your market",
        badge: "MOST POPULAR",
        features: [
          "3 Platforms (+ LinkedIn or TikTok)",
          "Daily posting schedule",
          "15 Static Posts / month",
          "10 Reels / month",
          "Ads Creative & Management",
          "Lead Generation Funnels",
          "Priority Support + Reporting",
        ],
      },
    ],
    inquire: "Inquire Now",
    footerTagline: "Your trusted digital partner across Pakistan and the Gulf region.",
    footerStart: "Start a Project",
    contactTitle: "Contact Us",
    socialTitle: "Follow Us",
    servicesFootTitle: "Services",
    footerServices: ["Meta Marketing", "Google Ads", "Influencer Marketing", "Content Creation", "Brand Identity", "Web Design"],
    copyright: `© ${new Date().getFullYear()} NXT Media. All rights reserved.`,
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  ar: {
    navServices: "الخدمات",
    navWork: "أعمالنا",
    navProcess: "طريقة عملنا",
    navPricing: "الأسعار",
    navCta: "احجز اجتماعاً",
    badge: "شريكك الرقمي في باكستان والخليج",
    heroH1a: "نمِّ علامتك التجارية",
    heroH1b: "عبر وسائل التواصل الاجتماعي",
    heroSub: "نصنع محتوى يوقف التمرير، وننفذ حملات إعلانية بعائد استثمار مرتفع، ونبني هويات تجارية تهيمن على أسواق باكستان والخليج.",
    heroCta1: "ابدأ النمو الآن",
    heroCta2: "اطلع على أعمالنا",
    iso1: "ISO 9001:2015",
    iso2: "ISO 27001:2013",
    iso3: "كربون سالب",
    iso4: "شريك جوجل",
    servicesLabel: "ما نقدمه",
    servicesH2: "تسويق رقمي متكامل",
    servicesSub: "من المحتوى إلى التحويلات — كل ما تحتاجه للهيمنة على سوقك.",
    services: [
      {
        title: "تسويق ميتا",
        sub: "إعلانات فيسبوك وإنستجرام",
        desc: "حملات مستهدفة بدقة على فيسبوك وإنستجرام تُحوِّل المتابعين إلى عملاء. ندير كل شيء — الإبداع والجماهير وتحسين الميزانية والتقارير.",
      },
      {
        title: "إعلانات جوجل",
        sub: "بحث وعرض وتسوق",
        desc: "اظهر في اللحظة التي يبحث فيها عملاؤك. ندير حملات جوجل مدعومة بالبيانات لتحقيق أقصى استفادة من كل ريال وروبية.",
      },
      {
        title: "التسويق عبر المؤثرين",
        sub: "من المؤثرين الصغار إلى الكبار",
        desc: "اربط علامتك بأصوات موثوقة في باكستان والإمارات والسعودية وما بعدها. ندير التواصل مع المؤثرين والتعاقد وتنفيذ الحملات من البداية للنهاية.",
      },
      {
        title: "إنشاء المحتوى",
        sub: "ريلز ومنشورات وستوريز",
        desc: "مرئيات تستوقف المتابع، ريلز جذابة، ومقاطع فيديو عالية الاحتفاظ. فريقنا الإبداعي يصنع محتوى يبدو طبيعياً على كل منصة.",
      },
      {
        title: "هوية العلامة التجارية",
        sub: "شعار وتصميم واستراتيجية",
        desc: "العلامة التجارية أكثر من مجرد شعار. نبني هويات بصرية متكاملة — من إرشادات العلامة وأنظمة الألوان إلى الصوت الذي يجعلك لا يُنسى.",
      },
      {
        title: "إدارة وسائل التواصل",
        sub: "نشر يومي وإدارة المجتمع",
        desc: "حضور متسق وعلى العلامة عبر جميع المنصات. ندير الجدول الزمني وإدارة المجتمع واستراتيجية الهاشتاق والتقارير الشهرية.",
      },
      {
        title: "تصميم وبناء المواقع",
        sub: "صفحات هبوط ومواقع كاملة",
        desc: "مواقع وصفحات هبوط عالية التحويل مبنية للسرعة والنتائج. متجاوبة بالكامل ومحسنة لمحركات البحث ومصممة لتحويل الزوار إلى عملاء.",
      },
      {
        title: "تحسين البحث والتحليل",
        sub: "نمو عضوي ورؤى",
        desc: "احتل مراتب أعلى، اظهر بسهولة، وافهم جمهورك. نبني استراتيجيات نمو عضوي طويل المدى مدعومة بالبيانات الحقيقية.",
      },
    ],
    workLabel: "أعمال مختارة",
    workH2: "نتائج نفخر بها",
    workSub: "حملات حقيقية. نمو حقيقي. تأثير حقيقي.",
    works: [
      {
        category: "وسائل التواصل وهوية العلامة",
        title: "Brass Monkey",
        desc: "إطلاق كامل للعلامة التجارية وحملة سوشيال ميديا لأول حوض جليد متحكم به عبر الإنترنت في العالم — من 0 إلى 50 ألف متابع في 90 يوماً.",
      },
      {
        category: "أداء تسويقي، الإمارات",
        title: "Aura Pay Dubai",
        desc: "حملة ميتا وجوجل أدز خفّضت تكلفة الاستحواذ بنسبة 42٪ لشركة فينتك ناشئة في الإمارات تدخل سوقاً تنافسياً.",
      },
      {
        category: "مؤثرون واستراتيجية محتوى",
        title: "Nexus by Hexagon",
        desc: "حملة مؤثرين إقليمية عبر 12 منشئ محتوى في باكستان والسعودية، ولّدت 4.2 مليون ظهور وزيادة 180٪ في حركة الموقع.",
      },
    ],
    viewAll: "عرض جميع المشاريع",
    readCase: "اقرأ دراسة الحالة",
    processLabel: "طريقة عملنا",
    processH2: "من الفكرة إلى النتائج",
    processSub: "عملية مركزة مبنية للسرعة والمخرجات.",
    process: [
      { num: "01", title: "الاستكشاف", desc: "نتعمق في فهم علامتك وأهدافك وجمهورك والمنافسين." },
      { num: "02", title: "الاستراتيجية", desc: "خطة نمو مخصصة مع مؤشرات أداء واضحة وقنوات ومخطط محتوى." },
      { num: "03", title: "التنفيذ", desc: "فريقنا يصنع الحملات وينفذها ويديرها مع تحسين يومي." },
      { num: "04", title: "التوسع", desc: "نحلل النتائج ونضاعف ما ينجح وننمو علامتك التجارية شهراً بعد شهر." },
    ],
    pricingLabel: "الأسعار",
    pricingH2: "باقات السوشيال ميديا",
    pricingSub: "باقات شفافة. بدون مفاجآت. مرنة بالدرهم أو الروبية.",
    plans: [
      {
        name: "الأساسية",
        desc: "أسّس حضورك الرقمي",
        badge: null,
        features: [
          "منصتان (فيسبوك وإنستجرام)",
          "نشر يوم بعد يوم",
          "4 منشورات ثابتة / شهرياً",
          "4 ريلز / شهرياً",
          "إدارة الإعلانات",
          "توليد العملاء المحتملين",
          "تقويم المحتوى",
        ],
      },
      {
        name: "المتقدمة",
        desc: "انمُ بثبات واتساق",
        badge: null,
        features: [
          "منصتان (فيسبوك وإنستجرام)",
          "نشر يوم بعد يوم",
          "10 منشورات ثابتة / شهرياً",
          "ريلز مدرجة",
          "إنشاء الإعلانات وإدارتها",
          "توليد العملاء المحتملين",
          "تقويم المحتوى + التقارير",
        ],
      },
      {
        name: "النخبة",
        desc: "هيمن على سوقك",
        badge: "الأكثر طلباً",
        features: [
          "3 منصات (+ لينكدإن أو تيك توك)",
          "نشر يومي",
          "15 منشوراً ثابتاً / شهرياً",
          "10 ريلز / شهرياً",
          "إنشاء الإعلانات وإدارتها",
          "قمع توليد العملاء",
          "دعم أولوي + تقارير",
        ],
      },
    ],
    inquire: "تواصل معنا",
    footerTagline: "شريكك الرقمي الموثوق في باكستان ومنطقة الخليج.",
    footerStart: "ابدأ مشروعك",
    contactTitle: "تواصل معنا",
    socialTitle: "تابعنا",
    servicesFootTitle: "خدماتنا",
    footerServices: ["تسويق ميتا", "إعلانات جوجل", "المؤثرون", "إنشاء المحتوى", "هوية العلامة", "تصميم المواقع"],
    copyright: `© ${new Date().getFullYear()} NXT Media. جميع الحقوق محفوظة.`,
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
  },
};

const serviceIcons = [TrendingUp, BarChart3, Users, PenTool, Star, Megaphone, Globe, Search];

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const isAr = lang === "ar";
  const tx = t[lang];

  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = isAr ? "ar" : "en";
    return () => {
      document.documentElement.dir = "ltr";
      document.documentElement.lang = "en";
    };
  }, [isAr]);

  return (
    <div className={`min-h-screen bg-background flex flex-col overflow-x-hidden ${isAr ? "font-arabic" : ""}`}>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass transition-all duration-300" data-testid="nav-main">
        <div className="container mx-auto px-6 h-18 flex items-center justify-between" style={{ height: "72px" }}>

          <Link href="/" className="flex items-center" data-testid="link-logo">
            <img src={logoImg} alt="NXT Media" className="h-10 w-auto object-contain" />
          </Link>

          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors duration-200" data-testid="link-nav-services">{tx.navServices}</a>
            <a href="#work" className="hover:text-primary transition-colors duration-200" data-testid="link-nav-work">{tx.navWork}</a>
            <a href="#process" className="hover:text-primary transition-colors duration-200" data-testid="link-nav-process">{tx.navProcess}</a>
            <a href="#pricing" className="hover:text-primary transition-colors duration-200" data-testid="link-nav-pricing">{tx.navPricing}</a>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border border-white/15 text-muted-foreground hover:text-white hover:border-white/30 transition-all duration-200 tracking-wider uppercase"
              data-testid="button-lang-toggle"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <Button className="hidden md:flex gap-2 rounded-sm" variant="default" data-testid="button-nav-cta">
              {tx.navCta} <ArrowRight className="w-4 h-4" />
            </Button>
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              data-testid="button-mobile-menu"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t border-white/8"
            >
              <div className="container mx-auto px-6 py-6 flex flex-col gap-5 text-base font-medium">
                <a href="#services" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-primary transition-colors">{tx.navServices}</a>
                <a href="#work" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-primary transition-colors">{tx.navWork}</a>
                <a href="#process" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-primary transition-colors">{tx.navProcess}</a>
                <a href="#pricing" onClick={() => setMenuOpen(false)} className="text-muted-foreground hover:text-primary transition-colors">{tx.navPricing}</a>
                <button
                  onClick={() => { setLang(lang === "en" ? "ar" : "en"); setMenuOpen(false); }}
                  className="text-start text-muted-foreground hover:text-primary transition-colors"
                  data-testid="button-lang-toggle-mobile"
                >
                  {lang === "en" ? "العربية" : "English"}
                </button>
                <Button className="w-full rounded-sm" variant="default" data-testid="button-mobile-cta">{tx.navCta}</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" id="hero">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/8 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-background to-transparent" />
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)", backgroundSize: "48px 48px" }}
          />
        </div>

        <div className="container mx-auto px-6 relative z-10 py-24 md:py-32">
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-5xl">

            <motion.div
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-4 py-2 mb-10 border border-primary/25 bg-primary/8 text-primary text-xs font-semibold tracking-widest uppercase"
              data-testid="badge-hero"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              {tx.badge}
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="font-display font-black leading-[0.95] text-white mb-8 text-balance"
              style={{ fontSize: "clamp(3rem, 10vw, 7.5rem)", letterSpacing: "-0.02em" }}
              data-testid="heading-hero"
            >
              {tx.heroH1a}<br />
              <span
                className="text-transparent"
                style={{ WebkitTextStroke: "2px hsl(var(--primary))" }}
              >
                {tx.heroH1b}
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl text-balance font-light leading-relaxed"
            >
              {tx.heroSub}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <a href="#pricing">
                <Button size="lg" className="h-13 px-8 text-base rounded-sm font-semibold" style={{ height: "52px" }} data-testid="button-hero-primary">
                  {tx.heroCta1} <Zap className="w-4 h-4 ml-2" />
                </Button>
              </a>
              <a href="#work">
                <Button size="lg" variant="outline" className="h-13 px-8 text-base rounded-sm border-white/15 hover:bg-white/5 hover:border-white/30" style={{ height: "52px" }} data-testid="button-hero-secondary">
                  {tx.heroCta2} <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </a>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-20 flex flex-wrap gap-6 md:gap-10">
              {[
                { num: "200+", label: isAr ? "علامة تجارية نامية" : "Brands Grown" },
                { num: "4.2M+", label: isAr ? "ظهور شهرياً" : "Monthly Impressions" },
                { num: "42%", label: isAr ? "متوسط خفض التكلفة" : "Avg. CPA Reduction" },
                { num: "6", label: isAr ? "دول في المنطقة" : "Markets Served" },
              ].map((stat, i) => (
                <div key={i} className="flex flex-col" data-testid={`stat-${i}`}>
                  <span className="font-display font-black text-3xl md:text-4xl text-white leading-none">{stat.num}</span>
                  <span className="text-xs text-muted-foreground mt-1 tracking-wide uppercase">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="border-y border-white/6 bg-white/[0.02] py-5">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-6 md:gap-14 opacity-60">
          {[tx.iso1, tx.iso2, tx.iso3, tx.iso4].map((label, i) => (
            <div key={i} className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-muted-foreground">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary" /> {label}
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="py-28 md:py-36 relative" id="services">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp} className="mb-16 md:mb-20"
          >
            <div className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">{tx.servicesLabel}</div>
            <h2
              className="font-display font-black text-white text-balance"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1 }}
            >
              {tx.servicesH2}
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-xl">{tx.servicesSub}</p>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/6"
          >
            {tx.services.map((service, i) => {
              const Icon = serviceIcons[i];
              return (
                <motion.div
                  key={i}
                  variants={fadeInUp}
                  className="group bg-background hover:bg-card transition-colors duration-300 p-7 flex flex-col gap-5 cursor-pointer"
                  data-testid={`card-service-${i}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity -translate-x-2 group-hover:translate-x-0 duration-300 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-white mb-0.5 leading-tight">{service.title}</h3>
                    <span className="text-xs text-primary tracking-wide uppercase font-medium">{service.sub}</span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{service.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="py-28 md:py-36 bg-card/40 border-y border-white/6" id="work">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-20 gap-6"
          >
            <div>
              <div className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">{tx.workLabel}</div>
              <h2
                className="font-display font-black text-white"
                style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1 }}
              >
                {tx.workH2}
              </h2>
              <p className="text-lg text-muted-foreground mt-4">{tx.workSub}</p>
            </div>
            <Button variant="outline" className="shrink-0 border-white/15 rounded-sm h-11 px-6 hover:border-primary/50" data-testid="button-view-all">
              {tx.viewAll}
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { ...tx.works[0], img: brassMonkeyImg },
              { ...tx.works[1], img: auraPayImg },
              { ...tx.works[2], img: nexusImg },
            ].map((work, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } } }}
                className="group flex flex-col"
                data-testid={`card-work-${i}`}
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img
                    src={work.img}
                    alt={work.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/10 transition-colors duration-500" />
                  <div className="absolute top-4 left-4">
                    <span className="text-xs font-semibold bg-background/80 backdrop-blur-sm px-3 py-1 text-primary tracking-wide uppercase">
                      {work.category}
                    </span>
                  </div>
                </div>
                <div className="pt-6 flex flex-col flex-grow">
                  <h3 className="font-display font-black text-2xl text-white mb-3">{work.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-grow">{work.desc}</p>
                  <button className="text-primary text-sm font-semibold flex items-center gap-2 hover:gap-3 transition-all duration-200" data-testid={`button-case-${i}`}>
                    {tx.readCase} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 md:py-36" id="process">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp} className="mb-16 md:mb-20 text-center"
          >
            <div className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">{tx.processLabel}</div>
            <h2
              className="font-display font-black text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1 }}
            >
              {tx.processH2}
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">{tx.processSub}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-0 relative">
            <div className="hidden md:block absolute top-10 left-0 w-full h-px bg-white/8" />
            {tx.process.map((step, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-60px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } } }}
                className="relative px-6 md:px-8 pt-6 md:pt-0 pb-8"
                data-testid={`step-process-${i}`}
              >
                <div
                  className="w-20 h-20 mb-6 bg-background border border-white/10 flex items-center justify-center text-2xl font-display font-black text-primary relative z-10 md:mx-auto"
                  style={{ boxShadow: "0 0 0 1px rgba(232,40,26,0.15), inset 0 0 20px rgba(232,40,26,0.03)" }}
                >
                  {step.num}
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-3 md:text-center">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed md:text-center">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-28 md:py-36 bg-card/40 border-y border-white/6" id="pricing">
        <div className="container mx-auto px-6">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
            variants={fadeInUp} className="mb-16 md:mb-20 text-center"
          >
            <div className="text-xs font-semibold tracking-widest text-primary uppercase mb-4">{tx.pricingLabel}</div>
            <h2
              className="font-display font-black text-white"
              style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", lineHeight: 1 }}
            >
              {tx.pricingH2}
            </h2>
            <p className="text-lg text-muted-foreground mt-4 max-w-xl mx-auto">{tx.pricingSub}</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/6 max-w-5xl mx-auto">
            {tx.plans.map((plan, i) => (
              <motion.div
                key={i}
                initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }}
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.5 } } }}
                className={`relative flex flex-col p-8 ${plan.badge ? "bg-primary/8 border-t-2 border-primary" : "bg-background"}`}
                data-testid={`card-pricing-${i}`}
              >
                {plan.badge && (
                  <div className="absolute -top-px left-0 right-0 flex justify-center">
                    <span className="bg-primary text-white text-xs font-bold px-4 py-1 tracking-widest uppercase">{plan.badge}</span>
                  </div>
                )}
                {plan.badge && <div className="h-4" />}
                <h3 className="font-display font-black text-2xl text-white mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-8">{plan.desc}</p>
                <div className="border-b border-white/8 mb-8" />
                <ul className="space-y-3.5 mb-10 flex-grow">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm">
                      <ChevronRight className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  variant={plan.badge ? "default" : "outline"}
                  className={`w-full h-11 rounded-sm font-semibold ${!plan.badge ? "border-white/15 hover:border-primary/50" : ""}`}
                  data-testid={`button-pricing-${i}`}
                >
                  {tx.inquire}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-white/8 pt-20 pb-10" id="contact">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-6" data-testid="link-footer-logo">
                <img src={logoImg} alt="NXT Media" className="h-10 w-auto object-contain" />
              </Link>
              <p className="text-base text-muted-foreground max-w-sm mb-8 leading-relaxed">{tx.footerTagline}</p>
              <Button size="lg" className="rounded-sm h-12 px-7 font-semibold" data-testid="button-footer-cta">
                {tx.footerStart} <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">{tx.contactTitle}</h4>
              <ul className="space-y-4 text-sm text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <a href="mailto:info@nxtmedia.com" className="hover:text-white transition-colors">info@nxtmedia.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary shrink-0" />
                  <a href="tel:+12092096276" className="hover:text-white transition-colors">+1 (209) 209 6276</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>125 S 10th St, Santa Paula, CA 93060</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-semibold mb-5 text-sm tracking-wide uppercase">{tx.servicesFootTitle}</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                {tx.footerServices.map((s, i) => (
                  <li key={i}>
                    <a href="#services" className="hover:text-primary transition-colors">{s}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/8 pt-8 flex flex-col md:flex-row items-center justify-between gap-5 text-sm text-muted-foreground">
            <p>{tx.copyright}</p>
            <div className="flex items-center gap-6">
              <a
                href="https://www.instagram.com/nxtmediadigital"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary transition-colors"
                data-testid="link-instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="link-linkedin"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="link-facebook"><Facebook className="w-4 h-4" /></a>
              <a href="#" className="hover:text-primary transition-colors" data-testid="link-twitter"><Twitter className="w-4 h-4" /></a>
            </div>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">{tx.privacy}</a>
              <a href="#" className="hover:text-white transition-colors">{tx.terms}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
