import { useEffect, useMemo, useState } from "react";
import "./App.css";

const DATA = {
  name: "Dhananjay Kadam",
  role: "Java Full Stack Developer",
  specialties: ["Java", "Spring Boot", "React", "DevOps"],
  location: "Pune, India",
  email: "dhananjaykadam1260@gmail.com",
  phone: "+91-8767348231",
  phoneRaw: "+918767348231",
  github: "https://github.com/dhananjaykadam1260-cell",
  linkedin: "https://linkedin.com/in/dhananjay-kadam-951511373",
  resumeUrl:
    "https://drive.google.com/file/d/12DN1oLJQ2EdFB6y1-g7-5kt4uvkarVYt/view?usp=sharing",

  summary:
    "Java Full Stack Developer focused on building responsive web applications with Java, Spring Boot, REST APIs, MySQL, and React. I also work with Git, Linux, Docker, AWS EC2, Nginx, and CI/CD workflows, and I am currently strengthening my Kubernetes and cloud deployment skills.",

  skills: {
    Backend: ["Java", "Spring Boot", "Spring MVC", "Hibernate", "JPA", "REST APIs"],
    Frontend: ["React", "Vite", "HTML", "CSS", "Bootstrap"],
    Database: ["MySQL", "PostgreSQL"],
    DevOps: ["Linux", "Git", "Docker", "AWS EC2", "Nginx", "GitHub Actions", "CI/CD", "Kubernetes"],
    Tools: ["Postman", "GitHub", "VS Code", "IntelliJ IDEA", "Eclipse"],
  },

  projects: [
    {
      title: "iPhoneFixit",
      category: "Full Stack",
      desc: "A full-stack application with a responsive React frontend, a Spring Boot REST API, MySQL data storage, and an admin interface. Organised into separate frontend and backend repositories, with environment-based database and application URL configuration.",
      stack: ["React", "Spring Boot", "MySQL", "REST APIs"],
      links: {
        demo: "https://iphonefixit-frontend-1.onrender.com/",
        frontend: "https://github.com/dhananjaykadam1260-cell/iphonefixit-frontend.git",
        backend: "https://github.com/dhananjaykadam1260-cell/iphonefixit-backend.git",
      },
      icon: "📱",
    },
    {
      title: "WorkNest - Job Portal",
      category: "Spring Boot",
      desc: "A recruitment platform connecting candidates and recruiters, with job posting, candidate applications, interview scheduling, and email notifications. Built with Spring Boot, Thymeleaf, and MySQL using a layered architecture and JPA for data persistence.",
      stack: ["Spring Boot", "Thymeleaf", "MySQL"],
      links: { code: "https://github.com/dhananjaykadam1260-cell/workNest---job-portal-Projet.git" },
      icon: "💼",
    },
    {
      title: "Movie Ticket System",
      category: "Full Stack",
      desc: "A movie booking application with movie listings, theatre and show management, seat selection, and booking expiry. Includes simulated checkout, PDF tickets, email delivery, and an admin interface for managing movies and shows.",
      stack: ["React", "Spring Boot", "REST APIs"],
      links: {
        frontend: "https://github.com/dhananjaykadam1260-cell/movie-booking-frontend.git",
        backend: "https://github.com/dhananjaykadam1260-cell/movie-booking-backend.git",
      },
      icon: "🎬",
    },
    {
      title: "VitaVest",
      category: "Spring Boot",
      desc: "A wellness platform for mood check-ins, journaling, and goal tracking, with user authentication, subscription plans, and an admin panel. Built with Spring Boot and Thymeleaf, backed by a MySQL database.",
      stack: ["Spring Boot", "Thymeleaf", "MySQL"],
      links: { code: "https://github.com/dhananjaykadam1260-cell/VitaVest.git" },
      icon: "🌱",
    },
    {
      title: "Daily Expense Tracker",
      category: "Spring Boot",
      desc: "A web application for logging and tracking daily expenses, with category-wise breakdowns and CRUD operations for adding, editing, and reviewing spending records.",
      stack: ["Spring Boot", "MySQL"],
      links: { code: "https://github.com/dhananjaykadam1260-cell/Daily-Expense-Traker.git" },
      icon: "💰",
    },
    {
      title: "Online News Portal",
      category: "Web",
      desc: "A dynamic news publishing website with category-based articles, an admin panel for content management, and a MySQL-backed database designed around a structured ER model.",
      stack: ["PHP", "MySQL"],
      links: { code: "https://github.com/dhananjaykadam1260-cell/Online-News-Portal-Website.git" },
      icon: "📰",
    },
    {
      title: "Gym Management System",
      category: "Java Core",
      desc: "Built a Gym Management web application using JSP, Servlets, JDBC, and MySQL implementing member registration, plan management, fee tracking, attendance records, and admin dashboard. Applied MVC architecture, form validation, session management, and CRUD operations with efficient database integration.",
      stack: ["JSP", "Servlets", "JDBC", "MySQL"],
      links: { code: "https://github.com/dhananjaykadam1260-cell" },
      icon: "💪",
    },
    {
      title: "Portfolio Website",
      category: "Frontend",
      desc: "Responsive portfolio with clean sections, projects, and direct contact links.",
      stack: ["React", "Vite"],
      links: { code: "https://github.com/dhananjaykadam1260-cell" },
      icon: "🎨",
    },
  ],

  experience: [
    {
      company: "Project / Internship Experience",
      role: "Java Full Stack Developer",
      period: "2025 — Present",
      points: [
        "Built full-stack web applications using Java, Spring Boot, REST APIs, React, and MySQL.",
        "Implemented layered backend architecture with validation, exception handling, JPA, and Hibernate-based persistence.",
        "Tested REST APIs using Postman and worked with Git/GitHub for source control and collaboration.",
        "Practiced Docker-based deployments and CI/CD workflows using GitHub Actions, AWS EC2, Linux, and Nginx.",
      ],
    },
  ],

  stats: [
    { label: "Projects", value: "8" },
    { label: "Technologies", value: "20+" },
    { label: "Experience", value: "1+ Years" },
  ],
};

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];

const LINK_LABELS = {
  demo: "Live Demo",
  code: "Source Code",
  frontend: "Frontend",
  backend: "Backend",
};

const CATEGORY_META = {
  Backend: { icon: "⚙️", tag: "Server & APIs" },
  Frontend: { icon: "✨", tag: "UI & Client" },
  Database: { icon: "🗄️", tag: "Data Layer" },
  DevOps: { icon: "🚀", tag: "Cloud & CI/CD" },
  Tools: { icon: "🛠️", tag: "Workflow" },
};

function App() {
  const [activeSection, setActiveSection] = useState("");
  const [scrollRatio, setScrollRatio] = useState(0);
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const filterTabs = ["All", "Full Stack", "Spring Boot", "Java Core", "Frontend", "Web"];

  const visibleProjects = useMemo(() => {
    if (activeFilter === "All") return DATA.projects;
    return DATA.projects.filter((project) => project.category === activeFilter);
  }, [activeFilter]);

  const mailtoHref = useMemo(() => {
    const subject = encodeURIComponent(`Portfolio Contact - ${DATA.name}`);
    const body = encodeURIComponent(
      `Hi ${DATA.name},\n\nI saw your portfolio and would like to connect.\n\nThanks,`
    );
    return `mailto:${DATA.email}?subject=${subject}&body=${body}`;
  }, []);

  const whatsappHref = useMemo(() => {
    const message = encodeURIComponent(
      "Hi Dhananjay! 👋\n\nI visited your portfolio and I'd like to connect with you.\n\nLooking forward to hearing from you!"
    );
    const digits = DATA.phoneRaw.replace(/\D/g, "");
    return `https://wa.me/${digits}?text=${message}`;
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollRatio(docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0);

      const current = NAV_ITEMS.find(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom >= 140;
      });
      setActiveSection(current ? current.id : "");
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll(".fade-up");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, [activeFilter]);

  const navigateTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(DATA.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="site-shell">
      <div className="dot-canvas" aria-hidden="true" />
      <div className="top-aurora" aria-hidden="true" />
      <div className="scroll-bar" style={{ width: `${scrollRatio}%` }} />

      {/* Top Navigation */}
      <header className="header">
        <div className="container header-inner">
          <button className="logo-btn" onClick={() => navigateTo("top")}>
            <span className="logo-emblem">DK</span>
            <span className="logo-name">{DATA.name}</span>
          </button>

          <nav className={`nav-pill-group ${menuOpen ? "is-open" : ""}`} aria-label="Primary">
            {NAV_ITEMS.map(({ id, label }) => (
              <button
                key={id}
                className={`nav-pill ${activeSection === id ? "is-active" : ""}`}
                onClick={() => navigateTo(id)}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="header-actions">
            <a
              href={DATA.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="btn-primary btn-sm"
            >
              Resume ↗
            </a>
            <button
              className="hamburger-btn"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>

      <main id="top">
        {/* Hero Section */}
        <section className="hero-wrap container">
          <div className="hero-grid">
            <div className="hero-left">
              <div className="status-badge">
                <span className="status-indicator" />
                <span>Open to Software Engineering Opportunities</span>
              </div>

              <h1 className="hero-title">
                Building scalable web systems as a{" "}
                <span className="gradient-ink">{DATA.role}</span>.
              </h1>

              <p className="hero-lead">{DATA.summary}</p>

              <div className="hero-buttons">
                <button className="btn-primary" onClick={() => navigateTo("projects")}>
                  Explore Projects →
                </button>
                <button className="btn-secondary" onClick={() => navigateTo("contact")}>
                  Get in Touch
                </button>
              </div>

              <div className="hero-links">
                <a href={DATA.github} target="_blank" rel="noreferrer" className="text-link">
                  GitHub ↗
                </a>
                <span className="dot-sep">•</span>
                <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="text-link">
                  LinkedIn ↗
                </a>
                <span className="dot-sep">•</span>
                <span className="loc-text">📍 {DATA.location}</span>
              </div>
            </div>

            {/* Futuristic Profile & Architecture Card */}
            <aside className="hero-right">
              <div className="profile-showcase">
                <div className="profile-top">
                  <div className="avatar-frame" aria-hidden="true">
                    <div className="avatar-core">
                      <span>DK</span>
                    </div>
                  </div>
                  <div className="profile-identity">
                    <h2>{DATA.name}</h2>
                    <p>{DATA.role}</p>
                    <span className="profile-loc">{DATA.location}</span>
                  </div>
                </div>

                <div className="focus-strip">
                  {DATA.specialties.map((item) => (
                    <span key={item} className="focus-pill">
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mini-code-box">
                  <div className="code-header">
                    <span>Application.java</span>
                    <span className="code-lang">Spring Boot</span>
                  </div>
                  <pre>
                    <code>
                      <span className="tok-ann">@SpringBootApplication</span>
                      {"\n"}
                      <span className="tok-kw">public class</span>{" "}
                      <span className="tok-type">PortfolioApplication</span> {"{\n"}
                      {"  "}
                      <span className="tok-kw">public static void</span> main(String[] args) {"{\n"}
                      {"    "}SpringApplication.run(PortfolioApplication.class, args);
                      {"\n  }\n}"}
                    </code>
                  </pre>
                </div>

                <div className="kpi-row">
                  {DATA.stats.map((stat) => (
                    <div key={stat.label} className="kpi-box">
                      <span className="kpi-num">
                        {stat.label === "Projects" ? DATA.projects.length : stat.value}
                      </span>
                      <span className="kpi-lbl">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* Section 01: About / Engineering Profile */}
        <section id="about" className="section-block container fade-up">
          <div className="split-section">
            <div className="split-sidebar">
              <span className="eyebrow-tag">01 / PROFILE</span>
              <h2 className="section-heading">Engineering Approach</h2>
            </div>

            <div className="split-body">
              <div className="surface-card about-panel">
                <p className="about-paragraph">{DATA.summary}</p>
                <div className="about-highlights">
                  <div className="highlight-item">
                    <span className="highlight-k">Primary Stack</span>
                    <span className="highlight-v">Java, Spring Boot, React &amp; MySQL</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-k">Infrastructure</span>
                    <span className="highlight-v">Docker, AWS EC2, Linux, Nginx &amp; CI/CD</span>
                  </div>
                  <div className="highlight-item">
                    <span className="highlight-k">Currently Advancing</span>
                    <span className="highlight-v">Kubernetes &amp; Cloud Deployments</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Skills Matrix */}
        <section id="skills" className="section-block container fade-up">
          <div className="split-section">
            <div className="split-sidebar">
              <span className="eyebrow-tag">02 / CAPABILITIES</span>
              <h2 className="section-heading">Technical Stack</h2>
              <p className="sidebar-note">
                Core languages, frameworks, databases, and deployment tools used across my builds.
              </p>
            </div>

            <div className="split-body">
              <div className="skills-stack">
                {Object.entries(DATA.skills).map(([category, items]) => (
                  <div key={category} className="surface-card skill-group-card">
                    <div className="skill-group-header">
                      <div className="skill-title-wrap">
                        <span className="skill-emoji">{CATEGORY_META[category]?.icon}</span>
                        <h3>{category}</h3>
                      </div>
                      <span className="skill-subtag">{CATEGORY_META[category]?.tag}</span>
                    </div>

                    <div className="skill-tags">
                      {items.map((skill) => (
                        <span key={skill} className="skill-tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: Projects */}
        <section id="projects" className="section-block container fade-up">
          <div className="projects-header">
            <div>
              <span className="eyebrow-tag">03 / WORK</span>
              <h2 className="section-heading">Selected Projects</h2>
            </div>

            <div className="filter-bar" role="tablist" aria-label="Filter projects">
              {filterTabs.map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeFilter === tab}
                  className={`filter-chip ${activeFilter === tab ? "is-active" : ""}`}
                  onClick={() => setActiveFilter(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="projects-grid">
            {visibleProjects.map((project, index) => (
              <article
                key={project.title}
                className={`surface-card project-tile ${
                  index === 0 && activeFilter === "All" ? "is-featured" : ""
                }`}
              >
                <div className="tile-top">
                  <div className="tile-icon">{project.icon}</div>
                  <div className="tile-meta">
                    {project.links.demo && <span className="live-pill">Live</span>}
                    <span className="tile-num">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                </div>

                <h3 className="tile-title">{project.title}</h3>
                <p className="tile-desc">{project.desc}</p>

                <div className="tile-stack">
                  {project.stack.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                {Object.keys(project.links).length > 0 && (
                  <div className="tile-links">
                    {Object.entries(project.links).map(([type, url]) => (
                      <a
                        key={type}
                        href={url}
                        target="_blank"
                        rel="noreferrer"
                        className={`tile-link ${type === "demo" ? "tile-link-primary" : ""}`}
                      >
                        {LINK_LABELS[type] ?? "View"} ↗
                      </a>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Section 04: Experience Timeline */}
        <section id="experience" className="section-block container fade-up">
          <div className="split-section">
            <div className="split-sidebar">
              <span className="eyebrow-tag">04 / EXPERIENCE</span>
              <h2 className="section-heading">Work History</h2>
            </div>

            <div className="split-body">
              <div className="timeline-track">
                {DATA.experience.map((exp) => (
                  <div key={`${exp.role}-${exp.period}`} className="timeline-node">
                    <span className="node-dot" />
                    <div className="surface-card exp-panel">
                      <div className="exp-top">
                        <div>
                          <h3 className="exp-title">{exp.role}</h3>
                          <p className="exp-org">{exp.company}</p>
                        </div>
                        <span className="exp-date">{exp.period}</span>
                      </div>

                      <ul className="exp-list">
                        {exp.points.map((point, idx) => (
                          <li key={idx}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Section 05: Contact */}
        <section id="contact" className="section-block container fade-up">
          <div className="contact-banner">
            <div className="contact-intro">
              <span className="eyebrow-tag">05 / CONTACT</span>
              <h2 className="contact-heading">Let's build something reliable together.</h2>
              <p className="contact-sub">
                I'm open to full-stack and backend engineering roles, internships, and collaborative
                projects. Reach out directly through any channel below.
              </p>

              <div className="contact-cta-row">
                <a href={mailtoHref} className="btn-primary">
                  Send an Email ↗
                </a>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-secondary">
                  WhatsApp Chat ↗
                </a>
              </div>
            </div>

            <div className="contact-cards-col">
              <div className="contact-detail-box">
                <div>
                  <span className="detail-label">Email Address</span>
                  <a href={mailtoHref} className="detail-value">
                    {DATA.email}
                  </a>
                </div>
                <button onClick={copyEmail} className="copy-action">
                  {copied ? "Copied ✓" : "Copy"}
                </button>
              </div>

              <div className="contact-detail-box">
                <div>
                  <span className="detail-label">Phone / Direct</span>
                  <a href={`tel:${DATA.phoneRaw}`} className="detail-value">
                    {DATA.phone}
                  </a>
                </div>
                <span className="detail-badge">{DATA.location}</span>
              </div>

              <div className="social-grid">
                <a href={DATA.github} target="_blank" rel="noreferrer" className="social-box">
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a href={DATA.linkedin} target="_blank" rel="noreferrer" className="social-box">
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container footer-row">
          <span>
            © {new Date().getFullYear()} {DATA.name}. All rights reserved.
          </span>
          <span>Built with React &amp; Vite</span>
        </div>
      </footer>
    </div>
  );
}

export default App;