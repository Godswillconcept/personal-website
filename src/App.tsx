import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, ArrowDown, Download, Code, GraduationCap, Award, Sun, Moon, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [typedText, setTypedText] = useState('');
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const words = ['Full Stack Developer', 'Mobile App Developer', 'Backend Developer'];
  
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (savedTheme) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }
  }, []);
  
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);
  
  // Typing effect
  useEffect(() => {
    const currentWord = words[currentWordIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 0 : 1500;
    
    const timer = setTimeout(() => {
      if (!isDeleting && typedText === currentWord) {
        // Pause before deleting
        setTimeout(() => setIsDeleting(true), pauseTime);
      } else if (isDeleting && typedText === '') {
        // Move to next word
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
      } else {
        // Type or delete
        setTypedText((prev) => {
          if (isDeleting) {
            return prev.slice(0, -1);
          } else {
            return currentWord.slice(0, prev.length + 1);
          }
        });
      }
    }, typingSpeed);
    
    return () => clearTimeout(timer);
  }, [typedText, currentWordIndex, isDeleting, words]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 dark:from-slate-900 dark:via-purple-900 dark:to-slate-900 transition-all duration-500">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-purple-800/30 transition-all duration-300">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <img src="/Godswill Concept logo.png" alt="Godswill Concept Logo" className="h-8 w-8 rounded-lg" />
              <span className="text-xl font-bold text-gray-900 dark:text-white transition-colors">Olatunji</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#home" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">Home</a>
              <a href="#about" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">About</a>
              <a href="#resume" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">Resume</a>
              <a href="#skills" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">Skills</a>
              <a href="#projects" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">Projects</a>
              <a href="#contact" className="text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors">Contact</a>
            </div>
            <div className="flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className="p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300 group"
                aria-label="Toggle theme"
              >
                <Sun className="w-5 h-5 text-yellow-500 dark:hidden" />
                <Moon className="w-5 h-5 text-purple-400 hidden dark:block" />
              </button>
              <button
                onClick={toggleMenu}
                className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-slate-800 hover:bg-gray-200 dark:hover:bg-slate-700 transition-all duration-300"
                aria-label="Toggle menu"
              >
                <Menu className={`w-5 h-5 text-gray-600 dark:text-gray-300 ${isMenuOpen ? 'hidden' : 'block'}`} />
                <X className={`w-5 h-5 text-gray-600 dark:text-gray-300 ${isMenuOpen ? 'block' : 'hidden'}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-16 left-0 right-0 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-gray-200 dark:border-purple-800/30 transition-all duration-300 z-40 ${isMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'}`}>
        <div className="px-6 py-4 space-y-2">
          <a href="#home" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Home</a>
          <a href="#about" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>About</a>
          <a href="#resume" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Resume</a>
          <a href="#skills" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Skills</a>
          <a href="#projects" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Projects</a>
          <a href="#contact" className="block py-2 text-gray-700 dark:text-gray-300 hover:text-primary-600 dark:hover:text-purple-400 transition-colors" onClick={() => setIsMenuOpen(false)}>Contact</a>
        </div>
      </div>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-white mb-6 transition-colors">
              Olatunji Abass Adewale
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 transition-colors">
              <span>{typedText}</span>
              <span className="inline-block w-1 h-6 bg-primary-600 dark:bg-purple-400 ml-1 animate-pulse"></span>
            </p>
            <div className="text-lg text-gray-500 dark:text-gray-400 mb-12 max-w-2xl mx-auto transition-colors">
              Passionate about creating elegant solutions to complex problems. 
              Specializing in modern web technologies and cross-platform mobile development.
            </div>
            
            <div className="flex justify-center space-x-6 mb-12">
              <a href="mailto:olatunjiabass01@gmail.com" className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 group">
                <Mail className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>
              <a href="https://github.com/Godswillconcept" className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 group">
                <Github className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>
              <a href="https://linkedin.com/in/godswillconcept" className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 group">
                <Linkedin className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>
              <a href="https://twitter.com/godswillconcept" className="p-3 bg-white dark:bg-slate-800 rounded-full shadow-md hover:shadow-lg hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 group">
                <Twitter className="w-5 h-5 text-gray-700 dark:text-gray-300 group-hover:text-primary-600 dark:group-hover:text-purple-400 transition-colors" />
              </a>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <a href="/Olatunji_Abass_Adewale_VisualCV_Resume.pdf" download className="px-8 py-3 bg-primary-600 dark:bg-purple-600 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center shadow-lg hover:shadow-purple-500/25">
                <Download className="w-5 h-5 mr-2" />
                Download Resume
              </a>
              <a href="#contact" className="px-8 py-3 border border-gray-300 dark:border-purple-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-300 transform hover:scale-105">
                Get in Touch
              </a>
            </div>
            <div className="animate-bounce mt-16">
              <ArrowDown className="w-6 h-6 text-gray-400 dark:text-gray-500 mx-auto" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-6 bg-white dark:bg-slate-800/50 transition-all duration-500">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 transition-colors">About Me</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6 transition-colors">
                  Crafting Digital Experiences with Purpose
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed transition-colors">
                  I'm a passionate full-stack developer with a keen eye for design and a love for creating 
                  seamless user experiences. With expertise spanning from frontend aesthetics to backend architecture, 
                  I bring ideas to life through clean, efficient code.
                </p>
                <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed transition-colors">
                  My journey in tech has been driven by curiosity and a constant desire to learn. 
                  From building responsive web applications to developing cross-platform mobile solutions, 
                  I thrive on challenges that push the boundaries of what's possible.
                </p>
                <div className="grid grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 dark:text-purple-400 mb-2 transition-colors">50+</div>
                    <div className="text-gray-600 dark:text-gray-400 transition-colors">Projects Completed</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 dark:text-purple-400 mb-2 transition-colors">5+</div>
                    <div className="text-gray-600 dark:text-gray-400 transition-colors">Years Experience</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 dark:text-purple-400 mb-2 transition-colors">100%</div>
                    <div className="text-gray-600 dark:text-gray-400 transition-colors">Client Satisfaction</div>
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300">
                  <GraduationCap className="w-8 h-8 text-primary-600 dark:text-purple-400 mb-4 transition-colors" />
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Education</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors">Computer Science & Software Engineering</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300">
                  <Award className="w-8 h-8 text-primary-600 dark:text-purple-400 mb-4 transition-colors" />
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Achievements</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors">Multiple certifications & awards</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300">
                  <Code className="w-8 h-8 text-primary-600 dark:text-purple-400 mb-4 transition-colors" />
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Development</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors">Full-stack & mobile apps</p>
                </div>
                <div className="bg-gray-50 dark:bg-slate-900/50 p-6 rounded-xl hover:shadow-lg hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300">
                  <Github className="w-8 h-8 text-primary-600 dark:text-purple-400 mb-4 transition-colors" />
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Open Source</h4>
                  <p className="text-gray-600 dark:text-gray-300 text-sm transition-colors">Active contributor</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-20 px-6 bg-white dark:bg-slate-800/50 transition-all duration-500">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-8 transition-colors">Resume</h2>
            <div className="bg-gray-50 dark:bg-slate-900/50 rounded-xl p-8 text-center card-ambient border border-gray-200 dark:border-purple-800/30">
              <div className="mb-6">
                <div className="w-16 h-16 bg-primary-100 dark:bg-purple-900/50 rounded-full flex items-center justify-center mx-auto mb-4 transition-all duration-300">
                  <Download className="w-8 h-8 text-primary-600 dark:text-purple-400 transition-colors" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4 transition-colors">Download My Resume</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto transition-colors">
                  Get a comprehensive overview of my professional experience, skills, and qualifications. 
                  My resume includes detailed information about my education, work history, and technical expertise.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a href="/Olatunji_Abass_Adewale_VisualCV_Resume.pdf" download className="px-8 py-3 bg-primary-600 dark:bg-purple-600 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 inline-flex items-center justify-center shadow-lg hover:shadow-purple-500/25">
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume (PDF)
                </a>
                <a href="mailto:olatunjiabass01@gmail.com" className="px-8 py-3 border border-gray-300 dark:border-purple-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-300 transform hover:scale-105">
                  Request More Information
                </a>
              </div>
              <div className="mt-8 text-sm text-gray-500 dark:text-gray-400 transition-colors">
                <p>Resume includes: Professional Experience • Education • Technical Skills • Projects • Certifications</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-6 bg-gray-50 dark:bg-slate-900/50 transition-all duration-500">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 transition-colors">Skills & Expertise</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300 card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 transition-colors">Frontend Development</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• JavaScript & ES6+</li>
                  <li>• HTML5 & CSS3</li>
                  <li>• Tailwind CSS</li>
                  <li>• Responsive Design</li>
                  <li>• Web Audio API</li>
                </ul>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300 card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 transition-colors">Mobile Development</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Dart & Flutter</li>
                  <li>• Cross-Platform Apps</li>
                  <li>• Mobile UI/UX</li>
                  <li>• State Management</li>
                  <li>• API Integration</li>
                </ul>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl p-6 hover:shadow-xl hover:shadow-purple-500/10 dark:hover:shadow-purple-400/10 transition-all duration-300 card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4 transition-colors">Backend & Tools</h3>
                <ul className="space-y-2 text-gray-600 dark:text-gray-300">
                  <li>• Node.js & Express</li>
                  <li>• RESTful APIs</li>
                  <li>• Git & GitHub</li>
                  <li>• Python</li>
                  <li>• Database Design</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-6 bg-white dark:bg-slate-800/50 transition-all duration-500">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-16 transition-colors">My GitHub Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-blue-400 to-indigo-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Alusoft Portal</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">A comprehensive web portal application built with JavaScript, featuring modern UI and responsive design.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">JavaScript</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Web App</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/alusoft-portal" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-purple-400 to-pink-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Alusoft Training</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">Training management system built with Dart and Flutter for cross-platform mobile application.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Dart</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Flutter</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/alusoft_training" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-green-400 to-teal-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">AUG Backend Class</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">Backend development training project with comprehensive API implementations and database design.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">JavaScript</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Backend</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/aug-backend-class" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-yellow-400 to-orange-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Scientific Calculator</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">Advanced scientific calculator with complex mathematical operations and beautiful UI design.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Python</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Desktop</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/Scientific-Calculator" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-red-400 to-rose-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Text-to-Speech</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">Web-based text-to-speech application using Web Speech API with multiple voice options.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">JavaScript</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Web Audio</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/text-to-speech" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
              <div className="bg-white dark:bg-slate-800 rounded-xl shadow-md hover:shadow-xl hover:shadow-purple-500/20 dark:hover:shadow-purple-400/20 transition-all duration-300 overflow-hidden card-ambient border border-gray-200 dark:border-purple-800/30 hover-lift">
                <div className="h-48 bg-gradient-to-br from-cyan-400 to-blue-600"></div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 transition-colors">Weather App</h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 transition-colors">Beautiful weather application with real-time data, forecasts, and elegant Flutter UI.</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Dart</span>
                    <span className="px-3 py-1 bg-primary-100 dark:bg-purple-900/50 text-primary-700 dark:text-purple-300 rounded-full text-sm transition-colors">Flutter</span>
                  </div>
                  <a href="https://github.com/Godswillconcept/Weather-App" className="text-primary-600 dark:text-purple-400 hover:text-primary-700 dark:hover:text-purple-300 font-medium text-sm transition-colors">
                    View on GitHub →
                  </a>
                </div>
              </div>
            </div>
            <div className="text-center mt-12">
              <a href="https://github.com/Godswillconcept" className="inline-flex items-center px-6 py-3 bg-primary-600 dark:bg-purple-600 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
                <Github className="w-5 h-5 mr-2" />
                View All Projects on GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gray-50 dark:bg-slate-900/50 transition-all duration-500">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 transition-colors">Get In Touch</h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-12 transition-colors">
              I'm always interested in hearing about new projects and opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="mailto:olatunjiabass01@gmail.com" className="px-8 py-3 bg-primary-600 dark:bg-purple-600 text-white rounded-lg hover:bg-primary-700 dark:hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/25">
                Send me an email
              </a>
              <a href="https://linkedin.com/in/godswillconcept" className="px-8 py-3 border border-gray-300 dark:border-purple-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-slate-800 transition-all duration-300 transform hover:scale-105">
                Connect on LinkedIn
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 bg-white dark:bg-slate-800 border-t border-gray-200 dark:border-purple-800/30 transition-all duration-500">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-gray-600 dark:text-gray-400 transition-colors">
            © {new Date().getFullYear()} Olatunji Abass Adewale
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
