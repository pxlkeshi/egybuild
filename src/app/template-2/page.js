"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    id: "01",
    title: "Dubai Metro Extension",
    category: "Infrastructure",
    location: "Dubai, UAE",
    year: "2024",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80",
    size: "large",
  },
  {
    id: "02",
    title: "Industrial Zone MEP",
    category: "MEP Works",
    location: "Jebel Ali, UAE",
    year: "2024",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
    size: "small",
  },
  {
    id: "03",
    title: "Warehouse Complex",
    category: "Civil Works",
    location: "DIP, Dubai",
    year: "2023",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
    size: "small",
  },
  {
    id: "04",
    title: "Road & Drainage Network",
    category: "Infrastructure",
    location: "Abu Dhabi, UAE",
    year: "2023",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
    size: "medium",
  },
  {
    id: "05",
    title: "Power Substation",
    category: "MEP Works",
    location: "Sharjah, UAE",
    year: "2024",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    size: "medium",
  },
  {
    id: "06",
    title: "Logistics Hub Development",
    category: "Logistics",
    location: "Dubai South",
    year: "2024",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
    size: "small",
  },
];

const services = [
  {
    num: "01",
    title: "Civil Works",
    description: "Complete civil engineering solutions including excavation, foundations, structural concrete, steel works, and building construction for industrial and commercial projects.",
    capabilities: ["Excavation & Earthworks", "Foundations & Piling", "Structural Concrete", "Steel Structures"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    num: "02",
    title: "MEP Services",
    description: "Comprehensive mechanical, electrical, and plumbing installations for industrial facilities, warehouses, and infrastructure projects. From HVAC to high-voltage systems.",
    capabilities: ["HVAC & Ventilation", "Electrical Systems", "Plumbing Networks", "Fire Fighting Systems"],
    image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80",
  },
  {
    num: "03",
    title: "Infrastructure Works",
    description: "Large-scale infrastructure development including roads, bridges, drainage systems, utilities networks, and public works across the UAE region.",
    capabilities: ["Roads & Highways", "Bridges & Culverts", "Drainage Systems", "Utility Networks"],
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
  },
  {
    num: "04",
    title: "Equipment & Logistics",
    description: "Heavy equipment supply, crane operations, material logistics, and site management services. We provide the machinery and expertise to keep projects moving.",
    capabilities: ["Heavy Equipment", "Crane Services", "Material Transport", "Site Logistics"],
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=800&q=80",
  },
];

const stats = [
  { value: "250", suffix: "+", label: "Projects Delivered" },
  { value: "18", suffix: "+", label: "Years Experience" },
  { value: "120", suffix: "+", label: "Heavy Equipment" },
  { value: "500", suffix: "+", label: "Workforce" },
];

const equipment = [
  "Excavators", "Bulldozers", "Cranes", "Loaders",
  "Dump Trucks", "Graders", "Compactors", "Generators"
];

const clients = [
  "Dubai Municipality", "RTA", "DEWA", "Transguard",
  "ENOC", "DP World", "Etisalat", "ADNOC"
];

export default function GreenOasisPage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const navRef = useRef(null);

  useEffect(() => {
    const initAnimations = async () => {
      const gsapModule = await import("gsap");
      const gsap = gsapModule.default;
      const { ScrollTrigger } = await import("gsap/dist/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      gsap.to(navRef.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out" });

      const heroTl = gsap.timeline({ delay: 0.3 });
      heroTl
        .to(".hero-line", { y: 0, opacity: 1, stagger: 0.1, duration: 1, ease: "power3.out" })
        .to(".hero-fade", { opacity: 1, y: 0, stagger: 0.08, duration: 0.8, ease: "power2.out" }, "-=0.5");

      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, {
          scrollTrigger: { trigger: el, start: "top 85%" },
          opacity: 1, y: 0, duration: 1, ease: "power3.out"
        });
      });

      gsap.utils.toArray(".reveal-stagger").forEach((container) => {
        const children = container.querySelectorAll(".reveal-item");
        gsap.fromTo(children, { opacity: 0, y: 40 }, {
          scrollTrigger: { trigger: container, start: "top 80%" },
          opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "power2.out"
        });
      });

      gsap.utils.toArray(".parallax-img").forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.5 },
          y: -100, ease: "none"
        });
      });
    };

    const timer = setTimeout(() => setIsLoaded(true), 100);
    initAnimations();

    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <main className="bg-[#F8F7F4] text-[#1a1a1a] overflow-x-hidden selection:bg-orange-600 selection:text-white">
      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center transition-all duration-1000 ${isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <div className="text-5xl md:text-7xl font-light text-white tracking-tight mb-4">EgyBuild</div>
          <div className="text-xs tracking-[0.4em] text-orange-500 uppercase">General Contracting</div>
        </div>
      </div>

      {/* Navigation */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 100 ? "bg-[#1a1a1a]/95 backdrop-blur-md" : ""
          }`}
        style={{ opacity: 0, transform: "translateY(-20px)" }}
      >
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <a href="#" className="relative z-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 flex items-center justify-center">
                <span className="text-lg font-bold text-white">GO</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-medium tracking-tight text-white">EgyBuild</span>
                <span className="block text-[10px] tracking-[0.15em] text-white/50 uppercase">General Contracting</span>
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            <a
              href="/template-2/projects"
              className="text-sm tracking-wide text-white/70 hover:text-white transition-colors duration-300"
            >
              Projects
            </a>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <a href="tel:+97143456789" className="text-sm text-white/60">
              +971 4 345 6789
            </a>
            <a href="#contact" className="px-6 py-2.5 bg-orange-600 text-white text-sm tracking-wide hover:bg-orange-700 transition-all duration-300">
              Get Quote
            </a>
          </div>

          <button
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[4px]" : ""}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[4px]" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-[#1a1a1a] z-40 transition-all duration-700 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col justify-center h-full px-8">
          <a
            href="/template-2/projects"
            className={`text-4xl sm:text-5xl font-light text-white py-4 border-b border-white/10 transition-all duration-500 ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end pb-16 md:pb-24 pt-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
            alt="Construction site"
            className="w-full h-full object-cover scale-110 parallax-img"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/70 to-[#1a1a1a]/40" />
        </div>

        <div className="relative max-w-[1600px] mx-auto px-6 md:px-12 w-full text-white">
          <div className="overflow-hidden mb-4">
            <p className="hero-line text-sm tracking-[0.3em] text-orange-500 uppercase opacity-0 translate-y-full">
              Civil Works · MEP · Infrastructure · Logistics
            </p>
          </div>

          <h1 className="text-[clamp(2.5rem,10vw,9rem)] font-extralight leading-[0.9] tracking-[-0.03em] mb-8">
            <span className="overflow-hidden block">
              <span className="hero-line block opacity-0 translate-y-full">Engineering</span>
            </span>
            <span className="overflow-hidden block">
              <span className="hero-line block opacity-0 translate-y-full">
                <span className="italic font-light text-orange-400">tomorrow's</span>
              </span>
            </span>
            <span className="overflow-hidden block">
              <span className="hero-line block opacity-0 translate-y-full">infrastructure.</span>
            </span>
          </h1>

          <div className="grid md:grid-cols-2 gap-8 md:gap-16 max-w-4xl">
            <p className="hero-fade text-lg md:text-xl text-white/60 font-light leading-relaxed opacity-0 translate-y-8">
              From civil construction to MEP systems, infrastructure development to heavy equipment logistics — we deliver complex projects across the UAE.
            </p>
            <div className="hero-fade flex flex-col sm:flex-row gap-4 opacity-0 translate-y-8">
              <a href="#projects" className="group inline-flex items-center gap-4">
                <span className="w-14 h-14 border border-white/30 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all duration-300">
                  <svg className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
                <span className="text-sm tracking-wide border-b border-white/30 pb-1 group-hover:border-white transition-colors">View Projects</span>
              </a>
            </div>
          </div>

          <div className="hero-fade grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mt-16 pt-8 border-t border-white/10 opacity-0 translate-y-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl lg:text-5xl font-extralight tracking-tight">
                  {stat.value}<span className="text-orange-500">{stat.suffix}</span>
                </div>
                <div className="text-xs tracking-[0.15em] text-white/40 uppercase mt-2">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-orange-500/50 to-transparent" />
        </div>
      </section>

      {/* Image Strip - Industrial/Construction focused */}
      <section className="grid grid-cols-4 md:grid-cols-8 gap-0">
        {[
          "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&q=80",
          "https://images.unsplash.com/photo-1541976590-713941681591?w=400&q=80",
          "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=400&q=80",
          "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=400&q=80",
          "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=400&q=80",
          "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&q=80",
          "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=400&q=80",
          "https://images.unsplash.com/photo-1553413077-190dd305871c?w=400&q=80",
        ].map((src, i) => (
          <div key={i} className="aspect-square overflow-hidden">
            <img src={src} alt="Project" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
          </div>
        ))}
      </section>

      {/* About Section */}
      <section id="about" className="py-24 md:py-40">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left - Images */}
            <div className="reveal relative">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1541976590-713941681591?w=800&q=80"
                      alt="Construction crane"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <div className="col-span-5 pt-16">
                  <div className="aspect-square overflow-hidden mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80"
                      alt="Construction workers"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] bg-[#1a1a1a] flex items-center justify-center p-6">
                    <div className="text-center text-white">
                      <div className="text-4xl font-extralight mb-1">18+</div>
                      <div className="text-xs tracking-widest text-orange-500 uppercase">Years</div>
                    </div>
                  </div>
                </div>
              </div>
              {/* Floating element */}
              <div className="absolute -bottom-8 -right-4 md:right-8 bg-orange-600 text-white p-6 md:p-8 max-w-xs">
                <p className="text-sm font-light leading-relaxed">
                  "Building the infrastructure that powers progress across the UAE and beyond."
                </p>
                <p className="text-xs text-white/70 mt-4">— EgyBuild Leadership</p>
              </div>
            </div>

            {/* Right - Content */}
            <div className="lg:pt-12">
              <div className="reveal">
                <p className="text-sm tracking-[0.2em] text-orange-600 uppercase mb-4">About EgyBuild</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight mb-8">
                  Heavy civil<br />
                  <span className="italic font-light">& infrastructure</span><br />
                  specialists.
                </h2>
              </div>

              <div className="space-y-6 reveal">
                <p className="text-xl md:text-2xl font-light leading-relaxed text-[#1a1a1a]/70">
                  EgyBuild General Contracting is a leading civil works and infrastructure
                  contractor delivering large-scale projects across the UAE.
                </p>
                <p className="text-lg text-[#1a1a1a]/50 leading-relaxed">
                  With a fleet of 120+ heavy equipment, 500+ skilled workforce, and 18 years of
                  experience, we execute complex civil works, MEP installations, road infrastructure,
                  and logistics solutions. From groundbreaking to handover, we deliver on time and on budget.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-12 pt-12 border-t border-[#1a1a1a]/10 reveal-stagger">
                {["Civil Works", "MEP Systems", "Infrastructure", "Logistics", "Equipment Rental", "Project Management"].map((item, i) => (
                  <div key={i} className="reveal-item flex items-center gap-3">
                    <span className="w-2 h-2 bg-orange-600" />
                    <span className="text-sm tracking-wide">{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-12 reveal">
                <a href="#services" className="inline-flex items-center gap-3 text-sm tracking-wide group">
                  <span className="border-b border-[#1a1a1a]/30 pb-1 group-hover:border-orange-600 group-hover:text-orange-600 transition-colors">Explore our capabilities</span>
                  <span className="w-8 h-px bg-[#1a1a1a]/30 group-hover:w-12 group-hover:bg-orange-600 transition-all duration-300" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Typography Section */}
      <section className="py-16 md:py-24 bg-[#1a1a1a] overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-[clamp(2.5rem,10vw,8rem)] font-extralight text-white/10 leading-none tracking-tighter">
            <span>Civil</span>
            <span className="italic text-orange-500/20">MEP</span>
            <span>Roads</span>
            <span className="italic text-orange-500/20">Bridges</span>
            <span>Logistics</span>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-40">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-20 mb-16 lg:mb-24 reveal">
            <div>
              <p className="text-sm tracking-[0.2em] text-orange-600 uppercase mb-4">Our Capabilities</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight">
                End-to-end<br />
                <span className="italic font-light">contracting</span><br />
                solutions.
              </h2>
            </div>
            <div className="lg:pt-16">
              <p className="text-xl text-[#1a1a1a]/50 font-light leading-relaxed">
                From site preparation to final commissioning, we provide integrated civil works,
                MEP installations, and infrastructure development services.
              </p>
            </div>
          </div>

          {/* Services Grid */}
          <div className="space-y-1 reveal-stagger">
            {services.map((service, i) => (
              <div
                key={i}
                className="reveal-item group cursor-pointer"
                onClick={() => setActiveService(activeService === i ? -1 : i)}
              >
                <div className={`grid lg:grid-cols-2 gap-0 transition-all duration-500 border border-[#1a1a1a]/5 ${activeService === i ? "bg-[#1a1a1a] text-white" : "bg-white hover:bg-[#f5f5f0]"}`}>
                  {/* Content */}
                  <div className="p-8 md:p-12">
                    <div className="flex items-start justify-between mb-6">
                      <span className={`text-sm font-mono transition-colors duration-300 ${activeService === i ? "text-orange-500" : "text-orange-600"}`}>{service.num}</span>
                      <div className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${activeService === i ? "border-white/20 bg-orange-600 text-white rotate-45" : "border-[#1a1a1a]/10"}`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl lg:text-4xl font-light mb-4 group-hover:italic transition-all duration-300">
                      {service.title}
                    </h3>
                    <p className={`font-light leading-relaxed mb-6 transition-colors duration-300 ${activeService === i ? "text-white/60" : "text-[#1a1a1a]/50"}`}>
                      {service.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 transition-opacity duration-500 ${activeService === i ? "opacity-100" : "opacity-60"}`}>
                      {service.capabilities.map((cap, j) => (
                        <span key={j} className={`px-3 py-1.5 text-xs tracking-wide transition-colors duration-300 ${activeService === i ? "border border-white/20 text-white/70" : "border border-[#1a1a1a]/10 text-[#1a1a1a]/60"}`}>
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Image */}
                  <div className={`aspect-[4/3] lg:aspect-auto overflow-hidden transition-opacity duration-500 ${activeService === i ? "opacity-100" : "opacity-70"}`}>
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment Section */}
      <section id="equipment" className="py-24 md:py-40 bg-[#1a1a1a] text-white">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="reveal">
              <p className="text-sm tracking-[0.2em] text-orange-500 uppercase mb-4">Equipment Fleet</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight mb-8">
                120+ heavy<br />
                <span className="italic font-light">equipment</span><br />
                ready to deploy.
              </h2>
              <p className="text-xl text-white/50 font-light leading-relaxed mb-8">
                Our extensive fleet of modern equipment ensures we can handle any project scale.
                From excavators to tower cranes, we have the machinery to get the job done.
              </p>

              <div className="grid grid-cols-2 gap-4 reveal-stagger">
                {equipment.map((item, i) => (
                  <div key={i} className="reveal-item flex items-center gap-3 py-3 border-b border-white/10">
                    <span className="w-1.5 h-1.5 bg-orange-500" />
                    <span className="text-sm text-white/70">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="reveal grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=600&q=80"
                    alt="Excavator"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-square bg-orange-600 flex items-center justify-center p-6">
                  <div className="text-center">
                    <div className="text-4xl font-extralight mb-1">24/7</div>
                    <div className="text-xs tracking-widest text-white/70 uppercase">Support</div>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="aspect-square overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=600&q=80"
                    alt="Crane"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="aspect-[3/4] overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=600&q=80"
                    alt="Heavy truck"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full Width Image Break */}
      <section className="relative h-[70vh] md:h-[90vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1920&q=80"
          alt="Road construction"
          className="w-full h-full object-cover parallax-img scale-110"
        />
        <div className="absolute inset-0 bg-[#1a1a1a]/70" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <p className="text-sm tracking-[0.3em] text-orange-500 uppercase mb-6">Track Record</p>
            <h2 className="text-5xl md:text-7xl lg:text-8xl font-extralight tracking-tight">
              250<span className="text-orange-500">+</span> Projects
            </h2>
            <p className="mt-6 text-lg text-white/60 font-light max-w-lg mx-auto">
              Infrastructure, civil works, and MEP installations delivered across the UAE
            </p>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-40">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 reveal">
            <div>
              <p className="text-sm tracking-[0.2em] text-orange-600 uppercase mb-4">Project Portfolio</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight">
                Featured<br />
                <span className="italic font-light">works.</span>
              </h2>
            </div>
            <p className="text-lg text-[#1a1a1a]/50 font-light max-w-md">
              A selection of our infrastructure, civil works, and MEP projects across the UAE.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-12 gap-4 reveal-stagger">
            <div className="reveal-item col-span-12 lg:col-span-8 group cursor-pointer">
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={projects[0].image}
                  alt={projects[0].title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-sm text-orange-400 mb-2">{projects[0].category} — {projects[0].year}</p>
                      <h3 className="text-2xl md:text-3xl font-light text-white">{projects[0].title}</h3>
                      <p className="text-white/50 mt-2">{projects[0].location}</p>
                    </div>
                    <div className="w-12 h-12 border border-white/30 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all duration-300">
                      <svg className="w-5 h-5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-span-12 lg:col-span-4 grid gap-4">
              {projects.slice(1, 3).map((project, i) => (
                <div key={i} className="reveal-item group cursor-pointer">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-xs text-orange-400 mb-1">{project.category}</p>
                      <h3 className="text-lg font-light text-white">{project.title}</h3>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {projects.slice(3, 6).map((project, i) => (
              <div key={i} className="reveal-item col-span-12 md:col-span-4 group cursor-pointer">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs text-orange-400 mb-1">{project.category} — {project.year}</p>
                    <h3 className="text-lg font-light text-white">{project.title}</h3>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center reveal">
            <a href="#" className="inline-flex items-center gap-4 text-sm tracking-wide group">
              <span className="border-b border-[#1a1a1a]/30 pb-1 group-hover:border-orange-600 group-hover:text-orange-600 transition-colors">View All Projects</span>
              <span className="w-8 h-px bg-[#1a1a1a]/30 group-hover:w-12 group-hover:bg-orange-600 transition-all duration-300" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 md:py-40 bg-orange-900 text-white overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="reveal">
              <p className="text-sm tracking-[0.2em] text-orange-400 uppercase mb-4">Why EgyBuild</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight mb-8">
                Trusted by<br />
                <span className="italic font-light">government</span><br />
                & enterprise.
              </h2>
              <p className="text-xl text-white/60 font-light leading-relaxed max-w-md">
                We work with the UAE's leading organizations on critical infrastructure and construction projects.
              </p>
            </div>

            <div className="reveal-stagger">
              <div className="grid gap-6">
                {[
                  { title: "Heavy Equipment Fleet", desc: "120+ owned equipment including excavators, cranes, and transport vehicles" },
                  { title: "Skilled Workforce", desc: "500+ trained engineers, technicians, and construction professionals" },
                  { title: "Safety Record", desc: "Zero major incidents with rigorous HSE protocols on all sites" },
                  { title: "On-Time Delivery", desc: "98% project completion rate within scheduled timelines" },
                ].map((item, i) => (
                  <div key={i} className="reveal-item border-l-2 border-orange-500/30 pl-6 hover:border-orange-400 transition-colors">
                    <h4 className="text-xl font-light mb-2">{item.title}</h4>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Marquee */}
      <section className="py-12 border-y border-[#1a1a1a]/10 overflow-hidden bg-white">
        <div className="flex animate-[marquee_30s_linear_infinite]">
          {[...clients, ...clients, ...clients].map((client, i) => (
            <div key={i} className="flex items-center shrink-0 px-10">
              <span className="text-xl md:text-2xl font-light text-[#1a1a1a]/20 whitespace-nowrap">{client}</span>
              <span className="mx-10 w-1.5 h-1.5 bg-orange-500/30" />
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="py-24 md:py-40 bg-[#f5f5f0]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16 lg:mb-24 reveal">
            <p className="text-sm tracking-[0.2em] text-orange-600 uppercase mb-4">Certifications & Compliance</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight">
              Quality &<br />
              <span className="italic font-light">safety first.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 reveal-stagger">
            {[
              { title: "ISO 9001:2015", desc: "Quality Management System certified operations" },
              { title: "ISO 14001:2015", desc: "Environmental Management System compliance" },
              { title: "OHSAS 18001", desc: "Occupational Health & Safety standards" },
              { title: "Dubai Municipality", desc: "Licensed contractor with Grade A rating" },
            ].map((cert, i) => (
              <div key={i} className="reveal-item text-center p-8 bg-white border border-[#1a1a1a]/5">
                <div className="w-16 h-16 bg-[#1a1a1a] text-white flex items-center justify-center mx-auto mb-6">
                  <span className="text-xl font-light">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-lg font-medium mb-2">{cert.title}</h3>
                <p className="text-[#1a1a1a]/50 text-sm">{cert.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-40 relative overflow-hidden bg-[#1a1a1a] text-white">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
            <div className="reveal">
              <p className="text-sm tracking-[0.2em] text-orange-500 uppercase mb-4">Get in Touch</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-extralight leading-[1.05] tracking-tight mb-8">
                Let's build<br />
                <span className="italic font-light">together.</span>
              </h2>
              <p className="text-xl text-white/50 font-light leading-relaxed mb-12 max-w-md">
                Ready to start your next infrastructure or construction project? Contact us for a consultation.
              </p>

              <div className="space-y-8">
                <div>
                  <p className="text-sm text-white/40 mb-2">Phone</p>
                  <a href="tel:+97143456789" className="text-xl font-light hover:text-orange-500 transition-colors">+971 4 345 6789</a>
                </div>
                <div>
                  <p className="text-sm text-white/40 mb-2">Email</p>
                  <a href="mailto:info@goc.ae" className="text-xl font-light hover:text-orange-500 transition-colors">info@goc.ae</a>
                </div>
                <div>
                  <p className="text-sm text-white/40 mb-2">Head Office</p>
                  <p className="text-xl font-light">Al Quoz Industrial Area 4<br />Dubai, United Arab Emirates</p>
                </div>
                <div>
                  <p className="text-sm text-white/40 mb-2">Working Hours</p>
                  <p className="text-xl font-light">Sat – Thu: 7:00 AM – 6:00 PM</p>
                </div>
              </div>

              <div className="flex gap-6 mt-12 pt-12 border-t border-white/10">
                {["LinkedIn", "Instagram", "Facebook"].map((social) => (
                  <a key={social} href="#" className="text-sm text-white/40 hover:text-orange-500 transition-colors">
                    {social}
                  </a>
                ))}
              </div>
            </div>

            <div className="reveal">
              <form className="bg-white/5 backdrop-blur-sm p-8 md:p-12 border border-white/10">
                <h3 className="text-xl font-light mb-8">Request a Quote</h3>
                <div className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm text-white/40 mb-2">Name *</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-orange-500 focus:outline-none transition-colors text-white EgyBuild:text-white/30"
                        EgyBuild="Your Name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-white/40 mb-2">Phone *</label>
                      <input
                        type="tel"
                        className="w-full bg-transparent border-b border-white/20 py-3 focus:border-orange-500 focus:outline-none transition-colors text-white EgyBuild:text-white/30"
                        EgyBuild="+971 XX XXX XXXX"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Email *</label>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b border-white/20 py-3 focus:border-orange-500 focus:outline-none transition-colors text-white EgyBuild:text-white/30"
                      EgyBuild="email@company.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Project Type</label>
                    <select className="w-full bg-transparent border-b border-white/20 py-3 focus:border-orange-500 focus:outline-none transition-colors text-white appearance-none cursor-pointer">
                      <option value="" className="bg-[#1a1a1a]">Select type...</option>
                      <option value="civil" className="bg-[#1a1a1a]">Civil Works</option>
                      <option value="mep" className="bg-[#1a1a1a]">MEP Services</option>
                      <option value="infrastructure" className="bg-[#1a1a1a]">Infrastructure</option>
                      <option value="equipment" className="bg-[#1a1a1a]">Equipment Rental</option>
                      <option value="other" className="bg-[#1a1a1a]">Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Project Details</label>
                    <textarea
                      rows={4}
                      className="w-full bg-transparent border-b border-white/20 py-3 focus:border-orange-500 focus:outline-none transition-colors resize-none text-white EgyBuild:text-white/30"
                      EgyBuild="Tell us about your project requirements..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-orange-600 text-white text-sm tracking-wide hover:bg-orange-700 transition-colors mt-4"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#111] text-white">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12 pb-12 border-b border-white/10">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-orange-600 flex items-center justify-center">
                  <span className="text-lg font-bold text-white">GO</span>
                </div>
                <div>
                  <span className="text-xl font-medium tracking-tight block">EgyBuild</span>
                  <span className="text-xs tracking-[0.1em] text-white/40 uppercase">General Contracting L.L.C</span>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                Leading civil works, MEP, and infrastructure contractor serving the UAE since 2006.
                Delivering excellence in construction and logistics.
              </p>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-white/30 uppercase mb-4">Quick Links</p>
              <div className="space-y-3">
                {["About", "Services", "Projects", "Equipment", "Contact"].map((link) => (
                  <a key={link} href={`#${link.toLowerCase()}`} className="block text-sm text-white/50 hover:text-white transition-colors">
                    {link}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.2em] text-white/30 uppercase mb-4">Services</p>
              <div className="space-y-3">
                {["Civil Works", "MEP Services", "Infrastructure", "Equipment & Logistics"].map((service) => (
                  <a key={service} href="#services" className="block text-sm text-white/50 hover:text-white transition-colors">
                    {service}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between gap-6">
            <div className="text-sm text-white/30">
              &copy; {new Date().getFullYear()} EgyBuild General Contracting L.L.C. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-white/30">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">HSE Policy</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@200;300;400;500;600&display=swap');

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }

        ::-webkit-scrollbar {
          width: 6px;
        }

        ::-webkit-scrollbar-track {
          background: #1a1a1a;
        }

        ::-webkit-scrollbar-thumb {
          background: #059669;
        }

        @media (max-width: 768px) {
          ::-webkit-scrollbar {
            display: none;
          }
        }
      `}</style>
    </main>
  );
}
