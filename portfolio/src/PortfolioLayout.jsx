import React, { useState, useEffect } from 'react';
import {
  Home, User, Briefcase, Mail, Phone, MapPin, Calendar,
  ExternalLink, Github, Linkedin, Download, Award,
  GraduationCap, Code, Database, Globe, Star, Filter,
  Sun, Moon, ChevronDown, ChevronUp, Target, BookOpen,
  Trophy, Users, Heart, Zap
} from 'lucide-react';
import resume from './assets/fResume.pdf'
import certi1 from './assets/Completion Certificate _ SkillsBuild.pdf'
import certi2 from './assets/Oracle.pdf'
import certi3 from './assets/SAURABH-DALAL-Participant-Certificate.pdf'
import photo from './assets/photo.jpg'

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [darkMode, setDarkMode] = useState(false);
  const [expandedProject, setExpandedProject] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('technical');

  // Sample data - replace with your actual information
  const personalInfo = {
    name: "Saurabh Laxman Dalal",
    rollNo: "RBT23CB017",
    department: "Computer Science & Business Systems",
    year: "3rd Year",
    email: "saurabhdalal321@gmail.com",
    linkedin: "https://linkedin.com/in/saurabh-dalal-a14136295",
    github: "https://github.com/dalal2204",
    resume: resume, // Update with your actual path
    codeforces: "https://codeforces.com/profile/saurabh227",
    leetcode: "https://leetcode.com/Saurabh227",
    intro: "Passionate Computer Science student with a strong foundation in software development, data structures, and algorithms. Enthusiastic about machine learning and web technologies.",
    objectives: "To leverage my technical skills and passion for innovation to contribute to cutting-edge software solutions while continuously learning and growing in the field of technology."
  };

  const languages = [
    { name: "C++", level: 90, color: "bg-blue-500" },
    { name: "Java", level: 85, color: "bg-orange-500" },
    { name: "Python", level: 88, color: "bg-green-500" },
    { name: "JavaScript", level: 80, color: "bg-yellow-500" },
    { name: "SQL", level: 75, color: "bg-purple-500" },
    { name: "HTML/CSS", level: 85, color: "bg-red-500" }
  ];

  const achievements = [
    {
      title: "Merit Scholarship",
      description: "Received merit scholarship for academic excellence",
      date: "2023",
      type: "Academic"
    },
  ];

  const academics = [
    {
      degree: "B.Tech Computer Science & Business Systems",
      institution: "Savitribai Phule University",
      year: "2023-2027",
      score: "9.4 CGPA"
    },
    {
      degree: "B.Tech",
      institution: "JSPM's Rajarshi Shahu College of Engineering, Pune",
      year: "2025",
      score: "94%"
    },
    {
      degree: "Secondary School",
      institution: "Sahakar Vidya Mandir, Jalgaon(Jamod)",
      year: "2020",
      score: "93%"
    },
    {
      degree: "Higher Secondary School",
      institution: "Sahakar Vidya Mandir, Jalgaon(Jamod)",
      year: "2022",
      score: "75%"
    }
  ];

  const semesterGPA = [
    { semester: "Sem 1", gpa: 9.86 },
    { semester: "Sem 2", gpa: 9.71 },
    { semester: "Sem 3", gpa: 9.67 },
    { semester: "Sem 4", gpa: 9.4 },
  ];

  const skills = {
    "Programming Languages": ["C++", "Java", "Python", "JavaScript", "SQL"],
    "Tools & Frameworks": ["React", "Node.js", "MongoDB", "Git"],
    "Domain Expertise": ["Web Development", "Data Structures", "Algorithm Design"]
  };

  const projects = [
    {
      title: "URL Shortener",
      description: "Web application that converts long URLs into short, shareable links",
      tools: ["React", "Node.js", "MongoDB", "Stripe"],
      role: "Full Stack Developer",
      status: "Completed",
      outcome: "Successfully deployed with 100+ users", 
      github: "https://github.com/dalal2204/URLShortner",
      category: "web",
      image: "🛒"
    },
    {
      title: "ML Prediction Model",
      description: "Stock price prediction using LSTM neural networks",
      tools: ["Python", "TensorFlow", "Pandas", "Matplotlib"],
      role: "Data Scientist", 
      status: "Completed",
      outcome: "Achieved 85% accuracy in predictions",
      github: "https://github.com/dalal2204/Stock-Price-Prediction-using-LSTM",
      category: "ml",
      image: "📊"
    },
    {
      title: "Email Spam Classifier",
      description: "Machine learning model to detect spam emails using bagging ensemble methods",
      tools: ["Python", "Scikit-learn", "NLTK", "Pandas"],
      role: "Machine Learning Engineer",
      status: "Completed", 
      outcome: "Achieved 94% accuracy in spam detection",
      github: "https://github.com/dalal2204/ML_Project",
      category: "ml",
      image: "✉️"
    },
    {
      title: "Advanced To-Do List",
      description: "Feature-rich task management application with categories, priorities, and reminders",
      tools: ["React", "Node.js", "MongoDB", "Express"],
      role: "Full Stack Developer",
      status: "Completed",
      outcome: "Successfully implemented CRUD operations with user authentication",
      github: "https://github.com/dalal2204/To-Do-List", 
      category: "web",
      image: "📝"
    }
  ];

  const certifications = [
    {
      title: "Introduction to Artificial Intelligence",
      platform: "IBM Skills Build",
      date: "2023",
      file: certi1, // Update with your actual file path
    },
    {
      title: "Oracale Cloud Infrastructure  Certified AI Foundation Associate",
      platform: "Oracle",
      date: "2025",
      file: certi2 // Update with your actual file path
    },
    {
      title: "CPP Training",
      platform: "IIT Bombay",
      date: "2024",
      file: certi3 // Update with your actual file path
    }
  ];

  const activities = {
    technical: [
      {
        title: "Core Member of CCC",
        description: "Organized contests, workshops and competitions",
        period: "2025-2026"
      },
      {
        title: "Hackathons",
        description: "Developed innovative solutions and collaborated in 24-hour coding challenges",
        period: "2024"
      }
    ],
    nonTechnical: [
      {
        title: "Kabaddi League",
        description: "Participated in university team to inter-college championship",
        period: "2023-2024"
      },
      {
        title: "Community Service Volunteer",
        description: "Participated in rural education initiatives",
        period: "2023-2024"
      }
    ]
  };

  const goals = {
    shortTerm: [
      "Strengthen problem-solving and programming skills",
      "Build real-world projects to gain practical experience",
      "Contribute to open-source projects"
    ],
    longTerm: [
      "Contribute to impactful projects that benefit society",
      "Grow into a leadership role in the tech industry"
    ]
  };

  const learnings = [
    {
      title: "Data Structures & Algorithms",
      description: "Learning and practicing Data Structures and Algorithms to enhance coding efficiency",
      date: "2025"
    },
    {
      title: "Learning web technologies",
      description: "Exploring new terminologies, methods with Node.js",
      date: "2024"
    },
    {
      title: "Web Development",
      description: "Enhancing web development skills to build responsive and interactive web applications",
      date: "2025"
    }
  ];

  const aboutMe = {
  title: "More About Me",
  subtitle: "Beyond the technical skills",
  passions: [
    {
      icon: "💻",
      title: "Competitive Programming",
      description: "Passionate about problem-solving in a given time."
    },
    {
      icon: "🌄",
      title: "Travel & Exploration",
      description: "Exploring new places and cultures helps me refresh my perspective and creativity."
    },
    {
      icon: "🏅",
      title: "Sports & Fitness",
      description: "Staying active through sports & fitness activities helps me stay disciplined, focused, & energized."
    }
  ],
  paragraph:
    "I believe in staying curious and balanced — finding inspiration in small things, learning something new every day, and enjoying life beyond the screen."
};


  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'about', label: 'About', icon: User },
    { id: 'contact', label: 'Contact', icon: Mail }
  ];

  const socialLinks = [
    { icon: Github, url: personalInfo.github, label: "GitHub" },
    { icon: Linkedin, url: personalInfo.linkedin, label: "LinkedIn" },
    { icon: Globe, url: personalInfo.codeforces, label: "Codeforces" },
    { icon: Code, url: personalInfo.leetcode, label: "LeetCode" }
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const filteredProjects = projectFilter === 'all'
    ? projects
    : projects.filter(project => project.category === projectFilter);

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${darkMode ? 'bg-gray-800/95' : 'bg-white/95'} backdrop-blur-sm shadow-lg`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="font-bold text-xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {personalInfo.name}
            </div>

            <div className="hidden md:flex space-x-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollToSection(item.id)}
                    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${activeSection === item.id
                        ? 'text-blue-600 bg-blue-50 dark:bg-blue-900/20'
                        : 'hover:text-blue-600 dark:hover:text-blue-400'
                      }`}
                  >
                    <Icon size={16} />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-md ${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'} transition-colors duration-200`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-16 min-h-screen flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-5xl lg:text-6xl font-bold">
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text text-transparent">
                    {personalInfo.name}
                  </span>
                </h1>
                <div className="space-y-2 text-lg">
                  <p><strong>Roll No:</strong> {personalInfo.rollNo}</p>
                  <p><strong>Department:</strong> {personalInfo.department}</p>
                  <p><strong>Year:</strong> {personalInfo.year}</p>
                </div>
              </div>

              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                {personalInfo.intro}
              </p>

              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg ${darkMode
                          ? 'bg-gray-800 hover:bg-gray-700'
                          : 'bg-white hover:bg-gray-50'
                        } shadow-md hover:shadow-lg transition-all duration-200 border border-gray-200 dark:border-gray-700`}
                    >
                      <Icon size={20} />
                      <span>{social.label}</span>
                    </a>
                  );
                })}
                <a
                  href={personalInfo.resume}
                  download="Saurabh_Dalal_Resume.pdf"
                  className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white shadow-md hover:shadow-lg transition-all duration-200"
                >
                  <Download size={20} />
                  <span>Resume</span>
                </a>
              </div>
            </div>

            <div className="flex justify-center">
              <div className="w-64 h-64 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center overflow-hidden">
                  <img
                    src={photo}
                    alt="Profile"
                    className="w-full h-full object-cover rounded-full"
                  />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Career Objectives */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Career Objectives</h2>
          <div className="max-w-4xl mx-auto">
            <div className={`p-8 rounded-2xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
              <p className="text-lg leading-relaxed text-center">
                {personalInfo.objectives}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Languages Known */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Programming Languages</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map((lang, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg hover:shadow-xl transition-all duration-200`}>
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-lg font-semibold">{lang.name}</h3>
                  <span className="text-sm font-medium">{lang.level}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${lang.color} transition-all duration-500`}
                    style={{ width: `${lang.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Achievements & Awards</h2>
          <div className="space-y-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="text-white" size={20} />
                </div>
                <div className={`flex-1 p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-semibold">{achievement.title}</h3>
                    <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                      {achievement.type}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300 mb-2">{achievement.description}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{achievement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Academics */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Academic Background</h2>

          {/* Education Timeline */}
          <div className="mb-16">
            <h3 className="text-2xl font-semibold mb-8 text-center">Education History</h3>
            <div className="space-y-8">
              {academics.map((edu, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full flex items-center justify-center">
                    <GraduationCap className="text-white" size={20} />
                  </div>
                  <div className={`flex-1 p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
                    <h3 className="text-xl font-semibold">{edu.degree}</h3>
                    <p className="text-gray-600 dark:text-gray-300">{edu.institution}</p>
                    <div className="flex justify-between items-center mt-2">
                      <span className="text-sm text-gray-500 dark:text-gray-400">{edu.year}</span>
                      <span className="font-semibold text-green-600 dark:text-green-400">{edu.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* GPA Table */}
          <div>
            <h3 className="text-2xl font-semibold mb-8 text-center">Semester-wise Performance</h3>
            <div className={`overflow-hidden rounded-xl shadow-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
              <div className="grid grid-cols-4 lg:grid-cols-8 gap-1 p-1">
                {semesterGPA.map((sem, index) => (
                  <div key={index} className={`p-4 text-center ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                    <div className="text-sm font-medium">{sem.semester}</div>
                    <div className="text-lg font-bold text-blue-600 dark:text-blue-400">{sem.gpa}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Technical Skills</h2>
          <div className="grid lg:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
                <h3 className="text-xl font-semibold mb-4 text-center">{category}</h3>
                <div className="flex flex-wrap gap-2 justify-center">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm font-medium"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>

          {/* Filter Buttons */}
          <div className="flex justify-center mb-8 space-x-2">
            {['all', 'web', 'ml', 'mobile'].map((filter) => (
              <button
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors duration-200 ${projectFilter === filter
                    ? 'bg-blue-600 text-white'
                    : `${darkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-200 hover:bg-gray-300'}`
                  }`}
              >
                {filter.charAt(0).toUpperCase() + filter.slice(1)}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <div
                key={index}
                className={`group p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1`}
              >
                <div className="text-4xl mb-4 text-center">{project.image}</div>
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{project.description}</p>

                <div className="space-y-3 mb-4">
                  <div>
                    <span className="text-sm font-medium">Tools: </span>
                    <span className="text-sm">{project.tools.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Role: </span>
                    <span className="text-sm">{project.role}</span>
                  </div>
                  <div>
                    <span className="text-sm font-medium">Status: </span>
                    <span className={`text-sm px-2 py-1 rounded ${project.status === 'Completed'
                        ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                        : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                      }`}>
                      {project.status}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setExpandedProject(expandedProject === index ? null : index)}
                  className="w-full mb-4 py-2 text-sm text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors duration-200"
                >
                  {expandedProject === index ? 'Hide Details' : 'Show Details'}
                  {expandedProject === index ? <ChevronUp className="inline ml-1" size={16} /> : <ChevronDown className="inline ml-1" size={16} />}
                </button>

                {expandedProject === index && (
                  <div className="mb-4 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                    <p className="text-sm"><strong>Outcome:</strong> {project.outcome}</p>
                  </div>
                )}

                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Github size={16} />
                  <span>View Code</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Certifications</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {certifications.map((cert, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg hover:shadow-xl transition-all duration-200`}>
                <div className="flex items-start justify-between mb-4">
                  <Award className="text-yellow-500 flex-shrink-0" size={24} />
                  <Download className="text-gray-400 cursor-pointer hover:text-blue-600" size={16} />
                </div>
                <h3 className="text-lg font-semibold mb-2">{cert.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 mb-2">{cert.platform}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">{cert.date}</p>
                <a
                  href={cert.file}
                  download={`${cert.title.replace(/\s+/g, '_')}.pdf`}
                  className="mt-4 inline-flex items-center space-x-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <Download size={12} />
                  <span>Download Certificate</span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Activities */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Co-curricular & Extra-curricular</h2>

          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className={`p-1 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-gray-200'}`}>
              <button
                onClick={() => setActiveTab('technical')}
                className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${activeTab === 'technical'
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
              >
                Technical Activities
              </button>
              <button
                onClick={() => setActiveTab('nonTechnical')}
                className={`px-6 py-2 rounded-md font-medium transition-colors duration-200 ${activeTab === 'nonTechnical'
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-300 dark:hover:bg-gray-700'
                  }`}
              >
                Non-Technical Activities
              </button>
            </div>
          </div>

          {/* Tab Content */}
          <div className="grid md:grid-cols-2 gap-8">
            {activities[activeTab].map((activity, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg hover:shadow-xl transition-all duration-200`}>
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center">
                    {activeTab === 'technical' ? <Code className="text-white" size={20} /> : <Heart className="text-white" size={20} />}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{activity.title}</h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-3">{activity.description}</p>
                    <span className="text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">
                      {activity.period}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Goals */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Career Goals & Learning Path</h2>
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Short-term Goals */}
            <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-red-500 rounded-full flex items-center justify-center">
                  <Target className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-semibold">Short-term Goals</h3>
              </div>
              <ul className="space-y-4">
                {goals.shortTerm.map((goal, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 dark:text-gray-300">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Long-term Goals */}
            <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center">
                  <Zap className="text-white" size={24} />
                </div>
                <h3 className="text-2xl font-semibold">Long-term Goals</h3>
              </div>
              <ul className="space-y-4">
                {goals.longTerm.map((goal, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700 dark:text-gray-300">{goal}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Learning */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Personal Learning & Reflections</h2>
          <div className="space-y-8 max-w-4xl mx-auto">
            {learnings.map((learning, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-3 h-3 bg-blue-600 rounded-full mt-2"></div>
                <div className={`flex-1 p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold">{learning.title}</h3>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{learning.date}</span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-300">{learning.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-8">Download Resume</h2>
          <div className={`inline-block p-8 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-lg`}>
            <Download className="mx-auto mb-4 text-blue-600 dark:text-blue-400" size={48} />
            <h3 className="text-xl font-semibold mb-4">Get My Complete Resume</h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6">
              Download my detailed resume with all qualifications, projects, and experience.
            </p>
            <a
              href={personalInfo.resume}
              download="Saurabh_Dalal_Resume.pdf"
              className="inline-flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              <Download size={20} />
              <span>Download Resume (PDF)</span>
            </a>
          </div>
        </div>
      </section>
        
      {/* More About Me */}
      <section className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">{aboutMe.title}</h2>
          <h3 className="text-2xl font-semibold text-center mb-8">{aboutMe.subtitle}</h3>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {aboutMe.passions.map((passion, index) => (
              <div key={index} className={`p-6 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
                <div className="text-4xl mb-4">{passion.icon}</div>
                <h4 className="text-xl font-semibold mb-2">{passion.title}</h4>
                <p className="text-gray-600 dark:text-gray-300">{passion.description}</p>
              </div>
            ))}
          </div>

          <div className="max-w-3xl mx-auto text-center">
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {aboutMe.paragraph}
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-16 ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center mb-12">Get In Touch</h2>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold mb-6">Let's Connect!</h3>
                <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                  I'm always open to discussing new opportunities, collaborations, or just having a chat about technology.
                  Feel free to reach out through any of the platforms below.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Mail className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a href={`mailto:${personalInfo.email}`} className="text-blue-600 dark:text-blue-400 hover:underline">
                      {personalInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Linkedin className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                  <div>
                    <p className="font-medium">LinkedIn</p>
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Connect with me
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Github className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                  <div>
                    <p className="font-medium">GitHub</p>
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" className="text-blue-600 dark:text-blue-400 hover:underline">
                      Check out my code
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className={`p-8 rounded-xl ${darkMode ? 'bg-gray-700' : 'bg-gray-50'} shadow-lg`}>
              <h3 className="text-xl font-semibold mb-6">Quick Message</h3>
              <form className="space-y-4">
                <div>
                  <input
                    type="text"
                    placeholder="Your Name"
                    className={`w-full p-3 rounded-lg border ${darkMode
                        ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-300'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  />
                </div>
                <div>
                  <input
                    type="email"
                    placeholder="Your Email"
                    className={`w-full p-3 rounded-lg border ${darkMode
                        ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-300'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } focus:ring-2 focus:ring-blue-500 focus:border-transparent`}
                  />
                </div>
                <div>
                  <textarea
                    placeholder="Your Message"
                    rows="4"
                    className={`w-full p-3 rounded-lg border ${darkMode
                        ? 'bg-gray-600 border-gray-500 text-white placeholder-gray-300'
                        : 'bg-white border-gray-300 text-gray-900 placeholder-gray-500'
                      } focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none`}
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 ${darkMode ? 'bg-gray-900' : 'bg-gray-100'} border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-600 dark:text-gray-400">
                © 2024 {personalInfo.name}. All rights reserved.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">
                Built with React & TailwindCSS
              </p>
            </div>

            <div className="flex space-x-6">
              {socialLinks.map((social, index) => {
                const Icon = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-2 rounded-full ${darkMode
                        ? 'bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white'
                        : 'bg-white hover:bg-gray-50 text-gray-600 hover:text-gray-900'
                      } shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-1`}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;