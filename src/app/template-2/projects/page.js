"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    codeName: "METRO EXT",
    location: "Dubai Marina, UAE",
    consultant: "Parsons International",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200&q=80",
  },
  {
    id: 2,
    codeName: "IND ZONE MEP",
    location: "Jebel Ali, UAE",
    consultant: "KEO International",
    category: "MEP Works",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
  {
    id: 3,
    codeName: "WH COMPLEX",
    location: "DIP, Dubai",
    consultant: "Dar Al-Handasah",
    category: "Civil Works",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80",
  },
  {
    id: 4,
    codeName: "RD NETWORK",
    location: "Abu Dhabi, UAE",
    consultant: "AECOM",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=800&q=80",
  },
  {
    id: 5,
    codeName: "PWR STATION",
    location: "Sharjah, UAE",
    consultant: "Atkins",
    category: "MEP Works",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  },
  {
    id: 6,
    codeName: "LOG HUB",
    location: "Dubai South",
    consultant: "WSP Global",
    category: "Logistics",
    image: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    id: 7,
    codeName: "BRIDGE PROJ",
    location: "Ras Al Khaimah",
    consultant: "Mott MacDonald",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1541976590-713941681591?w=800&q=80",
  },
  {
    id: 8,
    codeName: "FACTORY MEP",
    location: "KIZAD, Abu Dhabi",
    consultant: "Jacobs Engineering",
    category: "MEP Works",
    image: "https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&q=80",
  },
  {
    id: 9,
    codeName: "PORT INFRA",
    location: "Fujairah, UAE",
    consultant: "Bechtel",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?w=800&q=80",
  },
  {
    id: 10,
    codeName: "UTIL TUNNEL",
    location: "Dubai, UAE",
    consultant: "Arup",
    category: "Civil Works",
    image: "https://images.unsplash.com/photo-1580901368919-7738efb0f87e?w=800&q=80",
  },
  {
    id: 11,
    codeName: "DRAIN SYS",
    location: "Ajman, UAE",
    consultant: "Stantec",
    category: "Infrastructure",
    image: "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&q=80",
  },
  {
    id: 12,
    codeName: "IND PARK",
    location: "Umm Al Quwain",
    consultant: "Ramboll",
    category: "Civil Works",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
];

export default function Template2Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");
  const [isLoaded, setIsLoaded] = useState(false);

  const categories = ["All", ...new Set(projects.map((p) => p.category))];
  const filteredProjects = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedProject]);

  return (
    <main className="bg-[#F8F7F4] text-[#1a1a1a] min-h-screen selection:bg-orange-600 selection:text-white">
      {/* Loader */}
      <div className={`fixed inset-0 z-[100] bg-[#1a1a1a] flex items-center justify-center transition-all duration-1000 ${isLoaded ? "opacity-0 pointer-events-none" : "opacity-100"}`}>
        <div className="text-center">
          <div className="text-5xl md:text-7xl font-light text-white tracking-tight mb-4">EgyBuild</div>
          <div className="text-xs tracking-[0.4em] text-orange-500 uppercase">Projects</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a1a]">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <Link href="/template-2" className="relative z-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-600 flex items-center justify-center">
                <span className="text-lg font-bold text-white">GO</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-lg font-medium tracking-tight text-white">EgyBuild</span>
                <span className="block text-[10px] tracking-[0.15em] text-white/50 uppercase">General Contracting</span>
              </div>
            </div>
          </Link>
          <div className="flex items-center gap-8">
            <span className="text-sm text-white/50">{projects.length} Projects</span>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="pt-32 pb-16 px-6 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <Link href="/template-2" className="inline-flex items-center gap-2 text-orange-500 text-sm tracking-wide mb-8 hover:gap-3 transition-all">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-[clamp(3rem,10vw,8rem)] font-extralight leading-[0.9] tracking-tight mb-8">
            Project<br />
            <span className="italic font-light">Portfolio.</span>
          </h1>
          <p className="text-xl text-[#1a1a1a]/50 font-light max-w-xl">
            A selection of our infrastructure, civil works, and MEP projects across the UAE.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="px-6 md:px-12 pb-12 sticky top-[73px] z-30 bg-[#F8F7F4]">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 text-sm tracking-wide transition-all duration-300 ${
                  filter === cat
                    ? "bg-[#1a1a1a] text-white"
                    : "bg-transparent text-[#1a1a1a]/60 border border-[#1a1a1a]/10 hover:border-[#1a1a1a]/30"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-6 md:px-12 pb-32">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.codeName}
                    className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-[#1a1a1a]/20 to-transparent" />
                  
                  {/* View Button */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-12 h-12 border border-white/30 flex items-center justify-center group-hover:bg-orange-600 group-hover:border-orange-600 transition-all">
                      <svg className="w-5 h-5 text-white -rotate-45 group-hover:rotate-0 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-xs text-orange-400 mb-2">{project.category}</p>
                    <h3 className="text-xl font-light text-white">{project.codeName}</h3>
                    <p className="text-white/50 text-sm mt-1">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-[#1a1a1a] text-white">
        <div className="max-w-[1600px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/template-2" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-600 flex items-center justify-center">
              <span className="text-lg font-bold text-white">GO</span>
            </div>
            <span className="text-lg font-medium tracking-tight">EgyBuild</span>
          </Link>
          <span className="text-white/40 text-sm">© 2024 EgyBuild General Contracting L.L.C.</span>
        </div>
      </footer>

      {/* Back to Templates */}
      <Link 
        href="/" 
        className="fixed bottom-6 left-6 flex items-center gap-2 bg-orange-600 text-white px-5 py-3 text-sm tracking-wide hover:bg-orange-700 transition-colors shadow-2xl z-50"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Templates
      </Link>

      {/* Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedProject(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-[#1a1a1a]/90 backdrop-blur-sm" />
          
          {/* Modal Content */}
          <div 
            className="relative bg-[#F8F7F4] max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-12 h-12 bg-[#1a1a1a] flex items-center justify-center hover:bg-orange-600 transition-colors text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            <div className="md:w-1/2 aspect-video md:aspect-auto relative flex-shrink-0">
              <img
                src={selectedProject.image}
                alt={selectedProject.codeName}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Details */}
            <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
              <div className="space-y-8">
                <div>
                  <p className="text-sm text-[#1a1a1a]/40 mb-2">Code Name</p>
                  <p className="text-3xl font-light tracking-tight">{selectedProject.codeName}</p>
                </div>
                <div>
                  <p className="text-sm text-[#1a1a1a]/40 mb-2">Location</p>
                  <p className="text-3xl font-light tracking-tight">{selectedProject.location}</p>
                </div>
                <div>
                  <p className="text-sm text-[#1a1a1a]/40 mb-2">Consultant</p>
                  <p className="text-3xl font-light tracking-tight">{selectedProject.consultant}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
      `}</style>
    </main>
  );
}
