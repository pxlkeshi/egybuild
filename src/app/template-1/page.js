"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";

export default function Template1() {
  const [scrollY, setScrollY] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const initAnimations = async () => {
      const gsapModule = await import("gsap");
      const gsap = gsapModule.default;
      const { ScrollTrigger } = await import("gsap/dist/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      // Nav animation
      gsap.to(navRef.current, { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.5 });

      // Hero animations
      const heroTl = gsap.timeline({ delay: 0.6 });
      heroTl
        .to(".hero-line", { y: 0, opacity: 1, stagger: 0.15, duration: 1, ease: "power3.out" })
        .to(".hero-fade", { opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power2.out" }, "-=0.5");

      // Scroll reveal animations
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 60 }, {
          scrollTrigger: { trigger: el, start: "top 85%" },
          opacity: 1, y: 0, duration: 1, ease: "power3.out"
        });
      });

      // Stagger reveal for grids
      gsap.utils.toArray(".reveal-stagger").forEach((container) => {
        const children = container.querySelectorAll(".reveal-item");
        gsap.fromTo(children, { opacity: 0, y: 40 }, {
          scrollTrigger: { trigger: container, start: "top 80%" },
          opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "power2.out"
        });
      });

      // Parallax effect
      gsap.utils.toArray(".parallax-img").forEach((el) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 1.5 },
          y: -80, ease: "none"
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
    <div className="bg-[#FAF9F6] text-zinc-900 overflow-x-hidden">

      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-[#FAF9F6] flex items-center justify-center transition-all duration-1000 ${isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <div className="text-5xl md:text-7xl font-bold tracking-tighter text-zinc-900 mb-4">EGYBUILD</div>
          <div className="text-xs tracking-[0.4em] text-orange-500 uppercase">Construction & Development</div>
        </div>
      </div>

      {/* Navigation */}
      <nav 
        ref={navRef}
        className="fixed top-0 left-0 right-0 z-50 mix-blend-difference"
        style={{ opacity: 0, transform: "translateY(-20px)" }}
      >
        <div className="max-w-[1800px] mx-auto px-8 py-6 flex items-center justify-between">
          <a href="#" className="text-white text-2xl font-bold tracking-tighter">
            EGYBUILD
          </a>
          <div className="flex items-center gap-8">
            <Link href="/template-1/projects" className="text-white text-sm tracking-wide hover:opacity-60 transition-opacity">PROJECTS</Link>
          </div>
          <div className="text-white text-sm tracking-wide hidden lg:block">DUBAI, UAE</div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen relative flex items-end pb-20 pt-32">
        {/* Background Image */}
        <div
          className="absolute top-20 right-0 w-[60vw] h-[80vh] rounded-l-[4rem] overflow-hidden hero-fade"
          style={{ opacity: 0, transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <Image
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070"
            alt="Construction site"
            fill
            className="object-cover parallax-img scale-110"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-[#FAF9F6]"></div>
          <div className="absolute inset-0 bg-orange-500/20 mix-blend-multiply"></div>
        </div>
        <div className="absolute top-40 right-20 w-72 h-72 border border-orange-300 rounded-full opacity-40 hero-fade" style={{ opacity: 0 }}></div>
        <div className="absolute bottom-40 right-[30%] w-4 h-4 bg-zinc-900 rounded-full hero-fade" style={{ opacity: 0 }}></div>

        <div className="max-w-[1800px] mx-auto px-8 relative z-10 w-full">
          <div className="grid lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="overflow-hidden">
                <p className="hero-line text-sm tracking-[0.3em] text-zinc-500 mb-6" style={{ opacity: 0, transform: "translateY(100%)" }}>CONSTRUCTION & DEVELOPMENT</p>
              </div>
              <h1 className="text-[clamp(3rem,12vw,11rem)] font-bold leading-[0.85] tracking-tighter">
                <span className="overflow-hidden block">
                  <span className="hero-line block" style={{ opacity: 0, transform: "translateY(100%)" }}>WE</span>
                </span>
                <span className="overflow-hidden block">
                  <span className="hero-line block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-orange-600" style={{ opacity: 0, transform: "translateY(100%)" }}>BUILD</span>
                </span>
                <span className="overflow-hidden block">
                  <span className="hero-line block" style={{ opacity: 0, transform: "translateY(100%)" }}>DREAMS</span>
                </span>
              </h1>
            </div>
            <div className="lg:col-span-4 pb-4">
              <p className="hero-fade text-lg text-zinc-600 leading-relaxed mb-8 max-w-md" style={{ opacity: 0, transform: "translateY(30px)" }}>
                Transforming visions into architectural masterpieces across the UAE since 2009.
                We don't just construct buildings — we craft legacies.
              </p>
              <a href="#work" className="hero-fade group inline-flex items-center gap-4" style={{ opacity: 0, transform: "translateY(30px)" }}>
                <span className="text-sm font-medium tracking-wide">EXPLORE OUR WORK</span>
                <span className="w-12 h-12 rounded-full border-2 border-zinc-900 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all duration-300">
                  <svg className="w-5 h-5 rotate-45 group-hover:rotate-90 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Scrolling Ticker */}
        <div className="absolute bottom-0 left-0 right-0 py-4 bg-zinc-900 overflow-hidden">
          <div className="animate-marquee whitespace-nowrap flex">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="text-white/80 text-sm tracking-[0.2em] mx-8">
                RESIDENTIAL ✦ COMMERCIAL ✦ INDUSTRIAL ✦ RENOVATION ✦ FIT-OUT ✦
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Ticker */}
      <section className="py-20 border-b border-zinc-200">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="reveal-stagger flex flex-wrap justify-between items-center gap-12">
            <div className="reveal-item group">
              <span className="block text-7xl md:text-8xl font-bold tracking-tighter text-zinc-900 group-hover:text-orange-500 transition-colors duration-500">15<span className="text-orange-500">+</span></span>
              <span className="text-sm tracking-[0.2em] text-zinc-500">YEARS OF EXCELLENCE</span>
            </div>
            <div className="reveal-item hidden md:block w-px h-20 bg-zinc-300"></div>
            <div className="reveal-item group">
              <span className="block text-7xl md:text-8xl font-bold tracking-tighter text-zinc-900 group-hover:text-orange-500 transition-colors duration-500">200<span className="text-orange-500">+</span></span>
              <span className="text-sm tracking-[0.2em] text-zinc-500">PROJECTS DELIVERED</span>
            </div>
            <div className="reveal-item hidden md:block w-px h-20 bg-zinc-300"></div>
            <div className="reveal-item group">
              <span className="block text-7xl md:text-8xl font-bold tracking-tighter text-zinc-900 group-hover:text-orange-500 transition-colors duration-500">50<span className="text-orange-500">M</span></span>
              <span className="text-sm tracking-[0.2em] text-zinc-500">SQ.FT CONSTRUCTED</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section id="work" className="py-32">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="reveal flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
            <div>
              <span className="text-sm tracking-[0.3em] text-orange-500 block mb-4">FEATURED PROJECTS</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                Selected<br />Works
              </h2>
            </div>
            <p className="text-zinc-600 max-w-md text-lg leading-relaxed">
              Each project is a testament to our commitment to excellence, innovation, and the art of building.
            </p>
          </div>

          {/* Bento Grid */}
          <div className="reveal-stagger grid md:grid-cols-12 gap-4 md:gap-6">
            {/* Large Feature */}
            <div className="reveal-item md:col-span-8 group cursor-pointer">
              <div className="relative aspect-[16/10] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070"
                  alt="Marina Heights Tower"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                  <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs tracking-wider mb-4">COMMERCIAL</span>
                  <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight mb-2">Marina Heights</h3>
                  <p className="text-white/60">Dubai Marina — 45,000 sq.ft</p>
                </div>
                <div className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:scale-100 scale-50">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Tall Side */}
            <div className="reveal-item md:col-span-4 group cursor-pointer">
              <div className="relative aspect-[10/16] md:aspect-auto md:h-full rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075"
                  alt="Palm Villa"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block px-4 py-1.5 bg-orange-500 rounded-full text-white text-xs tracking-wider mb-4">RESIDENTIAL</span>
                  <h3 className="text-2xl md:text-3xl font-bold text-white tracking-tight mb-2">Palm Villa</h3>
                  <p className="text-white/80">Palm Jumeirah</p>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="md:col-span-4 group cursor-pointer">
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072"
                  alt="Jebel Ali Complex"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[8rem] md:text-[10rem] font-bold text-white/10">01</span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block px-4 py-1.5 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs tracking-wider mb-4">INDUSTRIAL</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">Jebel Ali Complex</h3>
                  <p className="text-white/60">Industrial Zone</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 group cursor-pointer">
              <div className="relative aspect-square bg-zinc-100 rounded-3xl overflow-hidden border border-zinc-200">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span className="text-6xl md:text-7xl font-bold tracking-tighter text-zinc-900 mb-4">12+</span>
                  <span className="text-sm tracking-[0.2em] text-zinc-500">MORE PROJECTS</span>
                  <span className="text-sm tracking-[0.2em] text-zinc-500">IN PORTFOLIO</span>
                  <div className="mt-6 w-12 h-12 rounded-full border-2 border-zinc-900 flex items-center justify-center group-hover:bg-zinc-900 group-hover:text-white transition-all">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 group cursor-pointer">
              <div className="relative aspect-square rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069"
                  alt="DIFC Office Tower"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                  <span className="inline-block px-4 py-1.5 bg-orange-500 rounded-full text-white text-xs tracking-wider mb-4">FIT-OUT</span>
                  <h3 className="text-2xl font-bold text-white tracking-tight mb-2">DIFC Office Tower</h3>
                  <p className="text-white/60">Downtown Dubai</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Philosophy */}
      <section id="about" className="py-32 bg-zinc-900 text-white relative overflow-hidden">
        {/* Background Text */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap pointer-events-none">
          <span className="text-[20vw] font-bold text-white/[0.02] tracking-tighter">EGYBUILD</span>
        </div>

        <div className="max-w-[1800px] mx-auto px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <span className="text-sm tracking-[0.3em] text-orange-500 block mb-6">OUR PHILOSOPHY</span>
              <h2 className="text-4xl md:text-6xl font-bold tracking-tighter leading-[1.1] mb-8">
                We believe in building
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600"> more than structures</span>
              </h2>
              <p className="text-xl text-zinc-400 leading-relaxed mb-8">
                At Egybuild, construction is an art form. Every project we undertake is a canvas where
                engineering precision meets creative vision. We don't just meet expectations — we redefine them.
              </p>
              <div className="flex flex-wrap gap-4">
                <span className="px-5 py-2.5 border border-zinc-700 rounded-full text-sm text-zinc-300 hover:border-orange-500 hover:text-orange-500 transition-colors cursor-default">Precision Engineering</span>
                <span className="px-5 py-2.5 border border-zinc-700 rounded-full text-sm text-zinc-300 hover:border-orange-500 hover:text-orange-500 transition-colors cursor-default">Sustainable Practices</span>
                <span className="px-5 py-2.5 border border-zinc-700 rounded-full text-sm text-zinc-300 hover:border-orange-500 hover:text-orange-500 transition-colors cursor-default">Innovation First</span>
              </div>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                    <Image
                      src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076"
                      alt="Construction worker"
                      fill
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-orange-500/20 mix-blend-multiply"></div>
                  </div>
                  <div className="aspect-square bg-zinc-800 rounded-2xl flex items-center justify-center p-6">
                    <div className="text-center">
                      <span className="block text-4xl font-bold mb-2">A+</span>
                      <span className="text-xs tracking-wider text-zinc-500">SAFETY RATING</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-12">
                  <div className="aspect-square bg-zinc-800 rounded-2xl flex items-center justify-center p-6">
                    <div className="text-center">
                      <span className="block text-4xl font-bold mb-2">ISO</span>
                      <span className="text-xs tracking-wider text-zinc-500">CERTIFIED</span>
                    </div>
                  </div>
                  <div className="aspect-[3/4] rounded-2xl overflow-hidden relative">
                    <Image
                      src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2131"
                      alt="Architecture blueprints"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
              {/* Floating Element */}
              <div className="absolute -top-6 -right-6 w-24 h-24 border-2 border-orange-500 rounded-full flex items-center justify-center bg-zinc-900">
                <span className="text-sm font-bold tracking-tight text-center">Since<br />2009</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="text-center mb-20">
            <span className="text-sm tracking-[0.3em] text-orange-500 block mb-4">WHAT WE DO</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">Our Services</h2>
          </div>

          <div className="space-y-0">
            {[
              { num: "01", title: "Main Contract", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?q=80&w=2076" },
              { num: "02", title: "MEP", img: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=2070" },
              { num: "03", title: "Commercial", img: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2134" },
              { num: "04", title: "Residential", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070" },
              { num: "05", title: "Industrial", img: "https://images.unsplash.com/photo-1565636291267-c23a378b89a4?q=80&w=2070" },
              { num: "06", title: "Fit-Out", img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2080" },
            ].map((service, i) => (
              <div
                key={i}
                className="group border-b border-zinc-200 py-8 md:py-12 cursor-pointer hover:bg-zinc-100/50 transition-colors px-4 -mx-4 relative overflow-hidden"
              >
                {/* Hover Image */}
                <div className="absolute right-8 top-1/2 -translate-y-1/2 w-64 h-40 rounded-xl overflow-hidden opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-8 group-hover:translate-x-0 pointer-events-none hidden lg:block">
                  <Image
                    src={service.img}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
                  <div className="flex items-center gap-6 md:gap-12">
                    <span className="text-sm text-orange-500 font-medium">{service.num}</span>
                    <h3 className="text-2xl md:text-4xl font-bold tracking-tight group-hover:translate-x-4 transition-transform duration-300">{service.title}</h3>
                  </div>
                  <div className="flex items-center gap-8 md:pl-20">
                    <div className="w-12 h-12 rounded-full border border-zinc-300 flex items-center justify-center group-hover:bg-orange-500 group-hover:border-orange-500 group-hover:text-white transition-all duration-300">
                      <svg className="w-5 h-5 -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Large CTA with Background Image */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=2067"
            alt="Construction"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/95 to-orange-500/90"></div>
        </div>

        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
        </div>

        <div className="max-w-[1800px] mx-auto px-8 text-center relative z-10">
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white leading-none mb-8">
            Let's Build<br />Together
          </h2>
          <p className="text-xl text-white/80 max-w-2xl mx-auto mb-12">
            Ready to transform your vision into reality? Let's start a conversation about your next project.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-4 bg-white text-zinc-900 px-8 py-4 rounded-full font-medium hover:bg-zinc-900 hover:text-white transition-all duration-300 group"
          >
            <span>START A PROJECT</span>
            <span className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center group-hover:bg-white group-hover:text-zinc-900 transition-all">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </span>
          </a>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-32">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
            <div>
              <span className="text-sm tracking-[0.3em] text-orange-500 block mb-4">THE PEOPLE</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none">
                Meet Our<br />Leadership
              </h2>
            </div>
            <p className="text-zinc-600 max-w-md text-lg leading-relaxed">
              Our experienced leadership team brings decades of combined expertise in construction and development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: "Ahmed Hassan", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=1974" },
              { name: "Sarah Mitchell", role: "Chief Architect", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=1976" },
              { name: "Omar Al-Rashid", role: "Project Director", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070" },
              { name: "Elena Petrova", role: "Design Lead", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=1961" },
            ].map((member, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="aspect-[3/4] rounded-2xl overflow-hidden relative mb-4">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity flex gap-3">
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-orange-500 transition-colors">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                    </a>
                    <a href="#" className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-orange-500 transition-colors">
                      <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                    </a>
                  </div>
                </div>
                <h3 className="text-xl font-semibold tracking-tight">{member.name}</h3>
                <p className="text-zinc-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-32 bg-zinc-100">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="max-w-4xl mx-auto text-center">
            <svg className="w-16 h-16 text-orange-500/30 mx-auto mb-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
            </svg>
            <p className="text-3xl md:text-5xl font-medium tracking-tight leading-tight mb-12">
              "Egybuild transformed our vision into a masterpiece. Their attention to detail and commitment to excellence is unmatched in the UAE."
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden relative">
                <Image
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1974"
                  alt="Client"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="text-left">
                <p className="font-semibold">Mohammed Al-Fahim</p>
                <p className="text-zinc-500 text-sm">CEO, Al-Fahim Holdings</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 bg-zinc-900 text-white">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="grid lg:grid-cols-2 gap-20">
            <div>
              <span className="text-sm tracking-[0.3em] text-orange-500 block mb-6">GET IN TOUCH</span>
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter leading-none mb-12">
                Let's talk<br />about your<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-orange-600">project</span>
              </h2>

              <div className="space-y-8">
                <div>
                  <span className="text-xs tracking-[0.2em] text-zinc-500 block mb-2">EMAIL</span>
                  <a href="mailto:info@egybuild.ae" className="text-2xl md:text-3xl font-medium hover:text-orange-500 transition-colors">info@egybuild.ae</a>
                </div>
                <div>
                  <span className="text-xs tracking-[0.2em] text-zinc-500 block mb-2">PHONE</span>
                  <a href="tel:+97142345678" className="text-2xl md:text-3xl font-medium hover:text-orange-500 transition-colors">+971 4 234 5678</a>
                </div>
                <div>
                  <span className="text-xs tracking-[0.2em] text-zinc-500 block mb-2">LOCATION</span>
                  <p className="text-2xl md:text-3xl font-medium">Dubai, UAE</p>
                </div>
              </div>
            </div>

            <div className="bg-zinc-800/50 rounded-3xl p-8 md:p-12">
              <form className="space-y-8">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <label className="text-xs tracking-[0.2em] text-zinc-500 block mb-3">NAME</label>
                    <input
                      type="text"
                      className="w-full bg-transparent border-b-2 border-zinc-700 pb-3 text-lg focus:border-orange-500 outline-none transition-colors placeholder:text-zinc-600"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-xs tracking-[0.2em] text-zinc-500 block mb-3">EMAIL</label>
                    <input
                      type="email"
                      className="w-full bg-transparent border-b-2 border-zinc-700 pb-3 text-lg focus:border-orange-500 outline-none transition-colors placeholder:text-zinc-600"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-zinc-500 block mb-3">PROJECT TYPE</label>
                  <select className="w-full bg-transparent border-b-2 border-zinc-700 pb-3 text-lg focus:border-orange-500 outline-none transition-colors text-zinc-400 cursor-pointer">
                    <option value="">Select project type</option>
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                    <option value="fitout">Fit-Out</option>
                    <option value="renovation">Renovation</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs tracking-[0.2em] text-zinc-500 block mb-3">MESSAGE</label>
                  <textarea
                    rows={4}
                    className="w-full bg-transparent border-b-2 border-zinc-700 pb-3 text-lg focus:border-orange-500 outline-none transition-colors resize-none placeholder:text-zinc-600"
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full bg-orange-500 text-white py-5 rounded-full text-lg font-medium hover:bg-orange-600 transition-colors flex items-center justify-center gap-3 group"
                >
                  <span>SEND MESSAGE</span>
                  <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-zinc-900 text-white border-t border-zinc-800">
        <div className="max-w-[1800px] mx-auto px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <span className="text-3xl font-bold tracking-tighter">EGYBUILD</span>

            <div className="flex flex-wrap items-center justify-center gap-8 text-sm text-zinc-500">
              <Link href="/template-1/projects" className="hover:text-white transition-colors">Projects</Link>
            </div>

            <div className="flex items-center gap-6">
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073z" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-zinc-700 flex items-center justify-center hover:border-orange-500 hover:text-orange-500 transition-colors">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
              </a>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
            <span>© 2024 Egybuild Construction LLC. All rights reserved.</span>
            <span>Crafted with precision in Dubai</span>
          </div>
        </div>
      </footer>

      {/* Back to Templates */}
      <Link
        href="/"
        className="fixed bottom-6 left-6 flex items-center gap-2 bg-zinc-900 text-white px-5 py-3 rounded-full text-sm font-medium hover:bg-orange-500 transition-colors shadow-2xl z-50"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Templates
      </Link>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
