const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "Tayseer Financial Hub",
      description: "A professional financial services platform offering budgeting, investment planning, tax services, and debt management solutions for clients in Kenya. Features modern UI with booking system and WhatsApp integration.",
      technologies: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
      gradient: "from-yellow-500 to-yellow-600",
      demoUrl: "https://tayseer-financial-hub.vercel.app/",
      githubUrl: "https://github.com/IssackAliKune/tayseer-financial-hub"
    },
    {
      id: 2,
      title: "Weather Android App",
      description: "A mobile weather application built with Kotlin that provides real-time weather information, forecasts, and location-based updates. Features clean UI and responsive design for Android devices.",
      technologies: ["Kotlin", "Android", "Weather API", "XML"],
      gradient: "from-blue-500 to-cyan-500",
      demoUrl: "https://github.com/IssackAliKune/weather-Android-App",
      githubUrl: "https://github.com/IssackAliKune/weather-Android-App"
    },
    {
      id: 3,
      title: "My First Website",
      description: "A dynamic web application built with PHP and JavaScript showcasing fundamental web development skills. Features interactive elements and database integration for a complete full-stack experience.",
      technologies: ["PHP", "JavaScript", "HTML", "CSS", "MySQL"],
      gradient: "from-green-500 to-emerald-500",
      demoUrl: "https://github.com/IssackAliKune/My-First-Website-On-Php",
      githubUrl: "https://github.com/IssackAliKune/My-First-Website-On-Php"
    },
    {
      id: 4,
      title: "Personal Portfolio Website",
      description: "A modern, responsive portfolio website built with React and Tailwind CSS. Features dark mode toggle, smooth animations, and sections showcasing projects, skills, and professional experience.",
      technologies: ["React", "Tailwind CSS", "Vite", "JavaScript"],
      gradient: "from-purple-500 to-pink-500",
      demoUrl: "#",
      githubUrl: "https://github.com/IssackAliKune/portfolio"
    }
  ];

  return (
    <section id="projects" className="section-padding bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">Featured Projects</h2>
          <p className="section-subtitle">Some of my recent work</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <div key={project.id} className="card overflow-hidden animate-slide-up" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center`}>
                <svg className="w-20 h-20 text-white opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{project.title}</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIdx) => (
                    <span key={techIdx} className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-sm rounded-full font-medium">{tech}</span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <a href={project.demoUrl} className="flex-1 btn-primary text-center text-sm py-2" target="_blank" rel="noopener noreferrer">View Project</a>
                  <a href={project.githubUrl} className="flex-1 btn-secondary text-center text-sm py-2" target="_blank" rel="noopener noreferrer">Code</a>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <a href="https://github.com/IssackAliKune" target="_blank" rel="noopener noreferrer" className="btn-secondary inline-flex items-center">
            View All Projects on GitHub
            <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
