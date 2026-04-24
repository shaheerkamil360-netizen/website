import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight, ArrowUpRight, Mail, MapPin, Phone,
  Instagram, Linkedin, Facebook, Youtube,
  TrendingUp, Users, Search, PenTool, Megaphone,
  Globe, Star, BarChart3, Zap, Menu, X, Sparkles,
  ChevronLeft, ChevronRight, MessageCircle, Quote
} from "lucide-react";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.27 8.27 0 004.84 1.56V6.8a4.85 4.85 0 01-1.07-.11z"/>
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

import logoImg from "@assets/nxtmedia_logo-06_1776359986876.png";
import trinityLogo from "@/assets/clients/trinity-staffing-nobg.png";
import ampLogo from "@/assets/clients/amp-motor-tech-nobg.png";
import solitLogo from "@/assets/clients/solit-pk.png";
import caseTrinityImg from "@/assets/case-trinity.png";
import caseAmpImg from "@/assets/case-amp.png";
import caseSolitImg from "@/assets/case-solit.png";

type Lang = "en" | "ar";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } }
};
const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.08 } } };

const MARQUEE_ITEMS_EN = ["Meta Marketing", "Google Ads", "Influencer Marketing", "Content Creation", "Brand Identity", "Social Media Management", "Reels & Videos", "Web Design", "SEO & Analytics", "Paid Ads"];
const MARQUEE_ITEMS_AR = ["تسويق ميتا", "إعلانات جوجل", "التسويق بالمؤثرين", "إنشاء المحتوى", "هوية العلامة", "إدارة السوشيال ميديا", "ريلز وفيديوهات", "تصميم المواقع", "SEO", "إعلانات مدفوعة"];

const t = {
  en: {
    navServices: "Services", navWork: "Work", navProcess: "Process", navPricing: "Pricing",
    navCta: "Let's Talk",
    heroChip: "Pakistan & The Gulf's Social Media Agency",
    heroLine1: "We Make Your",
    heroLine2: "Brand Go",
    heroLine3: "Viral.",
    heroSub: "Scroll-stopping content. High-ROI ads. Brands that people actually care about.",
    heroCta1: "Start Growing", heroCta2: "See Our Work",
    stats: [
      { n: "200+", l: "Brands Grown" }, { n: "4.2M+", l: "Monthly Reach" },
      { n: "42%", l: "Avg. CPA Drop" }, { n: "6", l: "Markets" },
    ],
    servicesTag: "What We Do",
    servicesH: "Every service\nyour brand needs.",
    services: [
      { icon: TrendingUp, title: "Meta Marketing", sub: "Facebook & Instagram Ads that convert. Precision targeting, scroll-stopping creatives, and full campaign management." },
      { icon: BarChart3, title: "Google Ads & PPC", sub: "Show up when it counts. Search, display, and shopping campaigns optimized to stretch every rupee and dirham." },
      { icon: Users, title: "Influencer Marketing", sub: "Micro to mega. We connect you with creators your audience trusts in Pakistan, UAE, KSA, and beyond." },
      { icon: PenTool, title: "Content Creation", sub: "Reels, posts, stories, and brand films that stop the scroll. Shot, edited, and delivered ready to post." },
      { icon: Star, title: "Brand Identity", sub: "Logos, color systems, tone of voice, and brand guidelines. We make you look like a million bucks." },
      { icon: Megaphone, title: "Social Media Management", sub: "Daily posting, community management, and hashtag strategy. Your brand stays active, consistent, and growing." },
      { icon: Globe, title: "Website Design & Dev", sub: "Fast, beautiful websites and landing pages built to convert. Responsive, SEO-ready, and actually easy to use." },
      { icon: Search, title: "SEO & Analytics", sub: "Rank higher. Get found. Understand your audience. Data-backed strategy with clear monthly reports." },
    ],
    workTag: "Selected Work", workH: "Results we're\nproud of.",
    workSub: "Real clients, real numbers.",
    viewAll: "All Projects", readCase: "View Results",
    works: [
      {
        cat: "Brand Design & Social Media Launch",
        title: "Trinity Staffing Solutions",
        stats: [{ n: "2.4x", l: "Leads increase" }, { n: "60 days", l: "To results" }, { n: "100%", l: "Brand redesign" }],
        desc: "Complete brand overhaul and social media launch for a growing staffing agency. Professional design, consistent content, and a 2.4x jump in qualified leads.",
        img: caseTrinityImg,
      },
      {
        cat: "Performance Marketing & Content",
        title: "AMP Motor Technologies",
        stats: [{ n: "3x", l: "Social reach" }, { n: "120%", l: "Ad engagement" }, { n: "60 days", l: "Brand launch" }],
        desc: "Launched AMP Motor's brand across social platforms. Targeted digital ads, a strong visual identity, and content that matched the gravity of their technology.",
        img: caseAmpImg,
      },
      {
        cat: "E-commerce & Social Media Growth",
        title: "Solit PK",
        stats: [{ n: "65%", l: "Instagram growth" }, { n: "4.1x", l: "Online sales" }, { n: "12", l: "Viral posts" }],
        desc: "Took Solit from new launch to one of Pakistan's most followed fragrance brands. Product content, paid campaigns, and a social presence as premium as the product itself.",
        img: caseSolitImg,
      },
    ],
    reviewsTag: "Client Reviews", reviewsH: "Don't take\nour word for it.",
    reviews: [
      {
        quote: "NXT Media completely transformed our Instagram. We went from zero presence to a community of gamers who actually engage. The content strategy they built for us is next level.",
        name: "Faisal Khan", brand: "GenZone Gaming", service: "Content Strategy", stars: 5,
      },
      {
        quote: "The Reels they created for us literally went viral. We had people showing up asking for the dumplings they saw on Instagram. That's the power of good content design.",
        name: "Sara Ahmed", brand: "The Dumpling House PK", service: "Content Design", stars: 5,
      },
      {
        quote: "Professional, fast, and they understood our brand immediately. Our social media now actually looks like the company we are. Highly recommend for any business serious about growth.",
        name: "M. Ateeb", brand: "Trinity Staffing Solutions", service: "Social Media Management", stars: 5,
      },
      {
        quote: "The influencer outreach they organized got us in front of the exact customers we needed. ROI within the first campaign was incredible. We've already signed up for a second round.",
        name: "Ahmed Raza", brand: "AMP Motor Technologies", service: "Influencer Marketing", stars: 5,
      },
    ],
    processTag: "How It Works", processH: "Brief to\nresults, fast.",
    process: [
      { n: "01", title: "Discovery", desc: "We learn your brand, goals, and audience inside-out." },
      { n: "02", title: "Strategy", desc: "A focused growth plan: channels, KPIs, and content blueprint." },
      { n: "03", title: "Execution", desc: "We create, launch, and optimize every single day." },
      { n: "04", title: "Scale", desc: "Double down on what works. Grow month over month." },
    ],
    pricingTag: "Pricing", pricingH: "Pick your\npackage.",
    pricingSub: "No hidden fees. Flexible in AED or PKR.",
    plans: [
      { name: "Core", desc: "Establish your presence", badge: null, features: ["2 Platforms (FB & Insta)", "Alternate-day posting", "4 Static Posts/mo", "4 Reels/mo", "Ads Management", "Lead Gen", "Content Calendar"] },
      { name: "Essential", desc: "Build real momentum", badge: null, features: ["2 Platforms (FB & Insta)", "Alternate-day posting", "10 Static Posts/mo", "Reels included", "Ads Creative + Management", "Lead Gen", "Monthly Report"] },
      { name: "Elite", desc: "Full market domination", badge: "Most Popular", features: ["3 Platforms (+ LinkedIn or TikTok)", "Daily posting", "15 Static Posts/mo", "10 Reels/mo", "Ads Creative + Management", "Lead Gen Funnels", "Priority Support"] },
    ],
    inquire: "Inquire Now",
    footerLine: "Your growth partner in Pakistan and the Gulf.",
    footerCta: "Start a Project",
    contactTitle: "Get In Touch", servicesFootTitle: "Services",
    footerServices: ["Meta Marketing", "Google Ads", "Influencer Marketing", "Content Creation", "Brand Identity", "Web Design"],
    copyright: `© ${new Date().getFullYear()} NXT Media. All rights reserved.`,
    privacy: "Privacy", terms: "Terms",
  },
  ar: {
    navServices: "الخدمات", navWork: "أعمالنا", navProcess: "طريقة عملنا", navPricing: "الأسعار",
    navCta: "تحدث معنا",
    heroChip: "وكالة السوشيال ميديا في باكستان والخليج",
    heroLine1: "احنا نخلي",
    heroLine2: "علامتك",
    heroLine3: "تنفجر.",
    heroSub: "محتوى يوقف التمرير. إعلانات بعائد مرتفع. علامات تجارية يهتم بها الناس فعلاً.",
    heroCta1: "ابدأ النمو", heroCta2: "شوف أعمالنا",
    stats: [
      { n: "200+", l: "علامة نامية" }, { n: "4.2M+", l: "وصول شهري" },
      { n: "42%", l: "خفض متوسط التكلفة" }, { n: "6", l: "أسواق" },
    ],
    servicesTag: "ما نقدمه",
    servicesH: "كل خدمة\nتحتاجها علامتك.",
    services: [
      { icon: TrendingUp, title: "تسويق ميتا", sub: "إعلانات فيسبوك وإنستجرام تُحوِّل. استهداف دقيق، إبداعات تستوقف، وإدارة كاملة للحملات." },
      { icon: BarChart3, title: "إعلانات جوجل", sub: "اظهر في اللحظة الصح. حملات بحث وعرض وتسوق محسّنة لتمد كل درهم وروبية." },
      { icon: Users, title: "التسويق بالمؤثرين", sub: "من الصغير للكبير. نوصلك بمنشئي محتوى يثق بهم جمهورك في باكستان والإمارات والسعودية." },
      { icon: PenTool, title: "إنشاء المحتوى", sub: "ريلز ومنشورات وستوريز وأفلام علامة تجارية توقف التمرير. مصوّرة ومحرّرة وجاهزة للنشر." },
      { icon: Star, title: "هوية العلامة التجارية", sub: "شعارات وأنظمة ألوان وطريقة كلام وإرشادات العلامة. نخليك تبان بمليون دولار." },
      { icon: Megaphone, title: "إدارة السوشيال ميديا", sub: "نشر يومي وإدارة مجتمع واستراتيجية هاشتاق. علامتك تبقى نشطة ومتسقة ونامية." },
      { icon: Globe, title: "تصميم وبناء المواقع", sub: "مواقع وصفحات هبوط سريعة وجميلة مبنية للتحويل. متجاوبة ومحسّنة لـ SEO وسهلة فعلاً." },
      { icon: Search, title: "SEO والتحليلات", sub: "احتل مراتب أعلى. اظهر بسهولة. افهم جمهورك. استراتيجية بالبيانات وتقارير شهرية واضحة." },
    ],
    workTag: "أعمال مختارة", workH: "نتائج\nافتخر بها.",
    workSub: "عملاء حقيقيون وأرقام حقيقية.",
    viewAll: "كل المشاريع", readCase: "النتائج",
    works: [
      {
        cat: "تصميم علامة وإطلاق سوشيال ميديا",
        title: "Trinity Staffing Solutions",
        stats: [{ n: "2.4x", l: "زيادة العملاء" }, { n: "60 يوم", l: "للنتائج" }, { n: "100%", l: "إعادة تصميم" }],
        desc: "إعادة تصميم كاملة للعلامة وإطلاق السوشيال ميديا لوكالة توظيف ناشئة. تصميم احترافي ومحتوى ثابت وزيادة 2.4x في العملاء المؤهلين.",
        img: caseTrinityImg,
      },
      {
        cat: "أداء تسويقي وإنشاء محتوى",
        title: "AMP Motor Technologies",
        stats: [{ n: "3x", l: "وصول اجتماعي" }, { n: "120%", l: "تفاعل الإعلانات" }, { n: "60 يوم", l: "إطلاق العلامة" }],
        desc: "أطلقنا علامة AMP Motor عبر المنصات الاجتماعية. إعلانات رقمية دقيقة، هوية بصرية قوية، ومحتوى بمستوى تكنولوجيتهم.",
        img: caseAmpImg,
      },
      {
        cat: "تجارة إلكترونية ونمو السوشيال ميديا",
        title: "Solit PK",
        stats: [{ n: "65%", l: "نمو الإنستجرام" }, { n: "4.1x", l: "مبيعات أونلاين" }, { n: "12", l: "منشور فايرل" }],
        desc: "أخذنا Solit من الإطلاق لتصبح من أكثر علامات العطور متابعةً في باكستان. محتوى منتج، حملات مدفوعة، وحضور رقمي بنفس رقي المنتج.",
        img: caseSolitImg,
      },
    ],
    reviewsTag: "آراء العملاء", reviewsH: "لا تصدقنا.\nاسمع منهم.",
    reviews: [
      {
        quote: "NXT Media غيّرت إنستجرامنا بالكامل. من صفر حضور لمجتمع من الغيمرز المتفاعلين. استراتيجية المحتوى اللي بنوها لنا على مستوى آخر.",
        name: "فيصل خان", brand: "GenZone Gaming", service: "استراتيجية المحتوى", stars: 5,
      },
      {
        quote: "الريلز اللي صمموا لنا صارت فايرلة فعلاً. صار عندنا ناس تجي تسأل عن الديمبلينج اللي شافتهم على الإنستجرام. هذي قوة المحتوى الصح.",
        name: "سارة أحمد", brand: "The Dumpling House PK", service: "تصميم المحتوى", stars: 5,
      },
      {
        quote: "احترافيون وسريعون وفهموا علامتنا على طول. سوشيال ميديا شركتنا صارت تبان زي ما هي فعلاً. ينصح بهم لأي شركة جادة في نموها.",
        name: "م. عتيب", brand: "Trinity Staffing Solutions", service: "إدارة السوشيال ميديا", stars: 5,
      },
      {
        quote: "التسويق بالمؤثرين اللي نظّموه وصّلنا للعملاء اللي نحتاجهم بالضبط. العائد من الحملة الأولى كان استثنائياً. اشتركنا فعلاً لجولة ثانية.",
        name: "أحمد رضا", brand: "AMP Motor Technologies", service: "التسويق بالمؤثرين", stars: 5,
      },
    ],
    processTag: "طريقة عملنا", processH: "من الفكرة\nللنتائج بسرعة.",
    process: [
      { n: "01", title: "الاستكشاف", desc: "نتعلم علامتك وأهدافك وجمهورك بعمق." },
      { n: "02", title: "الاستراتيجية", desc: "خطة نمو مركزة: قنوات ومؤشرات ومخطط محتوى." },
      { n: "03", title: "التنفيذ", desc: "ننشئ الحملات ونطلقها ونحسّنها كل يوم." },
      { n: "04", title: "التوسع", desc: "نضاعف ما ينجح ونكبّر علامتك شهراً بعد شهر." },
    ],
    pricingTag: "الأسعار", pricingH: "اختر\nباقتك.",
    pricingSub: "بدون رسوم خفية. مرن بالدرهم أو الروبية.",
    plans: [
      { name: "الأساسية", desc: "أسّس حضورك", badge: null, features: ["منصتان (فيسبوك وإنستجرام)", "نشر يوم بعد يوم", "4 منشورات ثابتة/شهر", "4 ريلز/شهر", "إدارة الإعلانات", "توليد عملاء", "تقويم المحتوى"] },
      { name: "المتقدمة", desc: "ابنِ زخماً حقيقياً", badge: null, features: ["منصتان (فيسبوك وإنستجرام)", "نشر يوم بعد يوم", "10 منشورات ثابتة/شهر", "ريلز مدرجة", "إنشاء الإعلانات وإدارتها", "توليد عملاء", "تقرير شهري"] },
      { name: "النخبة", desc: "هيمن على سوقك", badge: "الأكثر طلباً", features: ["3 منصات (+ لينكدإن أو تيك توك)", "نشر يومي", "15 منشوراً ثابتاً/شهر", "10 ريلز/شهر", "إنشاء الإعلانات وإدارتها", "قمع توليد العملاء", "دعم أولوي"] },
    ],
    inquire: "تواصل معنا",
    footerLine: "شريك نموك في باكستان والخليج.",
    footerCta: "ابدأ مشروعك",
    contactTitle: "تواصل معنا", servicesFootTitle: "خدماتنا",
    footerServices: ["تسويق ميتا", "إعلانات جوجل", "المؤثرون", "إنشاء المحتوى", "هوية العلامة", "تصميم المواقع"],
    copyright: `© ${new Date().getFullYear()} NXT Media. جميع الحقوق محفوظة.`,
    privacy: "سياسة الخصوصية", terms: "شروط الخدمة",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const [menuOpen, setMenuOpen] = useState(false);
  const [slideIdx, setSlideIdx] = useState(0);
  const [reviewIdx, setReviewIdx] = useState(0);
  const sliderRef = useRef<HTMLDivElement>(null);
  const isAr = lang === "ar";
  const tx = t[lang];
  const marqueeItems = isAr ? MARQUEE_ITEMS_AR : MARQUEE_ITEMS_EN;
  const PER_PAGE = 3;
  const maxSlide = tx.services.length - PER_PAGE;

  useEffect(() => {
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = isAr ? "ar" : "en";
    return () => { document.documentElement.dir = "ltr"; document.documentElement.lang = "en"; };
  }, [isAr]);

  // Auto-advance service slider
  useEffect(() => {
    const id = setInterval(() => {
      setSlideIdx(prev => {
        const next = prev >= maxSlide ? 0 : prev + 1;
        if (sliderRef.current) {
          const card = sliderRef.current.children[next] as HTMLElement;
          card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
        }
        return next;
      });
    }, 3200);
    return () => clearInterval(id);
  }, [maxSlide]);

  const navigateSlider = (dir: 1 | -1) => {
    const newIdx = Math.max(0, Math.min(maxSlide, slideIdx + dir));
    setSlideIdx(newIdx);
    if (sliderRef.current) {
      const card = sliderRef.current.children[newIdx] as HTMLElement;
      card?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
  };

  return (
    <div className={`min-h-screen bg-background flex flex-col overflow-x-hidden ${isAr ? "font-arabic" : ""}`}>

      {/* ── WhatsApp FAB ── */}
      <a
        href="https://wa.me/923713716883"
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[9998] w-14 h-14 bg-[#25D366] hover:bg-[#20bb5a] rounded-full flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300"
        aria-label="Chat on WhatsApp"
        data-testid="button-whatsapp"
      >
        <WhatsAppIcon className="w-7 h-7 text-white" />
      </a>

      {/* ──── NAV ──── */}
      <nav className="fixed top-0 w-full z-50 nav-blur" data-testid="nav-main">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center" data-testid="link-logo">
            <img src={logoImg} alt="NXT Media" className="h-9 w-auto object-contain" />
          </Link>
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-foreground/60">
            {[[tx.navServices,"#services"],[tx.navWork,"#work"],[tx.navProcess,"#process"],[tx.navPricing,"#pricing"]].map(([label,href])=>(
              <a key={href} href={href} className="hover:text-foreground transition-colors">{label}</a>
            ))}
          </div>
          <div className="flex items-center gap-2.5">
            <button onClick={()=>setLang(l=>l==="en"?"ar":"en")}
              className="hidden md:flex items-center px-3 py-1.5 text-xs font-semibold border border-foreground/15 text-foreground/60 hover:border-primary hover:text-primary transition-all rounded-full"
              data-testid="button-lang-toggle">
              {lang==="en"?"العربية":"English"}
            </button>
            <a href="#contact">
              <Button className="hidden md:inline-flex h-9 px-5 text-sm font-semibold rounded-full" data-testid="button-nav-cta">
                {tx.navCta} <ArrowUpRight className="w-3.5 h-3.5 ml-1"/>
              </Button>
            </a>
            <button className="md:hidden p-2" onClick={()=>setMenuOpen(!menuOpen)} data-testid="button-mobile-menu">
              {menuOpen?<X className="w-5 h-5"/>:<Menu className="w-5 h-5"/>}
            </button>
          </div>
        </div>
        <AnimatePresence>
          {menuOpen&&(
            <motion.div initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}
              className="md:hidden bg-background border-t border-border">
              <div className="max-w-7xl mx-auto px-5 py-5 flex flex-col gap-4 text-base font-medium">
                {[[tx.navServices,"#services"],[tx.navWork,"#work"],[tx.navProcess,"#process"],[tx.navPricing,"#pricing"]].map(([l,h])=>(
                  <a key={h} href={h} onClick={()=>setMenuOpen(false)} className="text-foreground/70 hover:text-primary transition-colors">{l}</a>
                ))}
                <button onClick={()=>{setLang(l=>l==="en"?"ar":"en");setMenuOpen(false);}} className="text-start text-foreground/70 hover:text-primary transition-colors" data-testid="button-lang-mobile">
                  {lang==="en"?"العربية":"English"}
                </button>
                <a href="#contact"><Button className="w-full rounded-full font-semibold">{tx.navCta}</Button></a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* ──── HERO ──── */}
      <section className="section-dark noise relative min-h-screen flex flex-col justify-center pt-20 overflow-hidden" id="hero">
        <div className="absolute -top-60 -right-60 w-[700px] h-[700px] rounded-full bg-primary/8 blur-[140px] pointer-events-none" />
        <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-5 w-full relative z-10 grid grid-cols-1 lg:grid-cols-[1fr_320px] xl:grid-cols-[1fr_300px] gap-10 lg:gap-20 items-center py-16 md:py-20">

          {/* Left: Text */}
          <motion.div initial="hidden" animate="visible" variants={stagger} className="flex flex-col">
            <motion.div variants={fadeUp} className="inline-flex self-start items-center gap-2 mb-8 px-4 py-2 bg-white/8 border border-white/10 rounded-full text-xs font-semibold text-white/80 tracking-wide" data-testid="badge-hero">
              <Sparkles className="w-3.5 h-3.5 text-primary"/>
              {tx.heroChip}
            </motion.div>
            <motion.h1 variants={fadeUp}
              className="font-display font-black uppercase leading-[0.88] text-white"
              style={{fontSize:"clamp(3.2rem, 8vw, 7.5rem)", letterSpacing:"-0.02em"}}
              data-testid="heading-hero">
              {tx.heroLine1}<br/>{tx.heroLine2}{" "}
              <span className="italic text-primary">{tx.heroLine3}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-7 text-base md:text-lg text-white/55 max-w-md font-light leading-relaxed">
              {tx.heroSub}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
              <a href="#pricing">
                <Button size="lg" className="h-12 px-7 text-sm font-semibold rounded-full" data-testid="button-hero-primary">
                  {tx.heroCta1} <Zap className="w-4 h-4 ml-1.5"/>
                </Button>
              </a>
              <a href="https://wa.me/923713716883" target="_blank" rel="noopener noreferrer">
                <Button size="lg" variant="outline" className="h-12 px-7 text-sm font-semibold rounded-full border-white/20 text-white hover:bg-white/8 hover:border-white/40" data-testid="button-hero-secondary">
                  <WhatsAppIcon className="w-4 h-4 mr-2"/> WhatsApp Us
                </Button>
              </a>
            </motion.div>
            <motion.div variants={fadeUp} className="mt-14 pt-8 border-t border-white/8 grid grid-cols-2 sm:grid-cols-4 gap-7">
              {tx.stats.map((s,i)=>(
                <div key={i} data-testid={`stat-${i}`}>
                  <div className="font-display font-black text-3xl md:text-4xl text-white leading-none">{s.n}</div>
                  <div className="text-[10px] text-white/45 mt-1.5 tracking-widest uppercase">{s.l}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Banner Video — Reel / Portrait format */}
          <motion.div
            initial={{opacity:0, scale:0.96, y:24}}
            animate={{opacity:1, scale:1, y:0}}
            transition={{duration:0.9, delay:0.35, ease:[0.25,0.46,0.45,0.94]}}
            className="flex justify-center lg:justify-end"
          >
            {/* Phone frame outer shell */}
            <div className="relative" style={{width:"min(280px, 56vw)"}}>
              {/* Phone shell */}
              <div className="relative rounded-[2.5rem] bg-[#111] border-[3px] border-white/15 shadow-[0_32px_80px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.05)] overflow-hidden"
                style={{aspectRatio:"9/19.5"}} data-testid="hero-video-frame">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 z-30 w-24 h-6 bg-[#111] rounded-b-2xl flex items-center justify-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20"/>
                  <span className="w-10 h-1 rounded-full bg-white/15"/>
                </div>
                {/* Status bar */}
                <div className="absolute top-7 inset-x-0 z-20 flex items-center justify-between px-5">
                  <span className="text-[9px] font-semibold text-white/60">9:41</span>
                  <div className="flex items-center gap-1">
                    <span className="text-[8px] text-white/50">●●●</span>
                    <span className="text-[8px] text-white/50">WiFi</span>
                    <span className="text-[8px] text-white/50">🔋</span>
                  </div>
                </div>
                {/* Reel overlay UI */}
                <div className="absolute top-14 left-3 z-20 flex items-center gap-1.5 bg-black/50 backdrop-blur-sm px-2 py-0.5 rounded-full border border-white/10">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"/>
                  <span className="text-[8px] font-semibold text-white/80 tracking-wider uppercase">Reels</span>
                </div>
                {/* Video */}
                <video className="absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline preload="auto"
                  data-testid="hero-video" src="/videos/nxt-media-banner.mp4">
                  <source src="/videos/nxt-media-banner.mp4" type="video/mp4"/>
                </video>
                {/* Bottom gradient + caption */}
                <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-black/80 to-transparent z-10 pointer-events-none"/>
                <div className="absolute bottom-6 left-3 right-10 z-20">
                  <p className="text-white text-[10px] font-semibold leading-snug drop-shadow">@nxtmediadigital</p>
                  <p className="text-white/60 text-[9px] mt-0.5 leading-snug">Pakistan & The Gulf's Agency ✦</p>
                </div>
                {/* Right action icons (Reel UI) */}
                <div className="absolute bottom-10 right-2.5 z-20 flex flex-col items-center gap-3">
                  {["♥","💬","➤","⋯"].map((icon,i)=>(
                    <div key={i} className="flex flex-col items-center">
                      <span className="text-white text-sm drop-shadow">{icon}</span>
                      {i < 3 && <span className="text-white/50 text-[7px]">{["14K","842","Share"][i]}</span>}
                    </div>
                  ))}
                </div>
              </div>
              {/* Side buttons on phone */}
              <div className="absolute top-16 -left-[3px] w-[3px] h-8 bg-white/10 rounded-l-sm"/>
              <div className="absolute top-28 -left-[3px] w-[3px] h-6 bg-white/10 rounded-l-sm"/>
              <div className="absolute top-20 -right-[3px] w-[3px] h-12 bg-white/10 rounded-r-sm"/>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent pointer-events-none z-20"/>
      </section>

      {/* ──── MARQUEE (Red) ──── */}
      <div className="section-red py-4 overflow-hidden" aria-hidden="true">
        <div className={isAr?"marquee-track-rtl":"marquee-track"}>
          {[...marqueeItems,...marqueeItems].map((item,i)=>(
            <span key={i} className="whitespace-nowrap mx-6 font-display font-bold uppercase text-lg tracking-wider text-white/90">
              {item} <span className="mx-4 text-white/40">•</span>
            </span>
          ))}
        </div>
      </div>

      {/* ──── TRUSTED BY ──── */}
      <section className="py-14 bg-background border-b border-border overflow-hidden" id="clients">
        <div className="max-w-7xl mx-auto px-5 mb-9">
          <p className="text-center text-xs font-semibold tracking-widest uppercase text-muted-foreground">
            {isAr?"عملاؤنا الموثوق بهم":"Trusted by brands we're proud to grow"}
          </p>
        </div>
        <div className="overflow-hidden">
          <div className={isAr?"marquee-track-rtl":"marquee-track"} style={{animationDuration:"32s"}}>
            {[...Array(2)].flatMap((_,rep)=>[
              <a key={`trinity-${rep}`} href="https://trinitystaffingsolution.com/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-trinity">
                <img src={trinityLogo} alt="Trinity Staffing Solutions" className="h-9 w-auto object-contain" style={{filter:"brightness(0) invert(0.1)"}}/>
              </a>,
              <a key={`amp-${rep}`} href="https://ampmotortech.com/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-3 mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-amp">
                <img src={ampLogo} alt="AMP Motor Technologies" className="h-9 w-auto object-contain" style={{filter:"brightness(0) invert(0.1)"}}/>
                <span className="font-display font-bold text-sm uppercase tracking-widest text-foreground/60 leading-tight whitespace-nowrap">AMP Motor<br/>Technologies</span>
              </a>,
              <a key={`solit-${rep}`} href="https://solitpk.com/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-solit">
                <img src={solitLogo} alt="Solit PK" className="h-9 w-auto object-contain" style={{filter:"brightness(0) invert(0.1)"}}/>
              </a>,
              <a key={`dumpling-${rep}`} href="https://www.instagram.com/thedumplinghouse.pk/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-dumpling">
                <span className="w-8 h-8 rounded-full bg-foreground/8 flex items-center justify-center"><Instagram className="w-4 h-4 text-foreground/60"/></span>
                <span className="font-display font-bold text-sm uppercase tracking-widest text-foreground/60 whitespace-nowrap">The Dumpling<br/>House PK</span>
              </a>,
              <a key={`muneeb-${rep}`} href="https://www.instagram.com/muneeb.electronics/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-muneeb">
                <span className="w-8 h-8 rounded-full bg-foreground/8 flex items-center justify-center"><Instagram className="w-4 h-4 text-foreground/60"/></span>
                <span className="font-display font-bold text-sm uppercase tracking-widest text-foreground/60 whitespace-nowrap">Muneeb<br/>Electronics</span>
              </a>,
              <a key={`genz-${rep}`} href="https://www.instagram.com/genzonegaming/" target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 mx-10 opacity-50 hover:opacity-90 transition-opacity duration-300" data-testid="client-genz">
                <span className="w-8 h-8 rounded-full bg-foreground/8 flex items-center justify-center"><Instagram className="w-4 h-4 text-foreground/60"/></span>
                <span className="font-display font-bold text-sm uppercase tracking-widest text-foreground/60 whitespace-nowrap">GenZone<br/>Gaming</span>
              </a>,
              <span key={`div-${rep}`} className="mx-6 text-foreground/15 text-xl select-none">✦</span>,
            ])}
          </div>
        </div>
      </section>

      {/* ──── SERVICES ──── */}
      <section className="py-24 md:py-32 bg-background" id="services">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}} variants={stagger}>
            <motion.div variants={fadeUp} className="mb-12 md:mb-16">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary tracking-wide uppercase">
                <Sparkles className="w-3 h-3"/> {tx.servicesTag}
              </div>
              <h2 className="font-display font-black uppercase text-foreground whitespace-pre-line"
                style={{fontSize:"clamp(2.8rem, 7vw, 6rem)", lineHeight:"0.95", letterSpacing:"-0.02em"}}>
                {tx.servicesH}
              </h2>
            </motion.div>

            <div className="relative">
              <div ref={sliderRef} className="flex gap-5 overflow-x-auto scroll-smooth pb-2"
                style={{scrollbarWidth:"none", msOverflowStyle:"none"}}>
                {tx.services.map((svc,i)=>{
                  const Icon = svc.icon;
                  return (
                    <motion.div key={i} variants={fadeUp} whileHover={{y:-4}} transition={{duration:0.2}}
                      className="group relative bg-card border border-border rounded-2xl p-6 flex flex-col gap-4 hover:border-primary/40 hover:shadow-md transition-all duration-300 overflow-hidden flex-shrink-0 w-[calc(100%-0px)] sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)]"
                      data-testid={`card-service-${i}`}>
                      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[60px] group-hover:bg-primary/10 transition-colors duration-300"/>
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                        <Icon className="w-5 h-5"/>
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg uppercase text-foreground leading-tight mb-1.5">{svc.title}</h3>
                        <p className="text-sm text-muted-foreground leading-relaxed">{svc.sub}</p>
                      </div>
                      <div className="mt-auto">
                        <span className="text-primary text-xs font-semibold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          {isAr?"اعرف أكثر":"Learn more"} <ArrowRight className="w-3 h-3"/>
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between mt-7">
                <div className="flex gap-2">
                  {Array.from({length: maxSlide + 1}).map((_,i)=>(
                    <button key={i} aria-label={`Slide ${i+1}`}
                      onClick={()=>{
                        setSlideIdx(i);
                        if(sliderRef.current){
                          const card=sliderRef.current.children[i] as HTMLElement;
                          card?.scrollIntoView({behavior:"smooth",block:"nearest",inline:"start"});
                        }
                      }}
                      className={`h-1.5 rounded-full transition-all duration-300 ${slideIdx===i?"w-6 bg-primary":"w-1.5 bg-foreground/20"}`}
                    />
                  ))}
                </div>
                <div className="flex gap-2">
                  <button onClick={()=>navigateSlider(-1)} disabled={slideIdx===0}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    aria-label="Previous" data-testid="button-slider-prev">
                    <ChevronLeft className="w-5 h-5"/>
                  </button>
                  <button onClick={()=>navigateSlider(1)} disabled={slideIdx>=maxSlide}
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/60 hover:border-primary hover:text-primary disabled:opacity-30 disabled:cursor-not-allowed transition-all"
                    aria-label="Next" data-testid="button-slider-next">
                    <ChevronRight className="w-5 h-5"/>
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──── MARQUEE 2 (Dark) ──── */}
      <div className="section-dark py-3 overflow-hidden" aria-hidden="true">
        <div className={isAr?"marquee-track":"marquee-track-rtl"}>
          {[...marqueeItems,...marqueeItems].map((item,i)=>(
            <span key={i} className="whitespace-nowrap mx-6 font-display font-bold uppercase text-base tracking-wider text-white/30">
              {item} <span className="mx-4 text-white/15">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ──── WORK ──── */}
      <section className="py-24 md:py-32 bg-background" id="work">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}} variants={stagger}>
            <motion.div variants={fadeUp} className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-5">
              <div>
                <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary tracking-wide uppercase">
                  <Sparkles className="w-3 h-3"/> {tx.workTag}
                </div>
                <h2 className="font-display font-black uppercase text-foreground whitespace-pre-line"
                  style={{fontSize:"clamp(2.8rem, 7vw, 6rem)", lineHeight:"0.95", letterSpacing:"-0.02em"}}>
                  {tx.workH}
                </h2>
                <p className="text-muted-foreground mt-3 text-base">{tx.workSub}</p>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {tx.works.map((work,i)=>(
                <motion.div key={i} variants={fadeUp} whileHover={{y:-5}} transition={{duration:0.2}}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg transition-all duration-300"
                  data-testid={`card-work-${i}`}>
                  <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                    <img src={work.img} alt={work.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"/>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-500"/>
                  </div>
                  <div className="p-6 flex flex-col gap-3">
                    <span className="text-xs text-primary font-semibold tracking-wide uppercase">{work.cat}</span>
                    <h3 className="font-display font-black text-2xl uppercase text-foreground leading-tight">{work.title}</h3>
                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-3 py-3 border-y border-border">
                      {work.stats.map((s,j)=>(
                        <div key={j} className="text-center">
                          <div className="font-display font-black text-xl text-primary leading-none">{s.n}</div>
                          <div className="text-[10px] text-muted-foreground mt-1 leading-tight">{s.l}</div>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{work.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──── REVIEWS ──── */}
      <section className="section-dark noise py-24 md:py-32 relative overflow-hidden" id="reviews">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/5 blur-[100px] pointer-events-none rounded-full"/>
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}} variants={stagger}>
            <motion.div variants={fadeUp} className="mb-14 text-center">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-white/8 border border-white/10 rounded-full text-xs font-semibold text-white/60 tracking-wide uppercase">
                <Sparkles className="w-3 h-3 text-primary"/> {tx.reviewsTag}
              </div>
              <h2 className="font-display font-black uppercase text-white whitespace-pre-line"
                style={{fontSize:"clamp(2.8rem, 7vw, 6rem)", lineHeight:"0.95", letterSpacing:"-0.02em"}}>
                {tx.reviewsH}
              </h2>
            </motion.div>

            {/* Review cards — 2 up grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {tx.reviews.map((rev,i)=>(
                <motion.div key={i} variants={fadeUp}
                  className="relative bg-white/4 border border-white/8 rounded-2xl p-7 hover:border-primary/30 hover:bg-white/6 transition-all duration-300"
                  data-testid={`card-review-${i}`}>
                  <Quote className="w-8 h-8 text-primary/40 mb-4"/>
                  <p className="text-white/75 text-base leading-relaxed mb-6">"{rev.quote}"</p>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="font-semibold text-white text-sm">{rev.name}</div>
                      <div className="text-white/45 text-xs mt-0.5">{rev.brand}</div>
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex gap-0.5">
                        {Array.from({length:rev.stars}).map((_,s)=>(
                          <Star key={s} className="w-3.5 h-3.5 text-primary fill-primary"/>
                        ))}
                      </div>
                      <span className="text-[10px] text-primary/70 font-semibold uppercase tracking-wider">{rev.service}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──── PROCESS ──── */}
      <section className="py-24 md:py-32 bg-background relative overflow-hidden" id="process">
        <div className="max-w-7xl mx-auto px-5 relative z-10">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}} variants={stagger}>
            <motion.div variants={fadeUp} className="mb-14 text-center">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary tracking-wide uppercase">
                <Sparkles className="w-3 h-3"/> {tx.processTag}
              </div>
              <h2 className="font-display font-black uppercase text-foreground whitespace-pre-line"
                style={{fontSize:"clamp(2.8rem, 7vw, 6rem)", lineHeight:"0.95", letterSpacing:"-0.02em"}}>
                {tx.processH}
              </h2>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
              {tx.process.map((step,i)=>(
                <motion.div key={i} variants={fadeUp}
                  className="group relative bg-card border border-border rounded-2xl p-7 hover:border-primary/40 hover:shadow-md transition-all duration-300"
                  data-testid={`step-process-${i}`}>
                  <div className="font-display font-black text-6xl text-primary/15 leading-none mb-4 group-hover:text-primary/30 transition-colors">{step.n}</div>
                  <h3 className="font-display font-bold text-xl uppercase text-foreground mb-3">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──── PRICING ──── */}
      <section className="py-24 md:py-32 bg-background" id="pricing">
        <div className="max-w-7xl mx-auto px-5">
          <motion.div initial="hidden" whileInView="visible" viewport={{once:true,margin:"-80px"}} variants={stagger}>
            <motion.div variants={fadeUp} className="mb-14 text-center">
              <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 bg-primary/10 rounded-full text-xs font-semibold text-primary tracking-wide uppercase">
                <Sparkles className="w-3 h-3"/> {tx.pricingTag}
              </div>
              <h2 className="font-display font-black uppercase text-foreground whitespace-pre-line"
                style={{fontSize:"clamp(2.8rem, 7vw, 6rem)", lineHeight:"0.95", letterSpacing:"-0.02em"}}>
                {tx.pricingH}
              </h2>
              <p className="text-muted-foreground mt-3 text-base">{tx.pricingSub}</p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-4xl mx-auto">
              {tx.plans.map((plan,i)=>(
                <motion.div key={i} variants={fadeUp}
                  className={`relative flex flex-col rounded-2xl p-7 border transition-all duration-300 ${
                    plan.badge?"bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-[1.02]":"bg-card border-border hover:border-primary/30 hover:shadow-md"
                  }`} data-testid={`card-pricing-${i}`}>
                  {plan.badge&&(
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="bg-foreground text-background text-xs font-bold px-4 py-1 rounded-full tracking-wide uppercase">{plan.badge}</span>
                    </div>
                  )}
                  <h3 className={`font-display font-black text-2xl uppercase mb-1 ${plan.badge?"text-white":"text-foreground"}`}>{plan.name}</h3>
                  <p className={`text-sm mb-7 ${plan.badge?"text-white/70":"text-muted-foreground"}`}>{plan.desc}</p>
                  <div className={`border-b mb-7 ${plan.badge?"border-white/20":"border-border"}`}/>
                  <ul className="space-y-3 mb-8 flex-grow">
                    {plan.features.map((feat,j)=>(
                      <li key={j} className={`flex items-start gap-2.5 text-sm ${plan.badge?"text-white/80":"text-muted-foreground"}`}>
                        <span className={`mt-0.5 w-4 h-4 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${plan.badge?"bg-white/20 text-white":"bg-primary/15 text-primary"}`}>✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                  <Button variant={plan.badge?"secondary":"outline"}
                    className={`w-full rounded-full font-semibold h-11 ${plan.badge?"bg-white text-primary hover:bg-white/90":"border-foreground/20 hover:border-primary hover:text-primary"}`}
                    data-testid={`button-pricing-${i}`}>
                    {tx.inquire}
                  </Button>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ──── CTA BAND ──── */}
      <section className="section-red py-20">
        <div className="max-w-7xl mx-auto px-5 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="font-display font-black uppercase text-white text-balance" style={{fontSize:"clamp(2.5rem, 6vw, 5rem)", lineHeight:0.95}}>
              {isAr?"جاهز تنمو؟":"Ready to\ngrow?"}
            </h2>
            <p className="text-white/70 mt-3 text-base">{isAr?"تحدث مع فريقنا اليوم.":"Talk to our team today."}</p>
          </div>
          <div className="flex gap-3 shrink-0">
            <a href="mailto:info@nxtmedia.com">
              <Button size="lg" variant="secondary" className="rounded-full h-[52px] px-8 font-semibold bg-white text-primary hover:bg-white/90" data-testid="button-cta-band">
                {isAr?"ابدأ الآن":"Let's Go"} <ArrowUpRight className="w-4 h-4 ml-1.5"/>
              </Button>
            </a>
            <a href="https://wa.me/923713716883" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="secondary" className="rounded-full h-[52px] px-6 font-semibold bg-white/15 text-white hover:bg-white/25 border border-white/30" data-testid="button-cta-whatsapp">
                <WhatsAppIcon className="w-5 h-5"/>
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ──── FOOTER ──── */}
      <footer className="section-dark pt-16 pb-10" id="contact">
        <div className="max-w-7xl mx-auto px-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-5" data-testid="link-footer-logo">
                <img src={logoImg} alt="NXT Media" className="h-9 w-auto object-contain"/>
              </Link>
              <p className="text-sm text-white/50 max-w-sm mb-7 leading-relaxed">{tx.footerLine}</p>
              <a href="#contact">
                <Button className="rounded-full h-11 px-6 font-semibold" data-testid="button-footer-cta">
                  {tx.footerCta} <ArrowUpRight className="w-4 h-4 ml-1"/>
                </Button>
              </a>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-5 text-xs tracking-widest uppercase opacity-60">{tx.contactTitle}</h4>
              <ul className="space-y-3.5 text-sm text-white/50">
                <li className="flex items-center gap-2.5">
                  <Mail className="w-3.5 h-3.5 text-primary shrink-0"/>
                  <a href="mailto:info@nxtmedia.com" className="hover:text-white transition-colors">info@nxtmedia.com</a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone className="w-3.5 h-3.5 text-primary shrink-0"/>
                  <a href="tel:+923713716883" className="hover:text-white transition-colors">+92 371 3716 883</a>
                </li>
                <li className="flex items-center gap-2.5">
                  <WhatsAppIcon className="w-3.5 h-3.5 text-primary shrink-0"/>
                  <a href="https://wa.me/923713716883" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">WhatsApp</a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5"/>
                  <span>Office # 810, Zulekha Trade Center,<br/>Sharfabad, Karachi, Pakistan</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-5 text-xs tracking-widest uppercase opacity-60">{tx.servicesFootTitle}</h4>
              <ul className="space-y-2.5 text-sm text-white/50">
                {tx.footerServices.map((s,i)=>(
                  <li key={i}><a href="#services" className="hover:text-primary transition-colors">{s}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/8 pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <p>{tx.copyright}</p>
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/nxtmediadigital" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Instagram"><Instagram className="w-4 h-4"/></a>
              <a href="https://www.linkedin.com/company/nxt-mediaa" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="LinkedIn"><Linkedin className="w-4 h-4"/></a>
              <a href="https://www.facebook.com/share/1EJvboLJPZ/" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="Facebook"><Facebook className="w-4 h-4"/></a>
              <a href="https://www.tiktok.com/@nxtmedia365" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="TikTok"><TikTokIcon className="w-4 h-4"/></a>
              <a href="https://www.youtube.com/@nxtmedia365" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="YouTube"><Youtube className="w-4 h-4"/></a>
            </div>
            <div className="flex gap-5">
              <a href="#" className="hover:text-white transition-colors">{tx.privacy}</a>
              <a href="#" className="hover:text-white transition-colors">{tx.terms}</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
