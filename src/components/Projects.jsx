
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import qahwa from "../assets/images/projects/qahwa.png";
import dash from "../assets/images/projects/dash.png";

const projects = [
  {
    id: "qahwa",
    title: "Qahwa Roasters Storefront",
    category: "web",
    categoryLabel: "Website Development",
    image: qahwa,
    description:
      "Bilingual Arabic and English specialty coffee storefront with one-tap Apple Pay checkout and recurring bean subscriptions.",
    tags: ["Next.js", "Shopify", "Tailwind CSS"],
  },
  {
    id: "safa",
    title: "Safa Telemedicine Portal",
    category: "uiux",
    categoryLabel: "UI/UX Design",
    image: dash,
    description:
      "Patient-first appointment booking and video consultation interface designed to reduce drop-off during registration.",
    tags: ["Figma", "React"],
  },
  {
    id: "masar",
    title: "Masar Fleet & Logistics",
    category: "web",
    categoryLabel: "Website Development",
    image: qahwa,
    description:
      "Real-time shipment tracking web app and dispatch console built for regional freight operators.",
    tags: ["TypeScript", "PostgreSQL"],
  },
  {
    id: "albahr",
    title: "Al-Bahr Coastal Resort",
    category: "branding",
    categoryLabel: "Branding",
    image: qahwa,
    description:
      "Visual identity, typography system, and direct booking website for a boutique coastal retreat in Muscat.",
    tags: ["Brand System", "Webflow"],
  },
  {
    id: "dar",
    title: "Dar Residences Platform",
    category: "uiux",
    categoryLabel: "UI/UX Design",
    image: dash,
    description:
      "Interactive property search, neighborhood map filtering, and private viewing scheduler for modern residential developments.",
    tags: ["Figma", "Next.js"],
  },
];

const featuredProject = {
  id: "mizan",
  title: "Mizan Wealth & Treasury Portal",
  category: "Website Development & UI/UX",
  image: dash,
  description:
    "We redesigned and engineered a unified client portal for a Riyadh-based investment firm, simplifying multi-currency portfolio tracking and same-day reporting into an intuitive web experience.",
  tags: ["Next.js", "TypeScript", "Tailwind CSS", "Figma"],
};

const filters = [
  { label: "All Projects", value: "all" },
  { label: "Web Development", value: "web" },
  { label: "UI/UX Design", value: "uiux" },
  { label: "Branding", value: "branding" },
];

// Scroll Reveal Hook
function useReveal() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("is-visible");
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}

// Reveal Wrapper
function Reveal({ children, className = "", delay = 0 }) {
  const ref = useReveal();

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

// Section Heading
function SectionHeading({ eyebrow, title, description }) {
  return (
    <Reveal className="mb-10">
      {eyebrow && (
        <span className="mb-3 block text-sm font-semibold uppercase tracking-[0.18em] text-[#18B8B0]">
          {eyebrow}
        </span>
      )}

      <h2 className="section-title font-display text-3xl font-bold leading-tight text-[#0C4D5A] md:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 max-w-2xl text-[15px] leading-7 text-[#445A60]">
          {description}
        </p>
      )}

      <div className="heading-line mt-5 h-1 w-16 rounded-full bg-gradient-to-r from-[#18B8B0] to-[#E5B33E]" />
    </Reveal>
  );
}

// Project Modal
function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center bg-[#152C32]/65 p-4 backdrop-blur-md"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="modal-content relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#E2E0DA] bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="text-sm font-semibold text-[#18B8B0]">
              {project.categoryLabel || project.category}
            </span>

            <h3
              id="project-modal-title"
              className="mt-2 font-display text-2xl font-bold text-[#0C4D5A]"
            >
              {project.title}
            </h3>
          </div>

          <button
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#E2E0DA] text-xl text-[#0C4D5A] transition duration-300 hover:rotate-90 hover:bg-[#0C4D5A] hover:text-white"
          >
            ×
          </button>
        </div>

        <div className="mb-5 aspect-[16/9] overflow-hidden rounded-xl bg-[#EDEAE3]">
          <img
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        </div>

        <p className="text-[15px] leading-7 text-[#445A60]">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[#F6F4F0] px-4 py-2 text-xs font-medium text-[#445A60] transition duration-300 hover:bg-[#DCE6E5] hover:text-[#0C4D5A]"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3">
          <button
            onClick={onClose}
            className="rounded-full border border-[#E2E0DA] px-6 py-3 text-sm font-semibold text-[#445A60] transition duration-300 hover:bg-[#F6F4F0]"
          >
            Close
          </button>

          <Link
            to="/contact"
            onClick={onClose}
            className="rounded-full bg-[#0C4D5A] px-6 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-1 hover:bg-[#083A44] hover:shadow-lg"
          >
            Start a similar project →
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main Projects Component
export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState(null);

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const selectFilter = (filter) => {
    setActiveFilter(filter);

    document.getElementById("gallery")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#F6F4F0] font-body text-[#152C32]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@600;700&family=Red+Hat+Text:wght@400;500;600;700&display=swap');

        .font-display {
          font-family: 'Radio Canada Big', sans-serif;
        }

        .font-body {
          font-family: 'Red Hat Text', sans-serif;
        }

        html {
          scroll-behavior: smooth;
        }

        .reveal {
          opacity: 1;
          transform: translateY(0);
          transition:
            opacity .8s ease,
            transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes heroText {
          from {
            opacity: 0;
            transform: translateY(35px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-14px); }
        }

        @keyframes softPulse {
          0%, 100% {
            opacity: .65;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.12);
          }
        }

        .hero-title {
          animation: heroText .9s ease both;
        }

        .hero-description {
          animation: heroText .9s .2s ease both;
        }

        .hero-actions {
          animation: heroText .9s .35s ease both;
        }

        .hero-visual {
          animation: heroText 1s .2s ease both;
        }

        .animate-float {
          animation: float 5s ease-in-out infinite;
        }

        .animate-pulse-soft {
          animation: softPulse 4s ease-in-out infinite;
        }

        .heading-line {
          transition: width .5s ease;
        }

        .reveal.is-visible .heading-line {
          width: 95px;
        }

        .project-card {
          transition:
            transform .45s cubic-bezier(.2,.7,.2,1),
            box-shadow .45s ease,
            border-color .35s ease;
        }

        .project-card:hover {
          transform: translateY(-9px);
          box-shadow: 0 22px 45px rgba(12,77,90,.10);
          border-color: rgba(12,77,90,.3);
        }

        .project-image {
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .project-card:hover .project-image {
          transform: scale(1.08);
        }

        .project-title {
          transition: color .3s ease;
        }

        .project-card:hover .project-title {
          color: #18B8B0;
        }

        .action-btn {
          transition:
            transform .3s ease,
            background-color .3s ease,
            box-shadow .3s ease;
        }

        .action-btn:hover {
          transform: translateY(-3px);
        }

        .featured-image {
          transition: transform .8s cubic-bezier(.2,.7,.2,1);
        }

        .featured-wrapper:hover .featured-image {
          transform: scale(1.06);
        }

        @keyframes backdropIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalIn {
          from {
            opacity: 0;
            transform: translateY(25px) scale(.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .modal-backdrop {
          animation: backdropIn .25s ease both;
        }

        .modal-content {
          animation: modalIn .35s cubic-bezier(.2,.7,.2,1) both;
        }

        .filter-btn {
          transition: all .3s ease;
        }

        .filter-btn:hover {
          transform: translateY(-2px);
        }

        .service-card {
          transition: all .4s cubic-bezier(.2,.7,.2,1);
        }

        .service-icon {
          transition: all .4s cubic-bezier(.2,.7,.2,1);
        }

        .service-card:hover .service-icon {
          transform: rotate(8deg) scale(1.1);
          background: #0C4D5A;
          color: white;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: .01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: .01ms !important;
          }

          .reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section
        id="home"
        className="relative overflow-hidden bg-[#F6F4F0] py-16 md:py-24"
      >
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-12 lg:gap-10 lg:px-10">
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <div>
              <h1 className="hero-title font-display text-4xl font-bold leading-tight text-[#0C4D5A] md:text-6xl">
                Ideas We Bring to Life.
              </h1>

              <div className="mt-5 h-1.5 w-44 rounded-full bg-gradient-to-r from-[#18B8B0] to-[#E5B33E] transition-all duration-500 hover:w-64 md:w-56" />
            </div>

            <p className="hero-description max-w-xl text-lg leading-8 text-[#445A60]">
              Nawah Soft partners with ambitious businesses across the Gulf to
              turn complex ideas into fast, clear, and modern websites and
              digital experiences.
            </p>

            <div className="hero-actions flex flex-wrap gap-4 pt-2">
              <a
                href="#gallery"
                className="action-btn rounded-full bg-[#0C4D5A] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0C4D5A]/10 hover:bg-[#083A44] hover:shadow-xl"
              >
                Explore Projects →
              </a>

              <Link
                to="/contact"
                className="action-btn rounded-full border border-[#0C4D5A] bg-white px-7 py-3.5 text-sm font-semibold text-[#0C4D5A] hover:bg-[#DCE6E5]"
              >
                Start a Project
              </Link>
            </div>
          </div>

          <div className="hero-visual relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="relative rounded-2xl bg-[#DCE6E5] p-6 sm:p-8">
              <span className="animate-pulse-soft absolute -right-3 top-8 h-9 w-9 rounded-full bg-[#18B8B0]" />

              <span className="animate-float absolute -bottom-3 left-8 h-5 w-5 rounded-full bg-[#E5B33E]" />

              <div className="relative rounded-xl border border-[#E2E0DA] bg-white p-5 shadow-xl shadow-[#0C4D5A]/5">
                <div className="mb-5 flex items-center justify-between border-b border-[#E2E0DA] pb-4">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#E5B33E]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#18B8B0]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#0C4D5A]" />
                  </div>

                  <span className="rounded-full bg-[#F6F4F0] px-3 py-1 text-xs text-[#445A60]">
                    nawahsoft.com/work
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-3">
                  <div className="col-span-7 flex flex-col gap-3">
                    <div className="h-3 w-3/4 rounded-full bg-[#0C4D5A]" />
                    <div className="h-2.5 w-full rounded-full bg-[#DCE6E5]" />
                    <div className="h-2.5 w-5/6 rounded-full bg-[#EDEAE3]" />

                    <span className="mt-2 w-fit rounded-full bg-[#E5B33E] px-3 py-1 text-xs font-semibold text-[#083640]">
                      Live Launch
                    </span>
                  </div>

                  <div className="col-span-5 flex items-center justify-center rounded-lg bg-[#0C4D5A] p-3 text-center text-white">
                    <div>
                      <span className="block font-display text-3xl font-bold">
                        24+
                      </span>
                      <span className="text-xs">Shipped</span>
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  {[
                    ["99.9%", "Uptime"],
                    ["100", "Perf Score"],
                    ["< 24h", "Reply"],
                  ].map(([number, label]) => (
                    <div
                      key={label}
                      className="rounded-lg bg-[#F6F4F0] p-3 text-center transition duration-300 hover:-translate-y-1 hover:bg-[#DCE6E5]"
                    >
                      <span className="block font-display text-lg font-bold text-[#0C4D5A]">
                        {number}
                      </span>

                      <span className="text-xs text-[#445A60]">
                        {label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECT */}
      <section id="projects" className="bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            title="Featured Project"
            description="A closer look at how we turn complex workflows into clear digital products."
          />

          <Reveal>
            <article className="featured-wrapper grid grid-cols-1 items-center gap-8 overflow-hidden rounded-2xl border border-[#E2E0DA] bg-[#F6F4F0] p-5 transition duration-500 hover:shadow-xl hover:shadow-[#0C4D5A]/5 sm:p-8 lg:grid-cols-12 lg:gap-10">
              <div className="overflow-hidden rounded-xl border border-[#E2E0DA] bg-white lg:col-span-7">
                <div className="overflow-hidden">
                  <img
                    src={featuredProject.image}
                    alt={featuredProject.title}
                    className="featured-image aspect-[16/9] h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="flex flex-col items-start gap-4 lg:col-span-5">
                <span className="rounded-full bg-[#DCE6E5] px-4 py-2 text-xs font-semibold text-[#0C4D5A]">
                  Website Development & UI/UX
                </span>

                <h3 className="font-display text-2xl font-bold leading-snug text-[#0C4D5A] md:text-3xl">
                  {featuredProject.title}
                </h3>

                <p className="text-[15px] leading-7 text-[#445A60]">
                  {featuredProject.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#E2E0DA] bg-white px-3 py-1.5 text-xs text-[#445A60] transition duration-300 hover:border-[#18B8B0] hover:text-[#0C4D5A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedProject(featuredProject)}
                  className="action-btn mt-2 inline-flex items-center gap-2 rounded-full bg-[#0C4D5A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#083A44]"
                >
                  View Project <span>→</span>
                </button>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      {/* PROJECT GALLERY */}
      <section
        id="gallery"
        className="scroll-mt-10 bg-[#F6F4F0] py-16 md:py-20"
      >
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            eyebrow="Our Portfolio"
            title="Selected Projects"
            description="Explore a selection of digital experiences we've designed and developed."
          />

          <div className="mb-9 flex flex-wrap gap-3">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.value;

              return (
                <button
                  key={filter.value}
                  onClick={() => setActiveFilter(filter.value)}
                  aria-pressed={isActive}
                  className={`filter-btn rounded-full px-5 py-2.5 text-sm font-semibold ${
                    isActive
                      ? "bg-[#0C4D5A] text-white shadow-md shadow-[#0C4D5A]/15"
                      : "border border-[#E2E0DA] bg-white text-[#445A60] hover:border-[#0C4D5A] hover:text-[#0C4D5A]"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <Reveal key={project.id} delay={index * 80}>
                <article className="project-card group overflow-hidden rounded-2xl border border-[#E2E0DA] bg-white">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="block w-full overflow-hidden bg-[#EDEAE3] text-left"
                    aria-label={`View ${project.title}`}
                  >
                    <div className="aspect-[16/10] overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="project-image h-full w-full object-cover"
                      />
                    </div>
                  </button>

                  <div className="p-6">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#18B8B0]">
                      {project.categoryLabel}
                    </span>

                    <h3 className="project-title mt-2 font-display text-xl font-bold text-[#0C4D5A]">
                      {project.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#445A60]">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full bg-[#F6F4F0] px-3 py-1.5 text-xs text-[#445A60] transition duration-300 hover:bg-[#DCE6E5] hover:text-[#0C4D5A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => setSelectedProject(project)}
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#0C4D5A] transition-all duration-300 hover:gap-4 hover:text-[#18B8B0]"
                    >
                      View Project <span>→</span>
                    </button>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <p className="py-12 text-center text-[#445A60]">
              No projects found in this category.
            </p>
          )}
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="bg-white py-16 md:py-20">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
          <SectionHeading
            title="What we do"
            description="Every project in our portfolio is built around three core capabilities."
          />

          <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
            {[
              {
                icon: "</>",
                title: "Website Development",
                description:
                  "Fast, clean websites built around your business and your customers.",
                link: "See web projects",
                filter: "web",
              },
              {
                icon: "✳",
                title: "UI/UX Design",
                description:
                  "Clear interfaces and easy experiences for web and mobile apps.",
                link: "See UI/UX projects",
                filter: "uiux",
              },
              {
                icon: "↗",
                title: "From Idea to Launch",
                description:
                  "We take the design all the way to a working, polished site.",
                link: "Start your launch",
                filter: null,
              },
            ].map((service, index) => (
              <Reveal key={service.title} delay={index * 100}>
                <div className="service-card group flex h-full flex-col items-start gap-4 rounded-2xl border border-[#E2E0DA] bg-white p-8 hover:-translate-y-2 hover:border-[#0C4D5A]/40 hover:shadow-xl hover:shadow-[#0C4D5A]/5">
                  <div className="service-icon flex h-14 w-14 items-center justify-center rounded-full bg-[#DCE6E5] font-display text-2xl font-bold text-[#0C4D5A]">
                    {service.icon}
                  </div>

                  <h3 className="font-display text-xl font-bold text-[#0C4D5A]">
                    {service.title}
                  </h3>

                  <p className="flex-1 text-sm leading-7 text-[#445A60]">
                    {service.description}
                  </p>

                  {service.filter ? (
                    <button
                      onClick={() => selectFilter(service.filter)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C4D5A] transition-all duration-300 hover:gap-4 hover:text-[#18B8B0]"
                    >
                      {service.link} <span>→</span>
                    </button>
                  ) : (
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#0C4D5A] transition-all duration-300 hover:gap-4 hover:text-[#18B8B0]"
                    >
                      {service.link} <span>→</span>
                    </Link>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="bg-[#F6F4F0] py-16 md:py-20">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <div className="flex flex-col items-start gap-5 lg:col-span-6">
            <SectionHeading title="About Nawah Soft" />

            <Reveal>
              <p className="max-w-xl text-lg leading-8 text-[#445A60]">
                Nawah Soft is a small team that designs and builds websites and
                UI/UX experiences. We keep ideas simple and make them clear,
                modern, and easy to use.
              </p>
            </Reveal>
          </div>

          <Reveal className="relative mx-auto w-full max-w-lg lg:col-span-6">
            <div className="relative rounded-2xl bg-[#DCE6E5] p-6 sm:p-10">
              <span className="animate-pulse-soft absolute right-4 top-5 h-7 w-7 rounded-full bg-[#18B8B0]" />

              <span className="animate-float absolute bottom-4 left-5 h-4 w-4 rounded-full bg-[#E5B33E]" />

              <div className="rounded-xl border border-[#E2E0DA] bg-white p-6 shadow-lg transition duration-500 hover:shadow-xl">
                <div className="mb-6 flex gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#E5B33E]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#18B8B0]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0C4D5A]" />
                </div>

                <div className="grid grid-cols-12 items-center gap-4">
                  <div className="col-span-7 flex flex-col gap-3">
                    <div className="h-3.5 w-4/5 rounded-full bg-[#0C4D5A]" />
                    <div className="h-2.5 w-3/5 rounded-full bg-[#6E7F84]/40" />
                    <div className="mt-1 h-7 w-24 rounded-full bg-[#E5B33E]" />
                  </div>

                  <div className="col-span-5 h-24 rounded-lg bg-gradient-to-br from-[#0C4D5A] to-[#E5B33E]" />
                </div>

                <div className="mt-5 grid grid-cols-3 gap-3">
                  <div className="h-10 rounded-md bg-[#F6F4F0]" />
                  <div className="h-10 rounded-md bg-[#F6F4F0]" />
                  <div className="h-10 rounded-md bg-[#F6F4F0]" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* PROJECT MODAL */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}
