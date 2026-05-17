const About = () => {
  return (
    <section id="about" className="section-padding bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative animate-slide-right">
            <div className="relative w-80 h-80 mx-auto">
              <div className="absolute inset-0 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl transform rotate-6"></div>
              <img
                src="/images/profile.jpg"
                alt="Issack Ali"
                className="relative w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute -top-4 -right-4 bg-yellow-400 rounded-full p-3 shadow-lg">
                <svg className="w-8 h-8 text-gray-900" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>
            </div>
          </div>

          <div className="animate-slide-left">
            <h2 className="section-heading text-left mb-6">About Me</h2>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p className="text-lg leading-relaxed">
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">👋 Hi, I'm Issack Ali</span>
                <br />
                A passionate <span className="font-semibold text-gray-900 dark:text-white">Full Stack Developer</span> combining technical expertise with business acumen. Currently driving sales and account development at <span className="font-semibold text-gray-900 dark:text-white">Coca-Cola Beverages Africa</span> while building innovative web solutions.
              </p>

              <p className="leading-relaxed">
                💻 I'm a <span className="font-semibold">self-taught software developer</span> with a strong foundation in IT from JKUAT (Degree in progress, Diploma 2023). I specialize in building modern web applications using <span className="font-semibold text-gray-900 dark:text-white">React, JavaScript, TypeScript, and Tailwind CSS</span>.
              </p>

              <p className="leading-relaxed">
                🎯 My coding journey started in <span className="font-semibold text-gray-900 dark:text-white">2021</span>, and I've been fascinated by the endless possibilities of web development ever since. I love turning ideas into clean, efficient code that solves real-world problems.
              </p>

              <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md mt-6">
                <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center">
                  <span className="text-2xl mr-2">🚀</span>
                  What I Bring to the Table
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Full Stack Development (React, Node.js)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Data Analysis & Advanced Excel</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Linux & Networking Skills</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Cybersecurity Fundamentals</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Mobile Development (Kotlin/Android)</span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-primary-600 mr-2">✓</span>
                    <span className="text-sm">Database Management (MySQL, MongoDB)</span>
                  </div>
                </div>
              </div>

              <p className="leading-relaxed mt-6">
                🌱 When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, networking with entrepreneurs, or sharing knowledge with the developer community. I believe in continuous learning and staying updated with industry trends.
              </p>

              <p className="leading-relaxed">
                📍 Based in <span className="font-semibold">Nairobi, Kenya</span> • Fluent in English, Kiswahili, and Somali
              </p>
            </div>

            <div className="mt-8">
              <a href="#contact" className="btn-primary">
                Let's Work Together
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
