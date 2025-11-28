import React, { useState, useEffect } from 'react';
import { Github, Linkedin, Mail, Phone, Code2, Terminal, Braces, GitBranch, Server, Database, Award, Briefcase, GraduationCap, ExternalLink, ChevronDown, Menu, X, Cpu, Zap, Layers ,File} from 'lucide-react';

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [typedText, setTypedText] = useState('');
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
  
  const roles = ['Full-Stack Developer', 'MERN Stack Expert', 'Problem Solver', 'Software Engineer'];
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    const currentRole = roles[currentRoleIndex];
    if (typedText.length < currentRole.length) {
      const timeout = setTimeout(() => {
        setTypedText(currentRole.slice(0, typedText.length + 1));
      }, 100);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setTypedText('');
        setCurrentRoleIndex((currentRoleIndex + 1) % roles.length);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [typedText, currentRoleIndex]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      
      const sections = ['home', 'about', 'skills', 'projects', 'experience', 'education'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  const skills = {
    languages: [
      { name: 'Python', icon: '🐍' },
      { name: 'C++', icon: '⚡' },
      { name: 'JavaScript', icon: '🟨' },
      { name: 'TypeScript', icon: '🔷' }
    ],
    backend: [
      { name: 'Node.js', icon: '🟢' },
      { name: 'Express.js', icon: '⚫' },
      { name: 'WebRTC', icon: '📹' },
      { name: 'Socket.io', icon: '🔌' }
    ],
    frontend: [
      { name: 'React.js', icon: '⚛️' },
      { name: 'Next.js', icon: '▲' },
      { name: 'Tailwind', icon: '🎨' }
    ],
    tools: [
      { name: 'Git/GitHub', icon: '🔧' },
      { name: 'Docker', icon: '🐳' }
    ],
    databases: [
      { name: 'MongoDB', icon: '🍃' },
      { name: 'MySQL', icon: '🐬' }
    ]
  };

  const projects = [
    {
      title: 'Video Call & Screen Share',
      description: 'Real-time WebRTC video calling with custom signaling server using Socket.io for peer-to-peer communication',
      tags: ['WebRTC', 'Node.js', 'Socket.io'],
      icon: '📹',
      gradient: 'from-blue-500 to-cyan-500',
      url:"https://webrtc-protype-project.vercel.app/"
    },
    {
      title: 'Eventify',
      description: 'Full-stack event management platform with event creation, registration, and real-time status tracking',
      tags: ['MERN', 'MongoDB', 'Express'],
      icon: '🎉',
      gradient: 'from-purple-500 to-pink-500',
      url:"https://eventify-nass.vercel.app/"
    },
    {
      title: 'LMS Platform',
      description: 'Complete learning system with course management, enrollment tracking, and Razorpay payment integration',
      tags: ['React', 'Node.js', 'Razorpay'],
      icon: '📚',
      gradient: 'from-green-500 to-emerald-500',
      url:"https://github.com/sinnilay/lms"
    }
  ];

  return (
    <div className="bg-black text-white min-h-screen relative overflow-hidden">
      {/* Animated Grid Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
          animation: 'gridMove 20s linear infinite'
        }}></div>
        
        {/* Floating Code Symbols */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute text-cyan-500/20 font-mono text-2xl"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 10}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`
              }}
            >
              {['<>', '{...}', '( )', '[ ]', '=> ', 'fn', '//'][Math.floor(Math.random() * 7)]}
            </div>
          ))}
        </div>

        {/* Cursor Glow Effect */}
        <div
          className="absolute w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl pointer-events-none transition-all duration-300"
          style={{
            left: mousePosition.x - 192,
            top: mousePosition.y - 192,
          }}
        ></div>
      </div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-cyan-500/30 shadow-lg shadow-cyan-500/20' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Terminal className="w-6 h-6 text-cyan-400" />
              <span className="text-xl font-bold font-mono text-cyan-400">
                <span className="text-white">{'<'}</span>NilaySingh<span className="text-white">{'/>'}</span>
              </span>
            </div>
            
            <div className="hidden md:flex space-x-1">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`px-4 py-2 font-mono text-sm transition-all duration-300 rounded-lg ${
                    activeSection === item.toLowerCase() 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/50' 
                      : 'text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <button className="md:hidden text-cyan-400" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="md:hidden bg-black/95 backdrop-blur-xl border-b border-cyan-500/30">
            <div className="px-4 py-4 space-y-2">
              {['Home', 'About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className="block w-full text-left px-4 py-2 hover:bg-cyan-500/20 rounded-lg transition-colors font-mono"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative z-10 px-4 pt-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 md:gap-12 items-center w-full">
          {/* Left side - Text */}
          <div className="space-y-4 md:space-y-6 text-center md:text-left">
            <div className="flex items-center space-x-2 text-cyan-400 font-mono text-sm md:text-base justify-center md:justify-start">
              <Terminal className="w-4 h-4 md:w-5 md:h-5" />
              <span>$ whoami</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold">
              <span className="text-white">Hi, I'm</span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
                Nilay Singh
              </span>
            </h1>

            <div className="h-10 md:h-12 flex items-center justify-center md:justify-start">
              <span className="text-lg sm:text-xl md:text-2xl font-mono text-gray-300">
                {typedText}
                <span className="animate-pulse text-cyan-400">|</span>
              </span>
            </div>

            <p className="text-base sm:text-lg md:text-xl text-gray-400 leading-relaxed font-mono max-w-xl mx-auto md:mx-0">
              Building scalable web solutions with <span className="text-cyan-400">Node.js</span>, <span className="text-cyan-400">React</span>, and modern tech stack 🚀
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4 justify-center md:justify-start">
              <a 
                href="https://drive.google.com/file/d/1xT7QseM0SVwMZsz7JAvXDm6HgRiOwGXP/view?usp=sharing"
                className="px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/50 flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <File className="w-4 h-4 md:w-5 md:h-5" />
                Resume
              </a>
              <a 
                href="https://github.com/sinnilay"
                target="_blank"
                className="px-5 py-2.5 md:px-6 md:py-3 border-2 border-cyan-500 rounded-lg font-semibold hover:bg-cyan-500/10 transition-all duration-300 flex items-center justify-center gap-2 text-sm md:text-base"
              >
                <Github className="w-4 h-4 md:w-5 md:h-5" />
                GitHub
              </a>
            </div>

            <div className="flex gap-3 md:gap-4 pt-2 md:pt-4 justify-center md:justify-start">
              <a href="https://www.linkedin.com/in/nilay-singh-b29a9a229" target="_blank" className="w-10 h-10 md:w-12 md:h-12 border border-cyan-500/50 rounded-lg flex items-center justify-center hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110">
                <Linkedin className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
              </a>
              <a href="tel:+918318461569" className="w-10 h-10 md:w-12 md:h-12 border border-cyan-500/50 rounded-lg flex items-center justify-center hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110">
                <Phone className="w-4 h-4 md:w-5 md:h-5 text-cyan-400" />
              </a>
            </div>
          </div>

          {/* Right side - Animated Profile Card */}
          <div className="relative mt-8 md:mt-0">
            <div className="relative w-full max-w-sm md:max-w-md mx-auto">
              {/* Rotating Border */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-3xl animate-spin-slow opacity-75 blur-xl"></div>
              
              {/* Profile Card */}
              <div className="relative bg-gradient-to-br from-gray-900 to-black border-2 border-cyan-500/50 rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl">
                {/* Profile Image Placeholder */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 mx-auto mb-4 md:mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 p-1">
                  <div className="w-full h-full bg-gray-900 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl md:text-6xl">
                    👨‍💻
                  </div>
                </div>

                {/* Code-style Stats */}
                <div className="space-y-2 md:space-y-3 font-mono text-xs sm:text-sm">
                  <div className="flex items-center justify-between p-2 md:p-3 bg-black/50 rounded-lg border border-cyan-500/30">
                    <span className="text-gray-400">const role =</span>
                    <span className="text-cyan-400 text-xs sm:text-sm">"Full-Stack Dev"</span>
                  </div>
                  <div className="flex items-center justify-between p-2 md:p-3 bg-black/50 rounded-lg border border-cyan-500/30">
                    <span className="text-gray-400">const location =</span>
                    <span className="text-cyan-400">"India"</span>
                  </div>
                  <div className="flex items-center justify-between p-2 md:p-3 bg-black/50 rounded-lg border border-cyan-500/30">
                    <span className="text-gray-400">const status =</span>
                    <span className="text-green-400">"Available"</span>
                  </div>
                  <div className="flex items-center justify-between p-2 md:p-3 bg-black/50 rounded-lg border border-cyan-500/30">
                    <span className="text-gray-400">const coffee =</span>
                    <span className="text-cyan-400">∞</span>
                  </div>
                </div>

                {/* Tech Stack Icons */}
                <div className="flex justify-center gap-2 md:gap-3 mt-4 md:mt-6">
                  {['⚛️', '🟢', '🐍', '🔷', '🍃'].map((icon, i) => (
                    <div key={i} className="w-8 h-8 md:w-10 md:h-10 bg-black/50 border border-cyan-500/30 rounded-lg flex items-center justify-center text-lg md:text-xl hover:scale-110 transition-transform">
                      {icon}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
          <ChevronDown className="w-8 h-8 text-cyan-400" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 md:gap-3 mb-8 md:mb-12">
            <Code2 className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              <span className="text-cyan-400">01.</span> <span className="hidden sm:inline">About Me</span><span className="sm:hidden">About</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            <div className="space-y-3 md:space-y-4">
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                I'm a passionate <span className="text-cyan-400 font-semibold">Full-Stack Developer</span> specializing in building exceptional digital experiences. Currently working as a <span className="text-cyan-400 font-semibold">Software Developer Intern</span> at STACKIOT TECHNOLOGIES, where I contribute to cutting-edge projects.
              </p>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                I love turning complex problems into simple, beautiful solutions. My expertise spans across <span className="text-cyan-400">MERN stack</span>, <span className="text-cyan-400">WebRTC</span>, and modern development tools.
              </p>
              <p className="text-base md:text-lg text-gray-300 leading-relaxed">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source, or optimizing code performance.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:gap-4">
              {[
                { icon: Zap, label: 'Fast Learner', color: 'from-yellow-500 to-orange-500' },
                { icon: Layers, label: 'Problem Solver', color: 'from-blue-500 to-cyan-500' },
                { icon: GitBranch, label: 'Team Player', color: 'from-green-500 to-emerald-500' },
                { icon: Cpu, label: 'Tech Enthusiast', color: 'from-purple-500 to-pink-500' }
              ].map((item, i) => (
                <div key={i} className="p-4 md:p-6 bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-xl hover:border-cyan-500/60 transition-all duration-300 hover:scale-105">
                  <item.icon className={`w-8 h-8 md:w-10 md:h-10 mb-2 md:mb-3 bg-gradient-to-r ${item.color} bg-clip-text text-transparent`} strokeWidth={1.5} />
                  <p className="text-xs md:text-sm font-semibold text-gray-300">{item.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 md:gap-3 mb-8 md:mb-12">
            <Braces className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              <span className="text-cyan-400">02.</span> <span className="hidden sm:inline">Tech Arsenal</span><span className="sm:hidden">Skills</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category} className="group">
                <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-xl p-4 md:p-6 hover:border-cyan-500/60 transition-all duration-300 h-full">
                  <h3 className="text-lg md:text-xl font-bold mb-3 md:mb-4 text-cyan-400 capitalize font-mono flex items-center gap-2">
                    <span className="text-xl md:text-2xl">{items[0].icon}</span>
                    <span className="text-sm md:text-base">{category}</span>
                  </h3>
                  <div className="space-y-2 md:space-y-3">
                    {items.map((skill) => (
                      <div key={skill.name} className="flex items-center gap-2 md:gap-3 p-2 rounded-lg hover:bg-cyan-500/10 transition-colors">
                        <span className="text-lg md:text-2xl">{skill.icon}</span>
                        <span className="text-sm md:text-base text-gray-300">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 md:gap-3 mb-8 md:mb-12">
            <Terminal className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              <span className="text-cyan-400">03.</span> <span className="hidden sm:inline">Featured Work</span><span className="sm:hidden">Projects</span>
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-8">
            {projects.map((project, idx) => (
              <div key={idx} className="group relative">
                <div className={`absolute inset-0 bg-gradient-to-r ${project.gradient} opacity-0 group-hover:opacity-20 rounded-2xl blur-xl transition-opacity duration-500`}></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-4 md:p-6 hover:border-cyan-500/60 transition-all duration-300 h-full flex flex-col">
                  <div className="text-4xl md:text-5xl mb-3 md:mb-4">{project.icon}</div>
                  <h3 className="text-xl md:text-2xl font-bold mb-2 md:mb-3 text-white group-hover:text-cyan-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm md:text-base text-gray-400 mb-3 md:mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-3 md:mb-4">
                    {project.tags.map(tag => (
                      <span key={tag} className="px-2 py-1 md:px-3 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-xs text-cyan-400 font-mono">
                        {tag}
                      </span>
                    ))}
                  </div>
                 <a href={project.url}><button className="flex items-center gap-2 text-sm md:text-base text-cyan-400 hover:gap-3 transition-all">
                    View Project <ExternalLink className="w-3 h-3 md:w-4 md:h-4" />
                  </button></a> 
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 md:gap-3 mb-8 md:mb-12">
            <Briefcase className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              <span className="text-cyan-400">04.</span> Experience
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>

          <div className="space-y-6 md:space-y-8">
            <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-5 md:p-8 hover:border-cyan-500/60 transition-all duration-300">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3 md:mb-4">
                <div>
                  <h3 className="text-xl md:text-2xl font-bold text-cyan-400">Software Developer Intern</h3>
                  <p className="text-lg md:text-xl text-purple-400 font-semibold">STACKIOT TECHNOLOGIES Pvt. Ltd.</p>
                </div>
                <span className="text-sm md:text-base text-gray-400 font-mono mt-2 md:mt-0">July 2025 - Present</span>
              </div>
              <ul className="space-y-2 md:space-y-3 text-sm md:text-base text-gray-300">
                <li className="flex gap-2 md:gap-3">
                  <span className="text-cyan-400 mt-1">▹</span>
                  <span>Contributing to Voice Logger project using Electron, Node.js, TypeScript, and React</span>
                </li>
                <li className="flex gap-2 md:gap-3">
                  <span className="text-cyan-400 mt-1">▹</span>
                  <span>Implementing new features, fixing critical bugs, and improving application stability</span>
                </li>
                <li className="flex gap-2 md:gap-3">
                  <span className="text-cyan-400 mt-1">▹</span>
                  <span>Enhanced Dispatcher module performance and user experience</span>
                </li>
              </ul>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              <div className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/30 rounded-xl p-4 md:p-6 hover:border-yellow-500/60 transition-all duration-300">
                <Award className="w-8 h-8 md:w-10 md:h-10 text-yellow-400 mb-2 md:mb-3" />
                <h4 className="text-base md:text-lg font-bold text-yellow-400 mb-2">SIH 2023 Finalist</h4>
                <p className="text-sm md:text-base text-gray-400">National level hackathon by Ministry of Education & AICTE</p>
              </div>
              <div className="bg-gradient-to-br from-gray-900 to-black border border-yellow-500/30 rounded-xl p-4 md:p-6 hover:border-yellow-500/60 transition-all duration-300">
                <Award className="w-8 h-8 md:w-10 md:h-10 text-yellow-400 mb-2 md:mb-3" />
                <h4 className="text-base md:text-lg font-bold text-yellow-400 mb-2">First Prize Winner</h4>
                <p className="text-sm md:text-base text-gray-400">College-level working model project competition</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-2 md:gap-3 mb-8 md:mb-12">
            <GraduationCap className="w-6 h-6 md:w-8 md:h-8 text-cyan-400" />
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-mono">
              <span className="text-cyan-400">05.</span> Education
            </h2>
            <div className="flex-1 h-px bg-gradient-to-r from-cyan-500/50 to-transparent"></div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-5 md:p-8 hover:border-cyan-500/60 transition-all duration-300">
            <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-2">B.Tech in Computer Science</h3>
            <p className="text-lg md:text-xl text-purple-400 mb-2">St Aloysius Institute of Technology, Jabalpur</p>
            <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm md:text-base text-gray-400 font-mono mb-2 md:mb-4">
              <span>2021 - 2025</span>
              <span>•</span>
              <span className="text-cyan-400">CGPA: 7.8/10</span>
            </div>
          </div>
          <br />
           <div className="bg-gradient-to-br from-gray-900 to-black border border-cyan-500/30 rounded-2xl p-5 md:p-8 hover:border-cyan-500/60 transition-all duration-300">
            <h3 className="text-xl md:text-2xl font-bold text-cyan-400 mb-2">Higher Secondary</h3>
            <p className="text-lg md:text-xl text-purple-400 mb-2">RAMPUS,GKP,UP,CBSE BOARD</p>
            <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm md:text-base text-gray-400 font-mono mb-2 md:mb-4">
              <span>2020 - 2021</span>
              <span>•</span>
              <span className="text-cyan-400">Percentage: 74%</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 md:py-20 px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 md:mb-6 font-mono">
            <span className="text-cyan-400">06.</span> Get In Touch
          </h2>
          <p className="text-base md:text-xl text-gray-400 mb-6 md:mb-8 px-4">
            I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          <a 
            href="mailto:singhnilay55@gmail.com"
            className="inline-block px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg font-semibold text-base md:text-lg hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/50"
          >
            Say Hello 👋
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-6 md:py-8 px-4 border-t border-cyan-500/20 relative z-10">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-sm md:text-base text-gray-400 font-mono">
            <span className="text-cyan-400">{'<'}</span> Built with React & Tailwind CSS <span className="text-cyan-400">{'/>'}</span>
          </p>
          <p className="text-gray-600 text-xs md:text-sm mt-2">© 2025 Nilay Singh</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes gridMove {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }

        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}