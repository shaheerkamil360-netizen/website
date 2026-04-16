import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, ChevronRight, CheckCircle2, Globe, Cpu, LineChart, Code2, Mail, MapPin, Phone } from "lucide-react";
import heroImg from "@/assets/hero.png";
import brassMonkeyImg from "@/assets/brass-monkey.png";
import nexusImg from "@/assets/nexus.png";
import auraPayImg from "@/assets/aura-pay.png";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass transition-all duration-300">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold tracking-tighter text-white" data-testid="link-logo">
            NXT<span className="text-primary">.</span>
          </Link>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium text-muted-foreground">
            <a href="#services" className="hover:text-primary transition-colors" data-testid="link-nav-services">Services</a>
            <a href="#work" className="hover:text-primary transition-colors" data-testid="link-nav-work">Work</a>
            <a href="#process" className="hover:text-primary transition-colors" data-testid="link-nav-process">Process</a>
            <a href="#pricing" className="hover:text-primary transition-colors" data-testid="link-nav-pricing">Pricing</a>
          </div>

          <Button className="hidden md:flex gap-2" variant="default" data-testid="button-nav-cta">
            Book a Meeting <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-[100dvh] flex items-center pt-20 overflow-hidden" id="hero">
        <motion.div 
          className="absolute inset-0 z-0"
          style={{ y }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background z-10" />
          <img src={heroImg} alt="Abstract Tech Background" className="w-full h-full object-cover opacity-60" />
        </motion.div>

        <div className="container mx-auto px-6 relative z-10">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-3 py-1 mb-8 border border-primary/30 bg-primary/10 text-primary text-sm font-medium">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              Digital Partner for Pakistan & The Gulf
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.1] text-white mb-6 text-balance">
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">connected</span> technology for ambitious brands.
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl text-balance font-light">
              We bridge traditional business culture with digital transformation. Premium web experiences, IoT solutions, and digital strategy.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="h-14 px-8 text-lg rounded-none" data-testid="button-hero-cta-primary">
                Book a Meeting <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-none border-white/20 hover:bg-white/5" data-testid="button-hero-cta-secondary">
                View Our Work
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Strip */}
      <section className="border-y border-white/5 bg-white/5 backdrop-blur-sm py-6">
        <div className="container mx-auto px-6 flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
          <div className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
            <CheckCircle2 className="w-4 h-4 text-primary" /> ISO 9001:2015
          </div>
          <div className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
            <CheckCircle2 className="w-4 h-4 text-primary" /> ISO 27001:2013
          </div>
          <div className="flex items-center gap-2 font-mono text-sm tracking-wider uppercase">
            <CheckCircle2 className="w-4 h-4 text-primary" /> Carbon Negative
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-32 relative" id="services">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 md:mb-24"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Expertise</h2>
            <p className="text-xl text-muted-foreground max-w-2xl">Specialized digital capabilities tailored for the regional market.</p>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {[
              { icon: Code2, title: "Digital Products & Services", desc: "Accelerate business growth with custom software, mobile apps, and scalable web platforms built for performance." },
              { icon: Globe, title: "Web Experiences", desc: "Reimagine your brand online. We design and build immersive websites that drive conversion and establish authority." },
              { icon: Cpu, title: "Connected Technology / IoT", desc: "Streamline operations with smart, connected devices. Custom IoT solutions that bring traditional infrastructure online." },
              { icon: LineChart, title: "Digital & Product Strategy", desc: "Deep business understanding meets technical execution. We blueprint your digital transformation roadmap." }
            ].map((service, i) => (
              <motion.div 
                key={i}
                variants={fadeInUp}
                className="group p-10 bg-card border border-white/5 hover:border-primary/50 transition-colors duration-500 flex flex-col items-start gap-6"
                data-testid={`card-service-${i}`}
              >
                <div className="p-4 bg-primary/10 text-primary">
                  <service.icon className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{service.desc}</p>
                </div>
                <div className="mt-auto pt-6 opacity-0 group-hover:opacity-100 transition-opacity -translate-x-4 group-hover:translate-x-0 duration-300">
                  <span className="text-primary flex items-center font-medium">Explore <ArrowRight className="w-4 h-4 ml-2" /></span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Selected Work */}
      <section className="py-32 bg-card/50 border-y border-white/5" id="work">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6"
          >
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4">Selected Work</h2>
              <p className="text-xl text-muted-foreground max-w-2xl">Transforming ambitious ideas into digital reality.</p>
            </div>
            <Button variant="outline" className="shrink-0 border-white/20 rounded-none h-12 px-6" data-testid="button-view-all-work">
              View All Projects
            </Button>
          </motion.div>

          <div className="flex flex-col gap-24">
            {[
              {
                title: "Brass Monkey",
                category: "Mobile App & IoT",
                desc: "The world's first internet-controlled ice bath. A premium mobile application allowing users to control temperature, track sessions, and connect with their wellness routine from anywhere.",
                img: brassMonkeyImg
              },
              {
                title: "Nexus by Hexagon",
                category: "Platform Design",
                desc: "A complete reimagining of the customer experience platform and design language, creating a unified, data-dense interface that remains clean and accessible.",
                img: nexusImg
              },
              {
                title: "Aura Pay Dubai",
                category: "Fintech Web Experience",
                desc: "A luxury-adjacent web presence for a rising UAE fintech star. Combining secure, trustworthy design cues with modern, high-conversion marketing funnels.",
                img: auraPayImg
              }
            ].map((work, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
                className={`flex flex-col ${i % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 lg:gap-24 items-center`}
                data-testid={`section-work-${i}`}
              >
                <div className="w-full lg:w-3/5">
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted group">
                    <img 
                      src={work.img} 
                      alt={work.title} 
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out" 
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-700" />
                  </div>
                </div>
                <div className="w-full lg:w-2/5 flex flex-col items-start">
                  <span className="text-primary font-mono text-sm tracking-wider uppercase mb-4 block">{work.category}</span>
                  <h3 className="text-3xl md:text-4xl font-bold mb-6">{work.title}</h3>
                  <p className="text-lg text-muted-foreground mb-8 leading-relaxed">{work.desc}</p>
                  <Button variant="link" className="p-0 h-auto text-white hover:text-primary transition-colors text-lg" data-testid={`button-view-case-${i}`}>
                    Read Case Study <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-32" id="process">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How We Work</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">A systematic approach to digital excellence.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[44px] left-0 w-full h-px bg-white/10" />
            
            {[
              { num: "01", title: "Discovery", desc: "Understanding your business context, market position, and goals." },
              { num: "02", title: "Strategy", desc: "Blueprint planning, technical architecture, and user journeys." },
              { num: "03", title: "Design & Build", desc: "Iterative execution combining premium aesthetics with robust engineering." },
              { num: "04", title: "Launch", desc: "Deployment, optimization, and continuous growth tracking." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.5 } }
                }}
                className="relative pt-8 md:pt-0"
              >
                <div className="w-24 h-24 mb-8 bg-card border border-white/10 flex items-center justify-center text-3xl font-bold font-mono text-primary z-10 relative md:mx-auto">
                  {step.num}
                </div>
                <h3 className="text-xl font-bold mb-3 md:text-center">{step.title}</h3>
                <p className="text-muted-foreground md:text-center leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-32 bg-card/50 border-y border-white/5" id="pricing">
        <div className="container mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="mb-16 md:mb-24 text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Social Media Management</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">Transparent, results-driven pricing for growing brands.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Core",
                desc: "For establishing a baseline presence",
                price: "Custom",
                features: ["2 Platforms (FB & Insta)", "Alternate-day posting", "4 Static Posts", "4 Reels / Video", "Basic community management"]
              },
              {
                name: "Elite",
                recommended: true,
                desc: "For aggressive regional growth",
                price: "Custom",
                features: ["3 Platforms (+ LinkedIn/TikTok)", "Daily posting schedule", "15 Static Posts", "10 Reels / Video", "Ad creatives & management", "Lead generation funnels", "Priority support"]
              },
              {
                name: "Essential",
                desc: "For consistent engagement",
                price: "Custom",
                features: ["2 Platforms (FB & Insta)", "Alternate-day posting", "10 Static Posts", "4 Reels / Video", "Ad creatives included", "Monthly reporting"]
              }
            ].map((tier, i) => (
              <motion.div 
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { delay: i * 0.2, duration: 0.5 } }
                }}
                className={`p-8 border ${tier.recommended ? 'border-primary bg-primary/5 relative' : 'border-white/10 bg-background'} flex flex-col`}
                data-testid={`card-pricing-${tier.name.toLowerCase()}`}
              >
                {tier.recommended && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 text-sm font-bold uppercase tracking-wider">
                    Recommended
                  </div>
                )}
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-muted-foreground mb-8 min-h-[48px]">{tier.desc}</p>
                <div className="mb-8 pb-8 border-b border-white/10">
                  <span className="text-4xl font-bold">{tier.price}</span>
                  <span className="text-muted-foreground ml-2">/ month</span>
                </div>
                <ul className="space-y-4 mb-10 flex-grow">
                  {tier.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3">
                      <ChevronRight className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  variant={tier.recommended ? 'default' : 'outline'} 
                  className={`w-full h-12 rounded-none ${!tier.recommended && 'border-white/20'}`}
                  data-testid={`button-pricing-select-${tier.name.toLowerCase()}`}
                >
                  Inquire Now
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact / Footer */}
      <footer className="bg-background border-t border-white/10 pt-24 pb-12" id="contact">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            <div className="lg:col-span-2">
              <Link href="/" className="text-3xl font-bold tracking-tighter text-white block mb-6">
                NXT<span className="text-primary">.</span>
              </Link>
              <p className="text-lg text-muted-foreground max-w-md mb-8">
                Your trusted digital partner across Pakistan and the Gulf region. We build things that matter.
              </p>
              <Button size="lg" className="rounded-none h-14 px-8 text-lg" data-testid="button-footer-contact">
                Start a Project
              </Button>
            </div>
            
            <div>
              <h4 className="text-white font-bold mb-6">Contact Us</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <a href="mailto:info@nxtmedia.com" className="hover:text-white transition-colors">info@nxtmedia.com</a>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <a href="tel:+12092096276" className="hover:text-white transition-colors">+1 (209) 209 6276</a>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-primary shrink-0 mt-1" />
                  <span>125 S 10th St<br />Santa Paula, CA 93060</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6">Social</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} NXT Media. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
