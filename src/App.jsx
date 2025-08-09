import { useState, useEffect } from "react";
import Typewriter from "./components/Typewriter";

const App = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [cursorPosition, setCursorPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate fast loading
    const timer = setTimeout(() => setIsLoading(false), 800);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setMenuOpen(false);
    };

    const moveCursor = (e) => {
      setCursorPosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", moveCursor);
    };
  }, []);

  const projects = [
    {
      id: 1,
      title: "AI Image Generator",
      description:
        "Scalable image generation platform serving 1000+ daily users with AI-powered creative tools",
      tech: "React + Django + OpenAI",
      link: "#",
      gradient: "from-pink-500 to-rose-500",
      icon: "🎨",
      impact: "1000+ images generated daily",
    },
    {
      id: 2,
      title: "Voice Generator",
      description:
        "Enterprise-grade TTS solution with 95% accuracy and multi-language support",
      tech: "React + Django + TTS APIs",
      link: "#",
      gradient: "from-blue-500 to-cyan-500",
      icon: "🎤",
      impact: "95% accuracy rate",
    },
    {
      id: 3,
      title: "YouTube Script Generator",
      description:
        "Content creation tool that reduced script writing time by 80% for creators",
      tech: "React + Python + NLP",
      link: "#",
      gradient: "from-purple-500 to-indigo-500",
      icon: "📝",
      impact: "80% time reduction",
    },
    {
      id: 4,
      title: "Gym & Fitness System",
      description:
        "Comprehensive fitness platform with real-time progress tracking and personalized nutrition plans",
      tech: "Django + PostgreSQL + REST APIs",
      link: "#",
      gradient: "from-green-500 to-emerald-500",
      icon: "💪",
      impact: "Final year capstone project",
    },
  ];

  const skills = [
    { name: "React", level: 90, category: "frontend" },
    { name: "JavaScript", level: 85, category: "frontend" },
    { name: "Python", level: 80, category: "backend" },
    { name: "Django", level: 75, category: "backend" },
    { name: "Tailwind CSS", level: 88, category: "frontend" },
    { name: "PostgreSQL", level: 70, category: "database" },
    { name: "HTML5/CSS3", level: 95, category: "frontend" },
    { name: "Git", level: 65, category: "tools" },
  ];

  const ProgressBar = ({ skill, index }) => {
    const [animated, setAnimated] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setAnimated(true), index * 100 + 200);
      return () => clearTimeout(timer);
    }, [index]);

    const getCategoryColor = (category) => {
      switch (category) {
        case "frontend":
          return "from-cyan-400 to-blue-500";
        case "backend":
          return "from-purple-400 to-violet-500";
        case "database":
          return "from-green-400 to-emerald-500";
        case "tools":
          return "from-orange-400 to-red-500";
        default:
          return "from-cyan-400 to-purple-500";
      }
    };

    return (
      <div className="mb-6">
        <div className="flex justify-between mb-2">
          <span className="text-white font-medium">{skill.name}</span>
          <span className="text-cyan-400 font-bold">{skill.level}%</span>
        </div>
        <div className="w-full bg-gray-800/50 rounded-full h-3 overflow-hidden">
          <div
            className={`h-full bg-gradient-to-r ${getCategoryColor(
              skill.category
            )} transition-all duration-1000 ease-out rounded-full relative overflow-hidden`}
            style={{ width: animated ? `${skill.level}%` : "0%" }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
          </div>
        </div>
      </div>
    );
  };

  const LoadingScreen = () => (
    <div className="fixed inset-0 bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 flex items-center justify-center z-50">
      <div className="text-center">
        <div className="relative mb-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center animate-pulse">
            <span className="text-2xl font-bold">MF</span>
          </div>
          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full blur-lg opacity-50 animate-ping"></div>
        </div>
        <div className="w-64 h-1 bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-600 rounded-full animate-pulse"
            style={{
              animation: "loading 0.8s ease-in-out forwards",
            }}
          ></div>
        </div>
      </div>
      <style jsx>{`
        @keyframes loading {
          0% {
            width: 0%;
          }
          100% {
            width: 100%;
          }
        }
      `}</style>
    </div>
  );

  if (isLoading) {
    return <LoadingScreen />;
  }

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-violet-800 text-white overflow-x-hidden relative">
      {/* Animated background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 w-60 h-60 bg-violet-500/5 rounded-full blur-2xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Mobile menu button */}
      {isMobile && (
        <button
          onClick={toggleMenu}
          className="fixed top-6 right-6 z-50 p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all shadow-lg"
          aria-label="Menu"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      )}

      {/* Custom cursor */}
      {!isMobile && (
        <div
          className={`fixed w-6 h-6 rounded-full pointer-events-none z-50 transition-all duration-200 ${
            isHovering
              ? "bg-cyan-400/30 border-2 border-cyan-400"
              : "bg-white/20 border border-white/30"
          }`}
          style={{
            left: cursorPosition.x - 12,
            top: cursorPosition.y - 12,
            transform: `scale(${isHovering ? 1.5 : 1})`,
          }}
        />
      )}

      {/* Enhanced navbar */}
      <nav
        className={`backdrop-blur-xl bg-white/5 fixed top-0 w-full z-40 border-b border-white/10 transition-all duration-300 ${
          menuOpen ? "h-screen" : "h-auto"
        }`}
      >
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-pulse">
            Muhammad Faisal
          </div>

          {/* Desktop Navigation */}
          <div
            className={`hidden md:flex space-x-8 ${
              menuOpen ? "hidden" : "block"
            }`}
          >
            {["home", "about", "projects", "skills", "contact"].map((tab) => (
              <button
                key={tab}
                className={`capitalize relative px-4 py-2 rounded-lg transition-all duration-300 ${
                  activeTab === tab
                    ? "text-cyan-400 bg-white/10"
                    : "text-white/80 hover:text-cyan-400 hover:bg-white/5"
                }`}
                onClick={() => setActiveTab(tab)}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                {tab}
                {activeTab === tab && (
                  <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
                )}
              </button>
            ))}
          </div>

          {/* Mobile Navigation */}
          {isMobile && menuOpen && (
            <div className="absolute top-20 left-0 w-full px-6 py-8 bg-gray-900/95 backdrop-blur-xl">
              {["home", "about", "projects", "skills", "contact"].map((tab) => (
                <button
                  key={tab}
                  className={`block w-full text-left capitalize text-xl py-4 px-6 rounded-xl mb-3 transition-all ${
                    activeTab === tab
                      ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 text-cyan-400 border border-cyan-400/30"
                      : "text-white/80 hover:bg-white/10"
                  }`}
                  onClick={() => {
                    setActiveTab(tab);
                    setMenuOpen(false);
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          )}

          <a
            href="#contact"
            className={`px-6 py-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full text-sm font-medium shadow-xl hover:shadow-cyan-500/30 transition-all hover:scale-105 ${
              menuOpen ? "hidden md:block" : "block"
            }`}
            onMouseEnter={() => setIsHovering(true)}
            onMouseLeave={() => setIsHovering(false)}
          >
            Hire Me
          </a>
        </div>
      </nav>

      <main
        className={`pt-32 pb-20 container mx-auto px-6 transition-all duration-300 relative z-10 ${
          menuOpen ? "blur-sm" : "blur-0"
        }`}
      >
        {activeTab === "home" && (
          <section className="grid md:grid-cols-2 gap-12 items-center min-h-[70vh]">
            <div>
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 leading-tight">
                <Typewriter
                  phrases={["Full Stack", "React", "Django"]}
                  speed={100}
                />{" "}
                <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  Developer
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-white/80 mb-8 leading-relaxed">
                Faisal, a BSCS graduate from Khwaja Fareed University
                (2021-2025). I am engineer high-performance web applications
                that solve real-world challenges, combining clean code with
                intuitive design to deliver measurable impact.
              </p>

              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <button
                  onClick={() => setActiveTab("projects")}
                  className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full font-medium shadow-xl hover:shadow-cyan-500/40 transition-all hover:scale-105 text-center group"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  <span className="flex items-center justify-center space-x-2">
                    <span>View Projects</span>
                    <svg
                      className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </span>
                </button>
                <button
                  onClick={() => setActiveTab("contact")}
                  className="px-8 py-4 border-2 border-white/20 rounded-full font-medium hover:bg-white/10 hover:border-cyan-400/50 transition-all text-center backdrop-blur-sm"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                >
                  Contact Me
                </button>
              </div>
            </div>

            <div className="relative mt-12 md:mt-0">
              <div className="absolute -inset-8 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-gray-800/30 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/20 p-2 shadow-2xl">
                <div className="h-80 bg-gradient-to-br from-gray-900/80 to-gray-800/80 rounded-xl flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10"></div>
                  <div className="text-center p-8 relative z-10">
                    <div className="w-28 h-28 mx-auto mb-6 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl animate-bounce">
                      <span className="text-3xl font-bold">MF</span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Muhammad Faisal</h3>
                    <p className="text-cyan-400 font-medium">
                      Full Stack Developer
                    </p>
                    <div className="flex justify-center space-x-4 mt-4">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-ping"></div>
                      <span className="text-sm text-green-400">
                        Available for work
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "about" && (
          <section className="py-12 max-w-4xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
              About{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Me
              </span>
            </h2>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div className="space-y-6">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-cyan-400/30 transition-all">
                  <h3 className="text-2xl font-bold mb-4 text-cyan-400">
                    My Journey
                  </h3>
                  <p className="text-white/80 leading-relaxed mb-4">
                    I'm a results-driven Full Stack Developer who recently
                    graduated with a BSCS degree from Khwaja Fareed University
                    (2021-2025). I specialize in building scalable applications
                    that deliver measurable business value and exceptional user
                    experiences.
                  </p>
                  <p className="text-white/80 leading-relaxed">
                    My expertise spans from creating responsive frontends with
                    React to developing robust backend systems with Django. I
                    focus on performance optimization, user-centered design, and
                    integrating AI solutions that solve real business
                    challenges.
                  </p>
                </div>

                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10 hover:border-purple-400/30 transition-all">
                  <h3 className="text-2xl font-bold mb-4 text-purple-400">
                    What I Do
                  </h3>
                  <ul className="space-y-3 text-white/80">
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                      <span>Scalable Web Applications & API Development</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                      <span>AI Integration & Performance Optimization</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                      <span>User-Centric Design & Frontend Development</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      <span>Database Architecture & System Design</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                  <h3 className="text-2xl font-bold mb-6 text-center">
                    Quick Stats
                  </h3>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-cyan-400 mb-2">
                        4+
                      </div>
                      <div className="text-white/70">Projects</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-400 mb-2">
                        3.04
                      </div>
                      <div className="text-white/70">CGPA</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-pink-400 mb-2">
                        2+
                      </div>
                      <div className="text-white/70">Years</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-400 mb-2">
                        10+
                      </div>
                      <div className="text-white/70">Skills</div>
                    </div>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                  <h3 className="text-2xl font-bold mb-4 text-violet-400">
                    Experience
                  </h3>
                  <div className="space-y-4">
                    <div className="border-l-2 border-cyan-400 pl-4">
                      <h4 className="font-semibold text-cyan-400">
                        Generative AI Company
                      </h4>
                      <p className="text-white/70 text-sm">
                        AI Development & Integration
                      </p>
                    </div>
                    <div className="border-l-2 border-purple-400 pl-4">
                      <h4 className="font-semibold text-purple-400">
                        IT Skills Academy
                      </h4>
                      <p className="text-white/70 text-sm">
                        Teaching & Mentoring
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "projects" && (
          <section className="py-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Projects
              </span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {projects.map((project, index) => (
                <div
                  key={project.id}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 hover:border-cyan-400/30 transition-all group hover:scale-105 hover:shadow-2xl"
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  style={{
                    animation: `slideUp 0.6s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div
                    className={`h-48 bg-gradient-to-r ${project.gradient} relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                      <div className="text-center">
                        <div className="text-5xl mb-2 group-hover:scale-110 transition-transform">
                          {project.icon}
                        </div>
                        <div className="text-white/80 text-sm font-medium px-3 py-1 bg-black/30 rounded-full">
                          {project.impact}
                        </div>
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                    </div>
                    {/* Floating particles */}
                    <div
                      className="absolute top-8 left-8 w-2 h-2 bg-white/30 rounded-full animate-ping"
                      style={{ animationDelay: "0.5s" }}
                    ></div>
                    <div
                      className="absolute bottom-8 right-8 w-1 h-1 bg-white/40 rounded-full animate-ping"
                      style={{ animationDelay: "1s" }}
                    ></div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3 group-hover:text-cyan-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-white/70 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-sm px-3 py-1 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full border border-cyan-400/30 text-cyan-400">
                        {project.tech}
                      </span>
                      <a
                        href={project.link}
                        className="text-sm px-4 py-2 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-cyan-500 hover:to-purple-600 transition-all group/link"
                      >
                        <span className="flex items-center space-x-2">
                          <span>View</span>
                          <svg
                            className="w-4 h-4 group-hover/link:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                            />
                          </svg>
                        </span>
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === "skills" && (
          <section className="py-12">
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
              My{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Skills
              </span>
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="grid md:grid-cols-2 gap-12">
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                  <h3 className="text-2xl font-bold mb-8 text-cyan-400 flex items-center">
                    <div className="w-3 h-3 bg-cyan-400 rounded-full mr-3 animate-pulse"></div>
                    Technical Skills
                  </h3>
                  {skills.map((skill, index) => (
                    <ProgressBar key={skill.name} skill={skill} index={index} />
                  ))}
                </div>

                <div className="space-y-8">
                  <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                    <h3 className="text-2xl font-bold mb-6 text-purple-400">
                      Soft Skills
                    </h3>
                    <div className="space-y-4">
                      {[
                        "Problem Solving",
                        "Team Collaboration",
                        "Communication",
                        "Leadership",
                        "Time Management",
                      ].map((skill, index) => (
                        <div
                          key={skill}
                          className="flex items-center space-x-4"
                        >
                          <div
                            className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"
                            style={{ animationDelay: `${index * 0.2}s` }}
                          ></div>
                          <span className="text-white/80">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                    <h3 className="text-2xl font-bold mb-6 text-green-400">
                      Interests
                    </h3>
                    <div className="flex flex-wrap gap-3">
                      {[
                        "AI/ML",
                        "Web3",
                        "Mobile Apps",
                        "Cloud Computing",
                        "DevOps",
                      ].map((interest) => (
                        <span
                          key={interest}
                          className="px-4 py-2 bg-green-500/20 rounded-full text-green-400 text-sm border border-green-400/30"
                        >
                          {interest}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeTab === "contact" && (
          <section className="py-12 max-w-5xl mx-auto">
            <h2 className="text-4xl sm:text-5xl font-bold mb-12 text-center">
              Get In{" "}
              <span className="bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
                Touch
              </span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h3 className="text-2xl font-bold mb-8">Let's Connect</h3>

                <div className="space-y-6">
                  {[
                    {
                      icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                      label: "Email",
                      value: "mfaisal91445@gmail.com",
                      href: "mailto:mfaisal91445@gmail.com",
                      color: "cyan",
                    },
                    {
                      icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
                      label: "WhatsApp",
                      value: "+92 305 3091445",
                      href: "https://wa.me/923053091445",
                      color: "green",
                    },
                    {
                      icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
                      label: "Experience",
                      value: "AI Company & IT Academy",
                      href: "#",
                      color: "violet",
                    },
                  ].map((item, index) => (
                    <div
                      key={item.label}
                      className="flex items-start space-x-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-all border border-white/10 hover:border-cyan-400/30"
                    >
                      <div className={`p-3 bg-${item.color}-500/10 rounded-lg`}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          className={`h-6 w-6 text-${item.color}-400`}
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d={item.icon}
                          />
                        </svg>
                      </div>
                      <div>
                        <h4 className="font-medium text-white/80">
                          {item.label}
                        </h4>
                        <a
                          href={item.href}
                          className={`text-${item.color}-400 hover:underline`}
                          onMouseEnter={() => setIsHovering(true)}
                          onMouseLeave={() => setIsHovering(false)}
                        >
                          {item.value}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
                <h3 className="text-2xl font-bold mb-6">Send Message</h3>
                <form className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">
                      Name
                    </label>
                    <input
                      type="text"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all backdrop-blur-sm"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">
                      Email
                    </label>
                    <input
                      type="email"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all backdrop-blur-sm"
                      placeholder="your.email@example.com"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-white/80">
                      Message
                    </label>
                    <textarea
                      rows="4"
                      className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all backdrop-blur-sm resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    className="w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl font-medium hover:shadow-lg hover:shadow-cyan-500/30 transition-all hover:scale-105 group"
                    onMouseEnter={() => setIsHovering(true)}
                    onMouseLeave={() => setIsHovering(false)}
                  >
                    <span className="flex items-center justify-center space-x-2">
                      <span>Send Message</span>
                      <svg
                        className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                        />
                      </svg>
                    </span>
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className="py-8 border-t border-white/10 bg-white/5 backdrop-blur-xl relative z-10">
        <div className="container mx-auto px-6 text-center">
          <div className="flex justify-center space-x-6 mb-4">
            {[
              {
                name: "GitHub",
                icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22",
              },
              {
                name: "LinkedIn",
                icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z M2 4a2 2 0 114 0 2 2 0 01-4 0z",
              },
              {
                name: "Twitter",
                icon: "M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z",
              },
            ].map((social) => (
              <a
                key={social.name}
                href="#"
                className="p-3 rounded-full bg-white/10 hover:bg-cyan-500/20 transition-all hover:scale-110"
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d={social.icon}
                  />
                </svg>
              </a>
            ))}
          </div>
          <p className="text-white/60">
            © {new Date().getFullYear()} Muhammad Faisal. Crafted with ❤️ and
            React
          </p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default App;
