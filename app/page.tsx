"use client";

import { useState, useEffect } from "react";

export default function Portfolio() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Anandamayan Sundaresan(Full Stack dev).pdf"; // file inside public/
    link.download = "Anandamayan_Sundaresan_Resume.pdf"; // file name for user
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-background/95 backdrop-blur-sm shadow-lg border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-primary font-serif">
              {"<Anandamayan />"}
            </div>
            <div className="hidden md:flex space-x-8">
              {["About", "Skills", "Projects", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <section className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-background via-muted to-background">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-12">
            <div className="inline-block p-4 bg-primary/10 rounded-full mb-6">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl text-primary-foreground">👋</span>
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 leading-tight">
              Hi, I'm <span className="text-primary">Anandamayan</span>
            </h1>
            <h2 className="text-2xl md:text-4xl text-muted-foreground mb-8 font-serif">
              Full-Stack Developer & Creative Problem Solver
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Passionate full-stack developer crafting scalable web applications
              with modern technologies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="bg-primary text-primary-foreground px-10 py-4 rounded-xl hover:bg-primary/90 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              View My Work
            </button>
            <button
              onClick={downloadResume}
              className="bg-accent text-accent-foreground px-10 py-4 rounded-xl hover:bg-accent/90 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center gap-2 justify-center"
            >
              <span>📄</span>
              Download Resume
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="border-2 border-accent text-accent px-10 py-4 rounded-xl hover:bg-accent hover:text-accent-foreground transition-all duration-200 font-semibold text-lg"
            >
              Let's Connect
            </button>
          </div>
        </div>
      </section>

      <section id="about" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 text-primary">
            About Me
          </h2>
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <p className="text-xl leading-relaxed text-muted-foreground">
                With over 3+ years of experience crafting digital experiences, I
                specialize in building scalable, user-centric applications using
                cutting-edge technologies. My passion lies in transforming
                complex problems into elegant, intuitive solutions.
              </p>
              <p className="text-xl leading-relaxed text-muted-foreground">
                When I'm not immersed in code, you'll find me exploring emerging
                tech trends, contributing to open-source projects, or mentoring
                aspiring developers in the community.
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  "React Expert",
                  "UI/UX Enthusiast",
                  "Open Source Contributor",
                  "Tech Mentor",
                ].map((tag, index) => (
                  <span
                    key={index}
                    className="bg-accent/10 text-accent px-4 py-2 rounded-full font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg border border-border">
              <h3 className="text-2xl font-semibold mb-6 text-accent font-serif">
                Quick Facts
              </h3>
              <div className="space-y-4">
                {[
                  { icon: "🎓", text: "Information Tech Graduate" },
                  { icon: "💼", text: "3+ Years Professional Experience" },
                  { icon: "🌍", text: "Remote-First Developer" },
                  { icon: "☕", text: "Coffee & Code Enthusiast" },
                ].map((fact, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <span className="text-2xl">{fact.icon}</span>
                    <span className="text-lg text-card-foreground">
                      {fact.text}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="py-24 px-6 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 text-primary">
            Skills & Technologies
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Frontend",
                skills: ["React & Next.js", "TypeScript", "Tailwind CSS"],
                color: "primary",
              },
              {
                title: "Backend",
                skills: ["Node.js & Express", "MySQL", "MongoDB"],
                color: "accent",
              },
              {
                title: "Tools & DevOps",
                skills: ["Git & GitHub", "Docker", "AWS & Vercel"],
                color: "primary",
              },
            ].map((category, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div
                  className={`w-12 h-12 rounded-xl mb-6 flex items-center justify-center ${
                    category.color === "primary"
                      ? "bg-primary/10"
                      : "bg-accent/10"
                  }`}
                >
                  <div
                    className={`w-6 h-6 rounded-full ${
                      category.color === "primary" ? "bg-primary" : "bg-accent"
                    }`}
                  ></div>
                </div>
                <h3 className="text-2xl font-semibold mb-6 text-card-foreground font-serif">
                  {category.title}
                </h3>
                <ul className="space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <li
                      key={skillIndex}
                      className="text-muted-foreground flex items-center gap-3"
                    >
                      <div
                        className={`w-2 h-2 rounded-full ${
                          category.color === "primary"
                            ? "bg-primary"
                            : "bg-accent"
                        }`}
                      ></div>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="projects" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-5xl font-bold text-center mb-20 text-primary">
            Featured Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "E-Commerce Platform",
                description:
                  "Modern e-commerce solution with seamless user experience, payment integration, and admin dashboard.",
                tech: ["React", "Node.js", "Stripe", "MongoDB"],
                image: "/modern-ecommerce-dashboard.png",
              },
              {
                title: "Task Management Suite",
                description:
                  "Collaborative workspace with real-time updates, team management, and advanced project tracking.",
                tech: ["Next.js", "PostgreSQL", "Socket.io", "Prisma"],
                image: "/task-management-interface.png",
              },
              {
                title: "Weather Analytics Dashboard",
                description:
                  "Beautiful weather visualization with location services, forecasts, and interactive climate data.",
                tech: ["Vue.js", "D3.js", "Weather API", "Charts.js"],
                image: "/weather-dashboard-interface.png",
              },
            ].map((project, index) => (
              <div
                key={index}
                className="bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-card-foreground font-serif">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-24 px-6 bg-muted/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-8 text-primary">
            Let's Create Something Amazing
          </h2>
          <p className="text-xl text-muted-foreground mb-16 max-w-2xl mx-auto leading-relaxed">
            Ready to bring your next project to life? I'm always excited to
            collaborate on innovative ideas and challenging problems. Let's
            discuss how we can work together.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: "📧",
                label: "Email",
                value: "msanandamayan@gmail.com",
                color: "primary",
              },
              {
                icon: "💼",
                label: "LinkedIn",
                value: "https://www.linkedin.com/in/ananda-mayan/",
                color: "accent",
              },
              {
                icon: "🐙",
                label: "GitHub",
                value: "https://github.com/Anandamayan",
                color: "primary",
              },
            ].map((contact, index) => (
              <div
                key={index}
                className="bg-card p-6 rounded-2xl shadow-lg border border-border hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">{contact.icon}</div>
                <div
                  className={`font-semibold text-lg mb-2 ${
                    contact.color === "primary" ? "text-primary" : "text-accent"
                  }`}
                >
                  {contact.label}
                </div>
                <div className="text-muted-foreground">{contact.value}</div>
              </div>
            ))}
          </div>

          <button className="bg-accent text-accent-foreground px-12 py-4 rounded-xl hover:bg-accent/90 transition-all duration-200 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Start a Conversation
          </button>
        </div>
      </section>

      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-2xl font-bold text-primary mb-4 font-serif">
            {"<Anandamayan />"}
          </div>
          <p className="text-muted-foreground">
            © 2024 Anandamayan Developer. Crafted with passion using Next.js and
            Tailwind CSS.
          </p>
        </div>
      </footer>
    </div>
  );
}
