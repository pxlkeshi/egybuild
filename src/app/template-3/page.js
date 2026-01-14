"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const services = [
  {
    num: "01",
    title: "Main Contract",
    description: "Complete turnkey construction solutions from ground-up development to final handover. We manage every aspect of your project with precision and expertise.",
    capabilities: ["Design-Build", "Project Management", "Quality Assurance", "Timely Delivery"],
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=800",
  },
  {
    num: "02",
    title: "MEP Services",
    description: "Comprehensive Mechanical, Electrical, and Plumbing solutions for commercial, residential, and industrial projects with cutting-edge technology integration.",
    capabilities: ["HVAC Systems", "Electrical Works", "Plumbing & Drainage", "Fire Fighting"],
    image: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=800",
  },
  {
    num: "03",
    title: "Commercial",
    description: "Premium commercial construction including office towers, retail centers, hotels, and mixed-use developments that define Dubai's iconic skyline.",
    capabilities: ["Office Buildings", "Retail Spaces", "Hotels", "Mixed-Use"],
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800",
  },
  {
    num: "04",
    title: "Residential",
    description: "Luxury villas, apartments, and residential communities built with exceptional craftsmanship and attention to every detail for modern living.",
    capabilities: ["Luxury Villas", "Apartments", "Townhouses", "Communities"],
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
  },
  {
    num: "05",
    title: "Industrial",
    description: "State-of-the-art industrial facilities including warehouses, factories, and logistics centers engineered for operational excellence.",
    capabilities: ["Warehouses", "Factories", "Logistics Centers", "Cold Storage"],
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800",
  },
  {
    num: "06",
    title: "Fit-Out",
    description: "Interior fit-out and renovation services transforming spaces into functional, aesthetic environments that exceed expectations.",
    capabilities: ["Office Fit-Out", "Retail Fit-Out", "Hospitality", "Renovation"],
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800",
  },
];

const stats = [
  { value: "2009", suffix: "", label: "Established" },
  { value: "200", suffix: "+", label: "Projects" },
  { value: "15", suffix: "+", label: "Years Experience" },
  { value: "50", suffix: "M", label: "Sq.Ft Built" },
];

const projects = [
  {
    id: "01",
    title: "Marina Heights Tower",
    category: "Commercial",
    location: "Dubai Marina, UAE",
    scope: "45-story commercial tower",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200",
  },
  {
    id: "02",
    title: "Palm Villa Estate",
    category: "Residential",
    location: "Palm Jumeirah, UAE",
    scope: "Luxury waterfront villa",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
  },
  {
    id: "03",
    title: "Jebel Ali Logistics Hub",
    category: "Industrial",
    location: "Jebel Ali, UAE",
    scope: "120,000 sq.ft warehouse facility",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800",
  },
  {
    id: "04",
    title: "DIFC Office Tower",
    category: "Fit-Out",
    location: "DIFC, Dubai",
    scope: "Premium corporate interior",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
  },
];

const certifications = [
  { name: "ISO 9001", title: "Quality Management" },
  { name: "ISO 14001", title: "Environmental" },
  { name: "ISO 45001", title: "Health & Safety" },
];

const galleryImages = [
  { src: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=600", caption: "Tower Construction" },
  { src: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600", caption: "Site Operations" },
  { src: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=600", caption: "Architectural Design" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600", caption: "Villa Development" },
  { src: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=600", caption: "Commercial Tower" },
  { src: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=600", caption: "Modern Architecture" },
];

export default function Template3() {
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
        .to(".hero-line", { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: "power3.out" })
        .to(".hero-fade", { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power2.out" }, "-=0.6");

      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 50 }, {
          scrollTrigger: { trigger: el, start: "top 88%" },
          opacity: 1, y: 0, duration: 0.9, ease: "power3.out"
        });
      });

      gsap.utils.toArray(".reveal-stagger").forEach((container) => {
        const children = container.querySelectorAll(".reveal-item");
        gsap.fromTo(children, { opacity: 0, y: 30 }, {
          scrollTrigger: { trigger: container, start: "top 82%" },
          opacity: 1, y: 0, stagger: 0.1, duration: 0.7, ease: "power2.out"
        });
      });

      gsap.utils.toArray(".parallax-img").forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.5 },
          y: -60, ease: "none"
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
    <main className="bg-[#0a0e14] text-white overflow-x-hidden selection:bg-amber-500 selection:text-black">
      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-[#0a0e14] flex items-center justify-center transition-all duration-1000 ${isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <div className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-2">EGYBUILD</div>
          <div className="text-[10px] tracking-[0.5em] text-amber-500">CONSTRUCTION LLC</div>
        </div>
      </div>

      {/* Navigation */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 80 ? "bg-[#0a0e14]/95 backdrop-blur-xl border-b border-white/5" : ""
          }`}
        style={{ opacity: 0, transform: "translateY(-20px)" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <a href="#" className="relative z-50 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <span className="text-black font-bold text-lg">E</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-white leading-none">EGYBUILD</div>
                <div className="text-[9px] tracking-[0.15em] text-white/40 uppercase">Construction LLC</div>
              </div>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-10">
            <Link href="/template-3/projects" className="text-sm text-white/60 hover:text-amber-500 transition-all duration-300">
              Projects
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a href="tel:+97142345678" className="text-sm text-white/60 hover:text-white transition-colors">
              +971 4 234 5678
            </a>
            <a href="#contact" className="px-6 py-3 bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-all">
              Get Quote
            </a>
          </div>

          <button
            className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-1" : ""}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-1" : ""}`} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`lg:hidden fixed inset-0 bg-[#0a0e14] z-40 transition-all duration-500 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex flex-col justify-center h-full px-8">
          <Link
            href="/template-3/projects"
            className="text-4xl font-light py-4 border-b border-white/10 hover:text-amber-500 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Projects
          </Link>
          <a
            href="#contact"
            className="text-4xl font-light py-4 border-b border-white/10 hover:text-amber-500 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </a>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-end pb-20 lg:pb-32 pt-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920"
            alt="Construction Site"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/70 to-[#0a0e14]/30" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e14]/80 via-[#0a0e14]/40 to-transparent" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
          <div className="max-w-3xl">
            <div className="overflow-hidden mb-6">
              <div className="hero-line opacity-0 translate-y-full flex items-center gap-3 text-amber-500">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Premier Construction Company - Est. 2009</span>
              </div>
            </div>

            <h1 className="text-[clamp(2.5rem,8vw,6rem)] font-bold leading-[1] tracking-tight mb-8">
              <span className="overflow-hidden block">
                <span className="hero-line block opacity-0 translate-y-full">Building</span>
              </span>
              <span className="overflow-hidden block">
                <span className="hero-line block opacity-0 translate-y-full text-amber-500">Tomorrow's</span>
              </span>
              <span className="overflow-hidden block">
                <span className="hero-line block opacity-0 translate-y-full">Landmarks</span>
              </span>
            </h1>

            <p className="hero-fade text-lg md:text-xl text-white/50 leading-relaxed mb-10 max-w-xl opacity-0 translate-y-8">
              From concept to completion, we deliver exceptional construction projects across commercial, residential, and industrial sectors in the UAE.
            </p>

            <div className="hero-fade flex flex-wrap gap-4 opacity-0 translate-y-8">
              <Link href="/template-3/projects" className="group px-8 py-4 bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-all inline-flex items-center gap-3">
                View Projects
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
              <a href="#contact" className="px-8 py-4 border-2 border-white/30 text-white font-medium hover:bg-white/10 hover:border-white/50 transition-all">
                Contact Us
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="hero-fade grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 pt-10 border-t border-white/10 opacity-0 translate-y-8">
            {stats.map((stat, i) => (
              <div key={i}>
                <div className="text-3xl md:text-4xl font-bold text-white mb-1">
                  {stat.value}<span className="text-amber-500">{stat.suffix}</span>
                </div>
                <div className="text-xs tracking-widest text-white/40 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-3">
          <span className="text-[10px] tracking-[0.3em] text-white/30 uppercase">Scroll</span>
          <div className="w-px h-12 bg-gradient-to-b from-amber-500/60 to-transparent" />
        </div>
      </section>

      {/* Certifications */}
      <section className="py-8 bg-[#0d1219] border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8">
            <span className="text-xs tracking-widest text-white/30 uppercase">Certified Excellence</span>
            <div className="flex flex-wrap justify-center gap-10">
              {certifications.map((cert, i) => (
                <div key={i} className="text-center">
                  <div className="text-xl font-bold text-amber-500">{cert.name}</div>
                  <div className="text-xs text-white/40 mt-1">{cert.title}</div>
                </div>
              ))}
            </div>
            <span className="text-xs tracking-widest text-white/30 uppercase hidden md:block">Quality Assured</span>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Images */}
            <div className="reveal relative">
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7">
                  <div className="aspect-[3/4] overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=600"
                      alt="Construction site"
                      className="w-full h-full object-cover parallax-img"
                    />
                  </div>
                </div>
                <div className="col-span-5 pt-12">
                  <div className="aspect-square overflow-hidden mb-4">
                    <img
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=400"
                      alt="Architectural plans"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="aspect-[4/3] bg-gradient-to-br from-amber-500 to-amber-600 p-6 flex flex-col justify-end">
                    <div className="text-4xl font-bold text-black">15+</div>
                    <div className="text-sm text-black/70">Years of Excellence</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-24 h-24 border-l-2 border-b-2 border-amber-500/30" />
            </div>

            {/* Content */}
            <div className="reveal">
              <div className="flex items-center gap-3 text-amber-500 mb-6">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Our Story</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
                Building Dreams<br />
                <span className="text-amber-500">Across the UAE</span>
              </h2>

              <div className="space-y-5 mb-10">
                <p className="text-lg text-white/60 leading-relaxed">
                  Egybuild Construction LLC has been a <strong className="text-white">leading construction company</strong> in the UAE since 2009, delivering excellence across commercial, residential, and industrial sectors.
                </p>
                <p className="text-white/40 leading-relaxed">
                  Our commitment to quality, safety, and innovation has made us the trusted partner for iconic projects throughout Dubai and beyond. We don't just build structures - we create landmarks.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { value: "Dubai", label: "Headquarters" },
                  { value: "200+", label: "Projects Completed" },
                  { value: "ISO Certified", label: "Quality Systems" },
                  { value: "50M+", label: "Sq.Ft Constructed" },
                ].map((item, i) => (
                  <div key={i} className="border-l-2 border-amber-500/30 pl-4">
                    <div className="text-lg font-semibold text-white">{item.value}</div>
                    <div className="text-sm text-white/40">{item.label}</div>
                  </div>
                ))}
              </div>

              <a href="#services" className="inline-flex items-center gap-2 text-amber-500 font-medium hover:gap-3 transition-all">
                Explore Our Services
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 lg:py-32 bg-[#0d1219]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-12 mb-16 reveal">
            <div>
              <div className="flex items-center gap-3 text-amber-500 mb-6">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">What We Do</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Our<br />
                <span className="text-amber-500">Services</span>
              </h2>
            </div>
            <div className="lg:pt-8">
              <p className="text-white/50 text-lg leading-relaxed">
                Comprehensive construction solutions from concept to completion. We deliver excellence across every sector with precision engineering and innovative approaches.
              </p>
            </div>
          </div>

          {/* Services with Images */}
          <div className="space-y-4 reveal-stagger">
            {services.map((service, i) => (
              <div
                key={i}
                className={`reveal-item group cursor-pointer border border-white/5 hover:border-amber-500/30 transition-all duration-500 ${activeService === i ? 'border-amber-500/50 bg-white/[0.02]' : ''}`}
                onClick={() => setActiveService(i)}
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  {/* Image */}
                  <div className="aspect-video lg:aspect-auto overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className={`w-full h-full object-cover transition-all duration-700 ${activeService === i ? 'scale-105' : 'scale-100 opacity-70 group-hover:opacity-100'}`}
                    />
                  </div>

                  {/* Content */}
                  <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col justify-center">
                    <div className="flex items-start justify-between mb-4">
                      <span className="text-amber-500/40 text-sm font-medium">{service.num}</span>
                      <div className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 ${activeService === i ? 'border-amber-500 bg-amber-500 rotate-45' : 'border-white/20'}`}>
                        <svg className={`w-4 h-4 ${activeService === i ? 'text-black' : 'text-white/40'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                      </div>
                    </div>

                    <h3 className="text-2xl lg:text-3xl font-bold mb-3 group-hover:text-amber-500 transition-colors">{service.title}</h3>
                    <p className="text-white/40 leading-relaxed mb-6">{service.description}</p>

                    <div className="flex flex-wrap gap-2">
                      {service.capabilities.map((cap, j) => (
                        <span key={j} className="px-4 py-1.5 text-xs bg-white/5 text-white/50 border border-white/10 group-hover:border-amber-500/30 group-hover:text-amber-500/80 transition-colors">
                          {cap}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Width Image Break */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1920"
          alt="Modern architecture"
          className="w-full h-full object-cover parallax-img"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0e14] via-[#0a0e14]/60 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 w-full">
            <div className="max-w-xl">
              <div className="text-amber-500 text-xs tracking-[0.3em] uppercase mb-4">Our Promise</div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Quality <span className="text-amber-500">Without</span> Compromise
              </h2>
              <p className="text-white/50 text-lg leading-relaxed">
                Every project we undertake reflects our commitment to excellence, safety, and timely delivery. We build lasting relationships through trust and performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 reveal">
            <div>
              <div className="flex items-center gap-3 text-amber-500 mb-6">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Portfolio</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold">
                Featured<br />
                <span className="text-amber-500">Projects</span>
              </h2>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-4">
              <p className="text-white/50 max-w-md text-lg">
                Landmark projects that showcase our expertise across commercial, residential, and industrial sectors.
              </p>
              <Link href="/template-3/projects" className="inline-flex items-center gap-2 text-amber-500 font-medium hover:gap-3 transition-all">
                View All Projects
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 gap-6 reveal-stagger">
            {projects.map((project, i) => (
              <div key={i} className="reveal-item group cursor-pointer">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/40 to-transparent" />
                  <div className="absolute top-6 left-6">
                    <span className="px-3 py-1 text-xs bg-amber-500/20 text-amber-500 border border-amber-500/30 backdrop-blur-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="text-xl lg:text-2xl font-bold mb-1 group-hover:text-amber-500 transition-colors">{project.title}</h3>
                        <p className="text-white/50 text-sm">{project.location}</p>
                        <p className="text-white/30 text-sm mt-2">{project.scope}</p>
                      </div>
                      <div className="w-12 h-12 border border-white/20 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 transition-all">
                        <svg className="w-5 h-5 text-white/50 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 lg:py-32 bg-[#0d1219]">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="text-center mb-16 reveal">
            <div className="flex items-center justify-center gap-3 text-amber-500 mb-6">
              <div className="w-10 h-px bg-amber-500" />
              <span className="text-xs tracking-[0.3em] uppercase font-medium">Gallery</span>
              <div className="w-10 h-px bg-amber-500" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold">
              Our Work in <span className="text-amber-500">Action</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 reveal-stagger">
            {galleryImages.map((img, i) => (
              <div key={i} className={`reveal-item group cursor-pointer overflow-hidden ${i === 0 ? 'col-span-2 row-span-2' : ''}`}>
                <div className={`relative ${i === 0 ? 'aspect-square' : 'aspect-[4/3]'} overflow-hidden`}>
                  <img
                    src={img.src}
                    alt={img.caption}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-[#0a0e14]/0 group-hover:bg-[#0a0e14]/60 transition-all duration-300 flex items-center justify-center">
                    <span className="text-white text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity tracking-wide">
                      {img.caption}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team/Leadership */}
      <section className="py-24 lg:py-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="reveal">
              <div className="flex items-center gap-3 text-amber-500 mb-6">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Leadership</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Visionary<br />
                <span className="text-amber-500">Leadership</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-8">
                Our experienced leadership team brings decades of combined expertise in construction and development, guiding every project with strategic vision and operational excellence.
              </p>

              <div className="space-y-6">
                <div className="p-6 border-l-2 border-amber-500 bg-white/[0.02]">
                  <h4 className="text-xl font-bold mb-1">Ahmed Hassan</h4>
                  <p className="text-amber-500">CEO & Founder</p>
                </div>
                <p className="text-white/40 leading-relaxed pl-6 border-l-2 border-white/10">
                  With a vision to transform the UAE's construction landscape, Egybuild has grown from a local contractor to a premier construction company delivering iconic projects across the region.
                </p>
              </div>
            </div>

            <div className="reveal relative">
              <div className="aspect-[4/5] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800"
                  alt="Modern building"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 p-6 bg-amber-500">
                <div className="text-4xl font-bold text-black">2009</div>
                <div className="text-sm text-black/70">Established</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 lg:py-32 bg-[#0d1219] relative">
        <div className="absolute inset-0 opacity-10">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920"
            alt="Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="reveal">
              <div className="flex items-center gap-3 text-amber-500 mb-6">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Get in Touch</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Let's Build<br />
                <span className="text-amber-500">Together</span>
              </h2>
              <p className="text-white/50 text-lg leading-relaxed mb-10">
                Ready to start your next project? Contact us for a consultation and customized solutions.
              </p>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-white/40 mb-1">Phone</div>
                    <a href="tel:+97142345678" className="text-xl font-semibold hover:text-amber-500 transition-colors">+971 4 234 5678</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-white/40 mb-1">Email</div>
                    <a href="mailto:info@egybuild.ae" className="text-xl font-semibold hover:text-amber-500 transition-colors">info@egybuild.ae</a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
                    <svg className="w-6 h-6 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-sm text-white/40 mb-1">Address</div>
                    <p className="text-lg font-semibold">Dubai, UAE</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="reveal">
              <form className="bg-[#0a0e14] border border-white/10 p-8 lg:p-10">
                <h3 className="text-xl font-bold mb-6 text-amber-500">Request a Quote</h3>
                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-white/40 mb-2">Name</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition-colors" placeholder="Your name" />
                    </div>
                    <div>
                      <label className="block text-sm text-white/40 mb-2">Company</label>
                      <input type="text" className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition-colors" placeholder="Company name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Email</label>
                    <input type="email" className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition-colors" placeholder="email@company.com" />
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Project Type</label>
                    <select className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white/60 focus:border-amber-500 focus:outline-none transition-colors">
                      <option value="" className="bg-[#0a0e14]">Select a project type...</option>
                      <option value="commercial" className="bg-[#0a0e14]">Commercial</option>
                      <option value="residential" className="bg-[#0a0e14]">Residential</option>
                      <option value="industrial" className="bg-[#0a0e14]">Industrial</option>
                      <option value="fitout" className="bg-[#0a0e14]">Fit-Out</option>
                      <option value="mep" className="bg-[#0a0e14]">MEP Services</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-white/40 mb-2">Message</label>
                    <textarea rows={4} className="w-full bg-white/5 border border-white/10 px-4 py-3 text-white focus:border-amber-500 focus:outline-none transition-colors resize-none" placeholder="Tell us about your project..." />
                  </div>
                  <button type="submit" className="w-full py-4 bg-amber-500 text-black font-semibold hover:bg-amber-400 transition-all">
                    Submit Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#060810] border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                  <span className="text-black font-bold text-lg">E</span>
                </div>
                <div>
                  <div className="text-xl font-bold text-white">EGYBUILD</div>
                  <div className="text-[10px] tracking-widest text-white/40 uppercase">Construction LLC</div>
                </div>
              </div>
              <p className="text-white/40 text-sm leading-relaxed max-w-sm">
                A premier construction company delivering excellence across commercial, residential, and industrial sectors in the UAE since 2009.
              </p>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-5">Services</h4>
              <ul className="space-y-3 text-sm text-white/40">
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Main Contract</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">MEP Services</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Commercial</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Residential</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Industrial</a></li>
                <li><a href="#services" className="hover:text-amber-500 transition-colors">Fit-Out</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-semibold text-amber-500 uppercase tracking-wider mb-5">Contact</h4>
              <ul className="space-y-3 text-sm text-white/40">
                <li>Dubai, UAE</li>
                <li><a href="tel:+97142345678" className="hover:text-amber-500 transition-colors">+971 4 234 5678</a></li>
                <li><a href="mailto:info@egybuild.ae" className="hover:text-amber-500 transition-colors">info@egybuild.ae</a></li>
              </ul>
            </div>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/5">
            <div className="text-sm text-white/30">
              &copy; {new Date().getFullYear()} Egybuild Construction LLC. All rights reserved.
            </div>
            <div className="flex gap-6 text-sm text-white/30">
              <a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-amber-500 transition-colors">Terms</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Templates */}
      <Link
        href="/"
        className="fixed bottom-6 left-6 flex items-center gap-2 bg-amber-500 text-black px-5 py-3 text-sm font-medium hover:bg-amber-400 transition-colors shadow-2xl z-50"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Templates
      </Link>

      {/* Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

        html {
          scroll-behavior: smooth;
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #0a0e14;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #f59e0b, #d97706);
          border-radius: 4px;
        }

        @media (max-width: 768px) {
          ::-webkit-scrollbar {
            display: none;
          }
        }

        ::selection {
          background: #f59e0b;
          color: #000;
        }
      `}</style>
    </main>
  );
}
