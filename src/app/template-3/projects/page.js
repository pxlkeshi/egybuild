"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    codeName: "MHT-2024",
    title: "Marina Heights Tower",
    category: "Commercial",
    location: "Dubai Marina, UAE",
    consultant: "Atkins Engineering",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=800",
  },
  {
    id: 2,
    codeName: "PVE-2023",
    title: "Palm Villa Estate",
    category: "Residential",
    location: "Palm Jumeirah, UAE",
    consultant: "AECOM Middle East",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=800",
  },
  {
    id: 3,
    codeName: "JAL-2023",
    title: "Jebel Ali Logistics Hub",
    category: "Industrial",
    location: "Jebel Ali Free Zone, UAE",
    consultant: "Parsons International",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=800",
  },
  {
    id: 4,
    codeName: "DOT-2024",
    title: "DIFC Office Tower",
    category: "Fit-Out",
    location: "DIFC, Dubai",
    consultant: "Mott MacDonald",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
  },
  {
    id: 5,
    codeName: "BHR-2022",
    title: "Business Bay High-Rise",
    category: "Commercial",
    location: "Business Bay, Dubai",
    consultant: "WSP Middle East",
    image: "https://images.unsplash.com/photo-1565363887715-6a2e0e8e0f44?q=80&w=800",
  },
  {
    id: 6,
    codeName: "JVC-2023",
    title: "JVC Residential Complex",
    category: "Residential",
    location: "Jumeirah Village Circle, Dubai",
    consultant: "KEO International",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
  },
  {
    id: 7,
    codeName: "DIP-2022",
    title: "DIP Warehouse Facility",
    category: "Industrial",
    location: "Dubai Investment Park, UAE",
    consultant: "Jacobs Engineering",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=800",
  },
  {
    id: 8,
    codeName: "SZR-2024",
    title: "SZR Corporate Office",
    category: "Fit-Out",
    location: "Sheikh Zayed Road, Dubai",
    consultant: "Dar Al Handasah",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800",
  },
  {
    id: 9,
    codeName: "ADT-2023",
    title: "Abu Dhabi Tower",
    category: "Commercial",
    location: "Al Reem Island, Abu Dhabi",
    consultant: "Buro Happold",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=800",
  },
  {
    id: 10,
    codeName: "EMH-2022",
    title: "Emirates Hills Villa",
    category: "Residential",
    location: "Emirates Hills, Dubai",
    consultant: "Godwin Austen Johnson",
    image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=800",
  },
  {
    id: 11,
    codeName: "RUW-2023",
    title: "Ruwais Industrial Complex",
    category: "Industrial",
    location: "Ruwais, Abu Dhabi",
    consultant: "AESG Engineering",
    image: "https://images.unsplash.com/photo-1565636291267-c23a378b89a4?q=80&w=800",
  },
  {
    id: 12,
    codeName: "MCC-2024",
    title: "Mall of the Emirates Renovation",
    category: "Fit-Out",
    location: "Al Barsha, Dubai",
    consultant: "Benoy Architects",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=800",
  },
];

const categories = ["All", "Commercial", "Residential", "Industrial", "Fit-Out"];

export default function Template3Projects() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter((p) => p.category === activeCategory);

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
          opacity: 1, y: 0, stagger: 0.08, duration: 0.7, ease: "power2.out"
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

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <main className="bg-[#0a0e14] text-white min-h-screen overflow-x-hidden selection:bg-amber-500 selection:text-black">
      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-[#0a0e14] flex items-center justify-center transition-all duration-1000 ${isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <div className="text-5xl md:text-6xl font-bold text-white tracking-tight mb-2">EGYBUILD</div>
          <div className="text-[10px] tracking-[0.5em] text-amber-500">PROJECTS</div>
        </div>
      </div>

      {/* Navigation */}
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrollY > 80 ? "bg-[#0a0e14]/95 backdrop-blur-xl border-b border-white/5" : ""}`}
        style={{ opacity: 0, transform: "translateY(-20px)" }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 py-5 flex items-center justify-between">
          <Link href="/template-3" className="relative z-50 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <span className="text-black font-bold text-lg">E</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-xl font-bold text-white leading-none">EGYBUILD</div>
                <div className="text-[9px] tracking-[0.15em] text-white/40 uppercase">Construction LLC</div>
              </div>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-10">
            <Link href="/template-3" className="text-sm text-white/60 hover:text-amber-500 transition-all duration-300">
              Home
            </Link>
            <span className="text-sm text-amber-500">Projects</span>
          </div>

          <div className="hidden lg:flex items-center gap-5">
            <a href="tel:+97142345678" className="text-sm text-white/60 hover:text-white transition-colors">
              +971 4 234 5678
            </a>
            <Link href="/template-3#contact" className="px-6 py-3 bg-amber-500 text-black text-sm font-semibold hover:bg-amber-400 transition-all">
              Get Quote
            </Link>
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
            href="/template-3"
            className="text-4xl font-light py-4 border-b border-white/10 hover:text-amber-500 transition-colors"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <span className="text-4xl font-light py-4 border-b border-white/10 text-amber-500">
            Projects
          </span>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1920"
            alt="Construction"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e14] via-[#0a0e14]/80 to-[#0a0e14]" />
        </div>

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="max-w-2xl">
            <div className="overflow-hidden mb-6">
              <div className="hero-line opacity-0 translate-y-full flex items-center gap-3 text-amber-500">
                <div className="w-10 h-px bg-amber-500" />
                <span className="text-xs tracking-[0.3em] uppercase font-medium">Our Portfolio</span>
              </div>
            </div>

            <h1 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[1.1] tracking-tight mb-6">
              <span className="overflow-hidden block">
                <span className="hero-line block opacity-0 translate-y-full">Our</span>
              </span>
              <span className="overflow-hidden block">
                <span className="hero-line block opacity-0 translate-y-full text-amber-500">Projects</span>
              </span>
            </h1>

            <p className="hero-fade text-lg text-white/50 leading-relaxed max-w-xl opacity-0 translate-y-8">
              Explore our portfolio of landmark projects across commercial, residential, and industrial sectors throughout the UAE.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 border-y border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="hero-fade flex flex-wrap justify-center gap-3 opacity-0 translate-y-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-amber-500 text-black"
                    : "bg-white/5 text-white/60 border border-white/10 hover:border-amber-500/50 hover:text-amber-500"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="reveal mb-8">
            <p className="text-white/40 text-sm">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
              {activeCategory !== "All" && ` in ${activeCategory}`}
            </p>
          </div>

          <div className="reveal-stagger grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="reveal-item group cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e14] via-[#0a0e14]/30 to-transparent" />
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 text-xs bg-amber-500/20 text-amber-500 border border-amber-500/30 backdrop-blur-sm uppercase tracking-wider">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <div className="flex items-end justify-between">
                      <div>
                        <h3 className="text-lg font-bold mb-1 group-hover:text-amber-500 transition-colors">{project.title}</h3>
                        <p className="text-white/50 text-sm">{project.location}</p>
                      </div>
                      <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-amber-500 group-hover:border-amber-500 transition-all">
                        <svg className="w-4 h-4 text-white/50 group-hover:text-black transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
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

      {/* Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />

          {/* Modal Content */}
          <div
            className="relative bg-[#0d1219] border border-white/10 max-w-md w-full p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center text-white/40 hover:text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Category Tag */}
            <div className="mb-6">
              <span className="px-3 py-1 text-xs bg-amber-500/20 text-amber-500 border border-amber-500/30 uppercase tracking-wider">
                {selectedProject.category}
              </span>
            </div>

            {/* Project Details - Simple Text Format */}
            <div className="space-y-6">
              <div>
                <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-2">Code Name</div>
                <div className="text-2xl font-bold text-white">{selectedProject.codeName}</div>
              </div>

              <div className="w-full h-px bg-white/10" />

              <div>
                <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-2">Location</div>
                <div className="text-lg text-white">{selectedProject.location}</div>
              </div>

              <div className="w-full h-px bg-white/10" />

              <div>
                <div className="text-xs tracking-[0.2em] text-white/40 uppercase mb-2">Consultant</div>
                <div className="text-lg text-white">{selectedProject.consultant}</div>
              </div>
            </div>

            {/* Close Text */}
            <div className="mt-8 pt-6 border-t border-white/10">
              <button
                onClick={() => setSelectedProject(null)}
                className="w-full py-3 text-sm text-white/40 hover:text-amber-500 transition-colors"
              >
                Click anywhere to close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 bg-[#060810] border-t border-white/5">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-gradient-to-br from-amber-500 to-amber-600 flex items-center justify-center">
                <span className="text-black font-bold">E</span>
              </div>
              <div>
                <div className="text-lg font-bold text-white">EGYBUILD</div>
                <div className="text-[9px] tracking-widest text-white/40 uppercase">Construction LLC</div>
              </div>
            </div>

            <div className="text-sm text-white/30">
              &copy; {new Date().getFullYear()} Egybuild Construction LLC. All rights reserved.
            </div>

            <Link
              href="/template-3"
              className="flex items-center gap-2 text-sm text-white/40 hover:text-amber-500 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              Back to Home
            </Link>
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
