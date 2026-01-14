"use client";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";

const projects = [
  {
    id: 1,
    codeName: "MARINA TOWER",
    location: "Dubai Marina, UAE",
    consultant: "Foster + Partners",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070",
  },
  {
    id: 2,
    codeName: "PALM RESIDENCE",
    location: "Palm Jumeirah, Dubai",
    consultant: "Zaha Hadid Architects",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075",
  },
  {
    id: 3,
    codeName: "JEBEL ALI HUB",
    location: "Jebel Ali Free Zone, Dubai",
    consultant: "Perkins+Will",
    category: "Industrial",
    image: "https://images.unsplash.com/photo-1587293852726-70cdb56c2866?q=80&w=2072",
  },
  {
    id: 4,
    codeName: "DIFC TOWER",
    location: "DIFC, Dubai",
    consultant: "Gensler",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069",
  },
  {
    id: 5,
    codeName: "CREEK VILLAS",
    location: "Dubai Creek Harbour",
    consultant: "SOM",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070",
  },
  {
    id: 6,
    codeName: "BUSINESS BAY PLAZA",
    location: "Business Bay, Dubai",
    consultant: "HOK",
    category: "Mixed-Use",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=2070",
  },
  {
    id: 7,
    codeName: "AL WASL MALL",
    location: "Al Wasl, Dubai",
    consultant: "Benoy",
    category: "Retail",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?q=80&w=2070",
  },
  {
    id: 8,
    codeName: "EMIRATES ESTATE",
    location: "Emirates Hills, Dubai",
    consultant: "SAOTA",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071",
  },
  {
    id: 9,
    codeName: "TECH PARK",
    location: "Dubai Silicon Oasis",
    consultant: "NBBJ",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1486718448742-163732cd1544?q=80&w=2134",
  },
  {
    id: 10,
    codeName: "HEALTHCARE CITY",
    location: "Dubai Healthcare City",
    consultant: "HDR",
    category: "Healthcare",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?q=80&w=2072",
  },
  {
    id: 11,
    codeName: "COASTAL HOTEL",
    location: "Jumeirah Beach Residence",
    consultant: "HKS Architects",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=2025",
  },
  {
    id: 12,
    codeName: "GREEN TOWER",
    location: "Downtown Dubai",
    consultant: "BIG - Bjarke Ingels Group",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?q=80&w=2074",
  }
];

export default function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...new Set(projects.map(p => p.category))];
  const filteredProjects = filter === "All" ? projects : projects.filter(p => p.category === filter);

  // Close modal on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [selectedProject]);

  return (
    <div className="bg-[#FAF9F6] text-zinc-900 min-h-screen">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FAF9F6]/80 backdrop-blur-xl border-b border-zinc-200">
        <div className="max-w-[1800px] mx-auto px-8 py-5 flex items-center justify-between">
          <Link href="/template-1" className="text-2xl font-bold tracking-tighter hover:text-orange-500 transition-colors">
            EGYBUILD
          </Link>
          <div className="flex items-center gap-8">
            <span className="text-sm text-zinc-500">{projects.length} Projects</span>
            <div className="w-px h-4 bg-zinc-300"></div>
            <span className="text-sm text-zinc-500">Dubai, UAE</span>
          </div>
        </div>
      </nav>

      {/* Hero Header */}
      <section className="pt-32 pb-16 px-8">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <Link href="/template-1" className="inline-flex items-center gap-2 text-orange-500 text-sm tracking-wide mb-6 hover:gap-3 transition-all">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                BACK TO HOME
              </Link>
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter leading-[0.9]">
                PROJECTS
              </h1>
            </div>
            <p className="text-zinc-500 text-lg max-w-md leading-relaxed lg:pb-4">
              Explore our diverse portfolio of completed projects across residential, commercial, and industrial sectors.
            </p>
          </div>
        </div>
      </section>

      {/* Filter */}
      <section className="px-8 pb-12 sticky top-[73px] z-30 bg-[#FAF9F6]">
        <div className="max-w-[1800px] mx-auto">
          <div className="flex flex-wrap gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? "bg-orange-500 text-white"
                    : "bg-white text-zinc-600 hover:bg-zinc-100 border border-zinc-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-8 pb-32">
        <div className="max-w-[1800px] mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer relative"
              >
                <div className="aspect-[4/3] rounded-2xl overflow-hidden relative bg-zinc-200">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-orange-500/0 group-hover:bg-orange-500/20 transition-colors duration-300"></div>
                  
                  {/* Code Name Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-white/10 backdrop-blur-md rounded-full text-white text-xs font-medium tracking-wider">
                      {project.codeName}
                    </span>
                  </div>

                  {/* View Button */}
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                    <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                      <svg className="w-5 h-5 text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-orange-300 transition-colors">
                      {project.codeName}
                    </h3>
                    <p className="text-sm text-zinc-400 mt-1">{project.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-8 border-t border-zinc-200 bg-white">
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <Link href="/template-1" className="text-2xl font-bold tracking-tighter hover:text-orange-500 transition-colors">EGYBUILD</Link>
          <span className="text-zinc-500 text-sm">© 2024 Egybuild Construction LLC. All rights reserved.</span>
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

      {/* Modal */}
      {selectedProject && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={() => setSelectedProject(null)}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/80 backdrop-blur-sm"></div>
          
          {/* Modal Content */}
          <div 
            className="relative bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center hover:bg-black/40 transition-colors text-white"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image */}
            <div className="md:w-1/2 aspect-video md:aspect-auto relative flex-shrink-0">
              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-white via-transparent to-transparent"></div>
            </div>

            {/* Details */}
            <div className="md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <div className="space-y-6">
                <div>
                  <span className="text-zinc-400 text-sm">Code Name</span>
                  <p className="text-2xl font-bold tracking-tight">{selectedProject.codeName}</p>
                </div>
                <div>
                  <span className="text-zinc-400 text-sm">Location</span>
                  <p className="text-2xl font-bold tracking-tight">{selectedProject.location}</p>
                </div>
                <div>
                  <span className="text-zinc-400 text-sm">Consultant</span>
                  <p className="text-2xl font-bold tracking-tight">{selectedProject.consultant}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
