"use client";
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  Code2,
  Database,
  Cloud,
  Terminal,
  GraduationCap,
  BriefcaseBusiness,
  ShieldCheck,
  Sparkles,
  Menu,
} from "lucide-react";
import ScrollReveal from "./ScrollReveal";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";
import { useEffect, useState } from "react";

const skills = [
  {
    title: "Programming",
    icon: Code2,
    items: ["Python", "SQL", "JavaScript"],
  },
  {
    title: "Development",
    icon: Terminal,
    items: ["FastAPI", "REST APIs", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Data & AI",
    icon: Database,
    items: ["Pandas", "NumPy", "Scikit-learn", "RAG", "ChromaDB"],
  },
  {
    title: "Cloud & Security",
    icon: Cloud,
    items: ["AWS", "Linux", "Cloud Fundamentals"],
  },
];


const projects = [
  {
    number: "01",
    visual: "agriculture",
    category: "MACHINE LEARNING · FULL STACK",
    title: "Agricultural Yield Prediction System",
    description:
      "Built a crop-yield prediction platform using weather, soil and historical production data. Compared Linear Regression, Random Forest and XGBoost models, with Random Forest selected for the final prediction workflow.",
    stack: [
      "Python",
      "FastAPI",
      "SQLite",
      "Random Forest",
      "XGBoost",
      "NASA POWER",
      "SoilGrids",
      "FAOSTAT",
    ],
    link: "https://github.com/MeduriRUTHIK/Agricultural-Yield-Prediction-System",
  },
  {
    number: "02",
    visual: "mediassist",
    category: "GENERATIVE AI · RAG",
    title: "MediAssist – Medical Knowledge Assistant",
    description:
      "Developed a retrieval-augmented chatbot prototype using a curated medical knowledge base, semantic embeddings and similarity search. Added an emergency-keyword path to surface urgent-care guidance.",
    stack: [
      "Python",
      "FastAPI",
      "Gemini API",
      "ChromaDB",
      "Sentence Transformers",
      "RAG",
    ],
    link: "https://github.com/MeduriRUTHIK/MediAssist",
  },
  {
    number: "03",
    visual: "astrology",
    category: "FULL STACK DEVELOPMENT",
    title: "Astrological Prediction System",
    description:
      "Built a web application using Django and PostgreSQL, with a frontend developed using HTML, CSS and JavaScript.",
    stack: [
      "Python",
      "Django",
      "PostgreSQL",
      "HTML",
      "CSS",
      "JavaScript",
    ],
    link: "https://github.com/MeduriRUTHIK/Astrology_sdp",
  },
  {
    number: "04",
    visual: "sales",
    category: "DATA ANALYTICS · BUSINESS INTELLIGENCE",
    title: "Sales Performance Analysis",
    description:
      "Designed a normalized MySQL database, performed SQL-based analysis and developed interactive Power BI dashboards to identify revenue trends and product performance.",
    stack: [
      "MySQL",
      "SQL",
      "Power BI",
      "Data Cleaning",
      "Data Visualization",
    ],
    link: "https://github.com/meduriruthik",
  },
];


export default function Home() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="min-h-screen bg-[#FAF9F6] text-[#20201E] selection:bg-[#D9E6D5]">
   
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-black/5 bg-[#FAF9F6]/95 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-12">

          {/* LOGO */}
          <a href="#home" className="text-xl font-bold tracking-tight">
            RS<span className="text-[#879681]">.</span>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-8 text-sm font-medium text-[#777670] md:flex">
            <a href="#about" className="transition hover:text-black">About</a>
            <a href="#skills" className="transition hover:text-black">Skills</a>
            <a href="#projects" className="transition hover:text-black">Projects</a>
            <a href="#experience" className="transition hover:text-black">Experience</a>
            <a href="#certifications" className="transition hover:text-black">Certifications</a>
          </div>

          {/* MOBILE NAVIGATION */}
          <details className="relative md:hidden">
            <summary className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-black/10 px-4 py-2 text-sm">
              <Menu size={18} />
              Menu
            </summary>

            <div className="absolute right-0 top-14 z-50 flex w-56 flex-col rounded-2xl border border-black/10 bg-[#FAF9F6] p-3 shadow-xl">
              {[
                ["About", "#about"],
                ["Skills", "#skills"],
                ["Projects", "#projects"],
                ["Experience", "#experience"],
                ["Certifications", "#certifications"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="rounded-xl px-4 py-3 text-sm text-[#777670] transition hover:bg-[#E8EDE4] hover:text-black"
                >
                  {label}
                </a>
              ))}
            </div>
          </details>

          {/* CONTACT BUTTON */}
          <a
            href="#contact"
            className="hidden rounded-full bg-[#20201E] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#647D60] sm:inline-flex"
          >
            Let's Talk <ArrowUpRight className="ml-2 inline" size={16} />
          </a>

        </nav>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:px-12"
      >

        {/* HERO CONTENT */}
         <ScrollReveal>
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#DCE2D8] bg-[#EEF1EA] px-4 py-2 text-xs font-medium text-[#647D60]">
            <span className="h-2 w-2 rounded-full bg-[#7B9275]" />
            COMPUTER SCIENCE GRADUATE
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-[#89877F]">
            Hello, I'm
          </p>

          <h1 className="text-6xl font-semibold leading-[1.08] tracking-[-0.055em] sm:text-7xl lg:text-[88px]">
            Ruthik
            <br />
            <span className="text-[#879681]">Sravanth.</span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-[#777670]">
            A Computer Science graduate interested in building practical software and AI-powered applications. I enjoy working with Python, data, APIs and emerging technologies to solve real-world problems.
          </p>

          {/* HERO BUTTONS */}
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-[#20201E] px-7 py-4 text-sm font-medium text-white transition hover:-translate-y-1 hover:bg-[#647D60]"
            >
              Explore My Work <ArrowUpRight className="ml-2 inline" size={17} />
            </a>

            <a
              href="/resume.pdf"
              download="Meduri_Ruthik_Sravanth_Resume.pdf"
              className="rounded-full border border-black/15 px-7 py-4 text-sm font-medium transition hover:-translate-y-1 hover:border-black"
            >
              Download Resume <ArrowUpRight className="ml-2 inline" size={17} />
            </a>

            <a
              href="#contact"
              className="rounded-full border border-black/15 px-7 py-4 text-sm font-medium transition hover:-translate-y-1 hover:border-black"
            >
              Get In Touch
            </a>
          </div>

          {/* SOCIAL LINKS */}
          <div className="mt-12 flex items-center gap-5">
            <a
              href="https://github.com/meduriruthik"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="text-[#777670] transition hover:text-black"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://www.linkedin.com/in/meduri-ruthik-sravanth-a8970a254/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="text-[#777670] transition hover:text-black"
            >
              <FaLinkedin size={21} />
            </a>

            <a
              href="#contact"
              aria-label="Email"
              className="text-[#777670] transition hover:text-black"
            >
              <Mail size={21} />
            </a>
          </div>
        </div>
        </ScrollReveal>

        {/* INTRODUCTION CARD */}
        <ScrollReveal delay={0.2}>
          <div className="relative mx-auto w-full max-w-[390px]">
            <div className="absolute -right-5 -top-5 h-32 w-32 rounded-full bg-[#E6EBDD] blur-2xl" />

            <div className="relative rounded-[32px] border border-black/5 bg-[#F0EFEA] p-7">

              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-[0.2em] text-[#89877F]">
                  PROFILE / 001
                </span>
                <Sparkles size={19} className="text-[#879681]" />
              </div>

              {/* PROFILE IMAGE */}
              <div className="my-12 aspect-square overflow-hidden rounded-[24px] bg-[#DDE4D8]">
                <Image
                  src="/profile.png"
                  alt="Ruthik Sravanth - Profile"
                  width={500}
                  height={500}
                  priority
                  className="h-full w-full object-cover object-top"
                />
              </div>

              <h2 className="text-2xl font-semibold tracking-tight">
                Curious by nature.
                <br />
                Driven by technology.
              </h2>

              <p className="mt-3 text-sm leading-6 text-[#777670]">
                Exploring ideas, learning continuously and creating solutions
                that make a difference.
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-5">
                <span className="text-xs uppercase tracking-widest text-[#89877F]">
                  Based in India
                </span>
                <ArrowUpRight size={20} />
              </div>

            </div>
          </div>
        </ScrollReveal>

      </section>

      {/* MARQUEE / INTERESTS */}
      <div className="border-y border-black/5 bg-[#F1F0EB] py-6">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-8 gap-y-3 px-6 text-xs font-medium uppercase tracking-[0.2em] text-[#89877F] md:gap-x-14">
          <span>Software Development</span>
          <span>✳</span>
          <span>Data Science</span>
          <span>✳</span>
          <span>Artificial Intelligence</span>
          <span>✳</span>
          <span>Cloud & Security</span>
        </div>
      </div>


      
{/* ABOUT */}
<section id="about" className="mx-auto max-w-7xl px-6 py-28 lg:px-12">
  <div className="grid gap-12 lg:grid-cols-2">

    <ScrollReveal>
      <div>
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#879681]">
          01 / ABOUT ME
        </p>
        <h2 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
          A little about
          <br />
          <span className="text-[#879681]">who I am.</span>
        </h2>
      </div>
    </ScrollReveal>

    <ScrollReveal delay={0.2}>
      <div className="space-y-6 text-base leading-8 text-[#777670]">
        <p>
          I'm a Computer Science graduate from Koneru Lakshmaiah University with a CGPA of 9.1 and an interest in software development, machine learning and applied AI.
        </p>
        <p>
          I have worked on projects involving backend APIs, data analytics, machine learning and retrieval-augmented generation. I enjoy learning new tools and turning ideas into useful applications.
        </p>
        <p>
          Beyond technology, I enjoy music, playing guitar and exploring
          creative ideas.
        </p>
      </div>
    </ScrollReveal>

  </div>
</section>


      {/* SKILLS */}
      <section id="skills" className="bg-[#F1F0EB] py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#879681]">
            02 / MY TOOLKIT
          </p>

          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
              Skills & technologies.
            </h2>
            <p className="max-w-sm text-sm leading-7 text-[#777670]">
              Technologies I've worked with and continue to explore.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.map((skill) => {
              const Icon = skill.icon;

             
return (
  <ScrollReveal key={skill.title} delay={skills.indexOf(skill) * 0.1}>
    <div
      className="h-full rounded-2xl border border-black/5 bg-[#FAF9F6] p-7 transition duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      <Icon size={27} className="mb-8 text-[#879681]" />

      <h3 className="mb-5 text-lg font-semibold">
        {skill.title}
      </h3>

      <div className="flex flex-wrap gap-2">
        {skill.items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-black/10 px-3 py-2 text-xs text-[#777670]"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  </ScrollReveal>
);

            })}
          </div>
        </div>
      </section>

{/* PROJECTS */}
<section id="projects" className="mx-auto max-w-7xl px-6 py-28 lg:px-12">
  <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#879681]">
    03 / SELECTED WORK
  </p>

  <div className="mb-14 flex flex-wrap items-end justify-between gap-5">
    <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
      Things I've built.
    </h2>

    <a
      href="https://github.com/meduriruthik"
      target="_blank"
      rel="noreferrer"
      className="text-sm font-medium transition hover:text-[#879681]"
    >
      More on GitHub <ArrowUpRight className="ml-1 inline" size={16} />
    </a>
  </div>

  <div className="space-y-8">
    {projects.map((project) => (
      <ScrollReveal
        key={project.number}
        delay={Number(project.number) * 0.1}
      >
        <article className="group grid overflow-hidden rounded-[28px] border border-black/5 bg-[#F1F0EB] lg:grid-cols-2">

          {/* PROJECT PREVIEW */}
          <div className="flex min-h-[340px] items-center justify-center bg-[#DFE5DA] p-8">

            {project.visual === "agriculture" && (
              <div className="w-full max-w-sm rounded-2xl bg-[#FAF9F6] p-6 shadow-xl">
                <div className="flex justify-between text-xs text-[#879681]">
                  <span>AGRICULTURAL ANALYTICS</span>
                  <Database size={18} />
                </div>

                <h3 className="mt-8 text-2xl font-bold">Yield Insights</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Crop prediction dashboard
                </p>

                <div className="mt-8 grid grid-cols-3 gap-3">
                  {["Rice", "Wheat", "Maize"].map((crop) => (
                    <div key={crop} className="rounded-lg bg-[#E8EDE4] p-3">
                      <div className="text-xs text-gray-500">{crop}</div>
                      <div className="mt-3 h-2 rounded-full bg-[#879681]" />
                      <div className="mt-2 h-2 w-2/3 rounded-full bg-[#D9DED3]" />
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-lg bg-[#E8EDE4] p-4">
                  <div className="text-xs text-gray-500">MODEL</div>
                  <div className="mt-2 font-semibold">Random Forest</div>
                  <div className="mt-1 text-xs text-gray-500">
                    Crop yield prediction
                  </div>
                </div>
              </div>
            )}

            {project.visual === "mediassist" && (
              <div className="w-full max-w-sm rounded-2xl bg-[#20201E] p-6 text-white shadow-xl">
                <div className="flex items-center justify-between text-xs text-[#B6C5AE]">
                  <span>MEDICAL KNOWLEDGE ASSISTANT</span>
                  <Sparkles size={18} />
                </div>
                <h3 className="mt-8 text-2xl font-semibold">MediAssist</h3>
                <p className="mt-1 text-xs text-white/55">Retrieval-augmented chatbot prototype</p>
                <div className="mt-7 space-y-3">
                  <div className="rounded-xl bg-white/10 p-4">
                    <p className="text-xs text-[#B6C5AE]">KNOWLEDGE RETRIEVAL</p>
                    <p className="mt-2 text-sm">Semantic search over curated medical text</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {["FastAPI", "Gemini", "ChromaDB", "Embeddings"].map((item) => (
                      <span key={item} className="rounded-full border border-white/15 px-3 py-2 text-xs text-white/75">{item}</span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {project.visual === "astrology" && (
              <div className="w-full max-w-sm rounded-2xl bg-[#25252D] p-6 text-white shadow-xl">
                <div className="flex justify-between text-xs text-[#C8B58C]">
                  <span>ASTROLOGY SYSTEM</span>
                  <Sparkles size={18} />
                </div>

                <h3 className="mt-8 text-2xl font-semibold">Birth Chart</h3>
                <p className="mt-1 text-xs text-gray-400">
                  Celestial configuration
                </p>

                <div className="mx-auto my-7 flex aspect-square max-w-[190px] items-center justify-center rounded-full border border-[#C8B58C]/60 bg-[#34313E]">
                  <div className="flex aspect-[1/1] w-[75%] items-center justify-center rounded-full border border-[#C8B58C]/50">
                    <div className="flex aspect-square w-[65%] items-center justify-center rounded-full border border-[#C8B58C]/50 text-4xl text-[#D9C49C]">
                      ✧
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center text-xs text-[#D9C49C]">
                  <div className="rounded-lg bg-white/5 p-3">Sun</div>
                  <div className="rounded-lg bg-white/5 p-3">Moon</div>
                  <div className="rounded-lg bg-white/5 p-3">Stars</div>
                </div>
              </div>
            )}

            {project.visual === "sales" && (
              <div className="w-full max-w-sm rounded-2xl bg-[#FAF9F6] p-6 shadow-xl">
                <div className="flex justify-between text-xs text-[#879681]">
                  <span>BUSINESS INTELLIGENCE</span>
                  <Database size={18} />
                </div>

                <h3 className="mt-8 text-2xl font-bold">Sales Overview</h3>
                <p className="mt-1 text-xs text-gray-500">
                  Performance analytics
                </p>

                <div className="mt-7 flex h-36 items-end justify-around gap-3 rounded-lg bg-[#F1F0EB] p-4">
                  {[45, 75, 55, 90, 65, 100].map((height, i) => (
                    <div
                      key={i}
                      className="w-full rounded-t-md bg-[#879681] transition hover:bg-[#647D60]"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-[#E8EDE4] p-3">
                    <p className="text-xs text-gray-500">Analysis</p>
                    <p className="mt-2 font-semibold">SQL Queries</p>
                  </div>

                  <div className="rounded-lg bg-[#E8EDE4] p-3">
                    <p className="text-xs text-gray-500">Visualization</p>
                    <p className="mt-2 font-semibold">Power BI</p>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* PROJECT DETAILS */}
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <span className="mb-8 text-xs font-semibold tracking-[0.2em] text-[#879681]">
              {project.number} / {project.category}
            </span>

            <h3 className="text-3xl font-semibold leading-tight tracking-tight">
              {project.title}
            </h3>

            <p className="mt-6 text-sm leading-7 text-[#777670]">
              {project.description}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-black/10 px-3 py-2 text-xs text-[#777670]"
                >
                  {item}
                </span>
              ))}
            </div>

            <a
              href={project.link}
              target="_blank"
              rel="noreferrer"
              className="mt-9 inline-flex items-center gap-2 text-sm font-semibold transition hover:text-[#879681]"
            >
              View on GitHub <ArrowUpRight size={17} />
            </a>
          </div>

        </article>
      </ScrollReveal>
    ))}
  </div>
</section>



{/* EXPERIENCE & EDUCATION */}
<section id="experience" className="bg-[#F1F0EB] py-28">
  <div className="mx-auto max-w-7xl px-6 lg:px-12">

    <ScrollReveal>
      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-[#879681]">
        04 / MY JOURNEY
      </p>

      <h2 className="mb-16 text-4xl font-semibold tracking-tight sm:text-5xl">
        Experience & education.
      </h2>
    </ScrollReveal>

    <div className="grid gap-16 lg:grid-cols-2">

      {/* EXPERIENCE */}
      <ScrollReveal>
        <div>
          <h3 className="mb-10 flex items-center gap-3 text-2xl font-semibold">
            <BriefcaseBusiness className="text-[#879681]" />
            Experience
          </h3>

          <div className="space-y-10 border-l-2 border-[#879681]/40 pl-6">

            <div className="relative">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-[#F1F0EB] bg-[#879681]" />

              <p className="text-xs font-semibold uppercase tracking-widest text-[#879681]">
                10 WEEKS
              </p>

              <h4 className="mt-2 text-lg font-semibold">
                AWS Cloud Virtual Internship
              </h4>

              <p className="mt-1 text-sm text-[#777670]">
                NEAT · Eduskills
              </p>

              <p className="mt-4 text-sm leading-7 text-[#777670]">
                Completed a 10-week virtual internship through NEAT (Eduskills),
                gaining exposure to AWS cloud computing technology and its
                core services.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {["AWS", "Amazon EC2", "Amazon S3", "Cloud Computing"].map(item => (
                  <span
                    key={item}
                    className="rounded-full border border-black/10 px-3 py-2 text-xs text-[#777670]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </ScrollReveal>

      {/* EDUCATION */}
      <ScrollReveal delay={0.15}>
        <div>
          <h3 className="mb-10 flex items-center gap-3 text-2xl font-semibold">
            <GraduationCap className="text-[#879681]" />
            Education
          </h3>

          <div className="border-l-2 border-[#879681]/40 pl-6">
            <div className="relative">
              <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-[#F1F0EB] bg-[#879681]" />

              <p className="text-xs font-semibold uppercase tracking-widest text-[#879681]">
                JUNE 2022 — MAY 2026
              </p>

              <h4 className="mt-3 text-xl font-semibold">
                Bachelor of Technology
              </h4>

              <p className="mt-2 text-sm text-[#777670]">
                Computer Science and Engineering
              </p>

              <p className="mt-2 text-sm text-[#777670]">
                Koneru Lakshmaiah University
              </p>

              <div className="mt-7 rounded-2xl bg-[#FAF9F6] p-6">
                <p className="text-xs uppercase tracking-widest text-[#89877F]">
                  Academic Performance
                </p>

                <p className="mt-2 text-4xl font-semibold text-[#879681]">
                  9.1 <span className="text-base text-[#89877F]">CGPA</span>
                </p>
              </div>
            </div>
          </div>

          {/* CERTIFICATIONS */}
          <ScrollReveal delay={0.2}>
            <div id="certifications" className="mt-16">
              <h3 className="mb-8 flex items-center gap-3 text-2xl font-semibold">
                <Sparkles className="text-[#879681]" />
                Certifications
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">

                {/* AWS */}
                <ScrollReveal delay={0.2}>
                  <a
                    href="https://www.credly.com/badges/6e570681-4c34-430c-813c-42e4a562947d/public_url"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block h-full rounded-2xl border border-black/5 bg-[#FAF9F6] p-6 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold uppercase tracking-widest text-[#879681]">
                        AMAZON WEB SERVICES
                      </span>

                      <ArrowUpRight
                        size={20}
                        className="text-[#879681] transition group-hover:translate-x-1 group-hover:-translate-y-1"
                      />
                    </div>

                    <h4 className="mt-6 text-xl font-semibold">
                      AWS Certified Cloud Practitioner
                    </h4>

                    <p className="mt-3 text-sm leading-7 text-[#777670]">
                      Foundational certification covering AWS cloud concepts,
                      services, architecture and security.
                    </p>

                    <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#879681]">
                      <ShieldCheck size={18} />
                      View Credential on Credly
                    </div>
                  </a>
                </ScrollReveal>

              </div>
            </div>
          </ScrollReveal>

        </div>
      </ScrollReveal>

    </div>
  </div>
</section>


      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-32 lg:px-12">
        <ScrollReveal>
          <div className="rounded-[32px] bg-[#20201E] px-8 py-16 text-center text-white sm:px-16">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#B6C5AE]">
              06 / GET IN TOUCH
            </p>

            <h2 className="text-4xl font-semibold tracking-tight sm:text-6xl">
              Have an idea?
              <br />
              Let's build it.
            </h2>

            <p className="mx-auto mt-7 max-w-md text-sm leading-7 text-white/55">
              I'm always interested in connecting with people, exploring
              opportunities and working on meaningful projects.
            </p>

            <a
              href="https://www.linkedin.com/in/meduri-ruthik-sravanth-a8970a254/"
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex items-center rounded-full bg-[#FAF9F6] px-7 py-4 text-sm font-semibold text-[#20201E] transition hover:-translate-y-1 hover:bg-[#DDE5D8]"
            >
              Connect With Me <ArrowUpRight className="ml-2" size={17} />
            </a>

            <div className="mt-14 flex justify-center gap-7 text-white/60">
              <a
                href="https://github.com/meduriruthik"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition hover:text-white"
              >
                <FaGithub size={21} />
              </a>

              <a
                href="https://www.linkedin.com/in/meduri-ruthik-sravanth-a8970a254/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition hover:text-white"
              >
                <FaLinkedin size={21} />
              </a>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/5 px-6 py-8">
        <ScrollReveal>
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-xs text-[#89877F] sm:flex-row lg:px-12">
          
             <p>© 2026 Ruthik Sravanth. All rights reserved.</p>
           

            <a href="#home" className="transition hover:text-black">
              Back to top ↑
            </a>

            <p>Designed & built with curiosity.</p>
          </div>
        </ScrollReveal>
            </footer>

      {/* SCROLL TO TOP BUTTON */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
          className="fixed bottom-7 right-7 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-[#20201E] text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#647D60]"
        >
          <ArrowUp size={20} />
        </button>
      )}

    </main>
  );
}

