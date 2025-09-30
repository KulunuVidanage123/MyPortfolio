// src/App.jsx
import React from 'react';
import bgimage1 from './assets/bgimage1.jpeg';
import bgimage2 from './assets/bgimage2.jpeg';
import bgimage3 from './assets/bgimage3.jpeg';
import bgimage4 from './assets/bgimage4.png';
import myself from './assets/myself.jpg';

export default function App() {
  return (
    <div className="min-h-screen bg-blue-100 flex flex-col items-center justify-start py-8 px-4 sm:px-6 lg:px-8">
      {/* Navbar */}

    <nav className="fixed top-0 left-0 right-0 z-50 bg-blue-600 shadow-md py-4 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        {/* Logo / Title */}
        <div className="text-xl md:text-2xl font-bold text-white">My Portfolio</div>

        {/* Nav Links */}
        <div className="hidden md:flex space-x-6 text-lg font-medium">
          <a href="#about" className="text-white hover:text-blue-100 transition">About Me</a>
          <a href="#education" className="text-white hover:text-blue-100 transition">Education</a>
          <a href="#projects" className="text-white hover:text-blue-100 transition">Projects</a>
          <a href="#experience" className="text-white hover:text-blue-100 transition">Work Experience</a>
          <a href="#technical-skills" className="text-white hover:text-blue-100 transition">Technical Skills</a>
          <a href="#non-technical-skills" className="text-white hover:text-blue-100 transition">Non-Technical Skills</a>
        </div>
        {/* Optional: mobile menu button can be added later */}
      </div>
    </nav>

      {/* Offset for fixed navbar */}
      <div className="pt-20 w-full"> {/* pt-20 gives space for navbar (approx 5rem = 80px) */}
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Profile Picture Section */}
          <header className="text-center">
            <div className="mx-auto mb-4 w-32 h-32 rounded-full overflow-hidden border-2 border-white shadow-md">
              <img
                src={myself}
                alt="Kulunu Vidanage"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Kulunu Vidanage</h1>
            <p className="text-lg text-gray-600">Intern AI Solutions Architect | BotCalm (Private) Limited</p>
          </header>

          {/* About Me */}

          <section id="about" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-6">About Me</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bio Text */}
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  As an ambitious and detail-oriented undergraduate university student with a strong academic foundation in software engineering principles and database management, I am determined to make a positive impact in the world of technology. In addition to core back-end expertise, I have gained a basic understanding of fundamental artificial intelligence concepts, positioning me to explore and apply AI-driven solutions in future projects.
                </p>

                {/* Download CV Button */}
                <div className="pt-2">
                  <a
                    href="/cv/K.A.Vidanage - Updated CV.pdf"
                    download
                    className="inline-flex items-center px-5 py-2.5 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition shadow hover:shadow-md"
                  >
                    📄 Download CV
                  </a>
                </div>
              </div>

              {/* Contact & Personal Info */}
              <div className="space-y-4">
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <h3 className="font-bold text-gray-800 mb-3 flex items-center">
                    <span className="mr-2">📍</span> Contact & Details
                  </h3>
                  <div className="space-y-2.5 text-sm text-gray-700">
                    <p><span className="font-medium">Address:</span><br /> 71/ Golden Court, Thalpavila, Kekanadura, Matara</p>
                    <p><span className="font-medium">Phone:</span> <a href="tel:0771399114" className="text-blue-600 hover:underline">0771399114</a></p>
                    <p><span className="font-medium">Email:</span> <a href="mailto:kulunuvidanage@gmail.com" className="text-blue-600 hover:underline">kulunuvidanage@gmail.com</a></p>
                    <p>
                      <span className="font-medium">LinkedIn:</span>{' '}
                      <a
                        href="https://www.linkedin.com/in/kulunu-vidanage-b21a52200"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-words"
                      >
                        linkedin.com/in/kulunu-vidanage-b21a52200
                      </a>
                    </p>
                    <p>
                      <span className="font-medium">GitHub:</span>{' '}
                      <a
                        href="https://github.com/KulunuVidanage123"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline break-words"
                      >
                        github.com/KulunuVidanage123
                      </a>
                    </p>
                    <p><span className="font-medium">NIC:</span> 992210680V</p>
                    <p><span className="font-medium">Date of Birth:</span> August 8, 1999</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-4">Education</h2>
            <div className="space-y-4">
              <div>
                <h3 className="text-xl font-medium text-gray-900">Bachelor of Information and Communication Technology (Hons) – 4 years</h3>
                <p className="text-gray-600">Department of Information and Communication Technology, University of Ruhuna</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-gray-900">G.C.E. Advanced Level Examination (2018)</h3>
                <p className="text-gray-600">Mahinda Rajapaksha College, Matara (Technology Stream | 1 A Pass and 2 C passes)</p>
              </div>
            </div>
          </section>

          {/* Projects as Cards */}
          <section id="projects" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-6">Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Project 1 */}
              <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div
                  className="h-32 bg-cover bg-center w-full"
                  style={{ backgroundImage: `url(${bgimage1})` }}
                ></div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">RMI Chat Application</h3>
                  <p className="text-gray-700 text-sm mb-3">
                    An application that allows groups to chat through Java RMI technology.
                  </p>
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Technologies:</span> Java RMI, Hibernate, MySQL
                  </p>
                </div>
              </div>

              {/* Project 2 */}
              <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div
                  className="h-32 bg-cover bg-center w-full"
                  style={{ backgroundImage: `url(${bgimage2})` }}
                ></div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Hotel Management System</h3>
                  <p className="text-gray-700 text-sm mb-3">
                    A web-based hotel management system for Nilwala Breeze Resort, Matara. This project consists of hotel room booking, food ordering, travel management, and kitchen inventory management.
                  </p>
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Technologies:</span> React, Node.js, Java, JavaScript, HTML, MySQL
                  </p>
                </div>
              </div>

              {/* Project 3 */}
              <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div
                  className="h-32 bg-cover bg-center w-full"
                  style={{ backgroundImage: `url(${bgimage3})` }}
                ></div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Hostel Management System</h3>
                  <p className="text-gray-700 text-sm mb-3">
                    A web and mobile-based hostel management system for the University of Ruhuna, Faculty of Technology.
                  </p>
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Technologies:</span> Java, HTML, JavaScript, CSS
                  </p>
                </div>
              </div>

              {/* Project 4 */}
              <div className="border rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                <div
                  className="h-32 bg-cover bg-center w-full"
                  style={{ backgroundImage: `url(${bgimage4})` }}
                ></div>
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">React Web Page</h3>
                  <p className="text-gray-700 text-sm mb-3">
                    A web page developed using React.js and Tailwind CSS.
                  </p>
                  <p className="text-xs text-gray-600">
                    <span className="font-medium">Technologies:</span> React, TailwindCSS
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Work Experience */}
          <section id="experience" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-4">Work Experience</h2>
            <h3 className="text-xl font-medium text-gray-900">Intern IT Software Developer</h3>
            <p className="text-gray-600 italic">Department of Fisheries and Aquatic Resources, New Secretariat, Maligawatta, Colombo 10</p>
            <p className="text-gray-600 mb-3">(08/2024 – 02/2025)</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-700">
              <li>Assisted in developing web-based applications for internal operations.</li>
              <li>Worked with PHP, MySQL, CSS, HTML, JavaScript, and Laravel to implement backend solutions.</li>
              <li>Collaborated with senior developers to troubleshoot, test, and deploy the systems.</li>
              <li>Gained hands-on experience with software deployment and version control (GitHub).</li>
            </ul>
          </section>

          {/* Technical Skills */}

         
          <section id="technical-skills" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-6">Technical Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Programming */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-blue-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">💻</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Programming</h3>
                    <p className="text-gray-700 mt-1">Java, C, PHP, JavaScript, Python</p>
                  </div>
                </div>
              </div>

              {/* Frameworks */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-indigo-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🧱</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Frameworks</h3>
                    <p className="text-gray-700 mt-1">Spring Boot, CodeIgniter, Laravel</p>
                  </div>
                </div>
              </div>

              {/* Tools & IDE */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-purple-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🛠️</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Tools & IDE</h3>
                    <p className="text-gray-700 mt-1">IntelliJ, NetBeans, VS Code, GitHub, Android Studio</p>
                  </div>
                </div>
              </div>

              {/* Database */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-emerald-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🗃️</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Database</h3>
                    <p className="text-gray-700 mt-1">MySQL</p>
                  </div>
                </div>
              </div>

              {/* Others */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-amber-50 md:col-span-2">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">✨</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Others</h3>
                    <p className="text-gray-700 mt-1">CSS, HTML, Linux, React</p>
                  </div>
                </div>
              </div>
            </div>
          </section>


          {/* Non-Technical Skills */}
          
          <section id="non-technical-skills" className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-semibold text-gray-800 border-b pb-2 mb-6">Non-Technical Skills</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Problem-Solving */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-rose-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🧠</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Problem-Solving & Analytical Thinking</h3>
                  </div>
                </div>
              </div>

              {/* Team Collaboration */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-cyan-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">👥</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Team Collaboration</h3>
                  </div>
                </div>
              </div>

              {/* Communication */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-green-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🗣️</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Effective Communication</h3>
                    <p className="text-gray-700 mt-1 text-sm">Fluent in English & Sinhala</p>
                  </div>
                </div>
              </div>

              {/* Adaptability */}
              <div className="group p-4 rounded-lg border border-gray-200 hover:shadow-md hover:-translate-y-1 transition-all duration-300 bg-orange-50">
                <div className="flex items-start">
                  <span className="text-xl mr-3 mt-0.5">🔄</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Adaptability & Continuous Learning</h3>
                  </div>
                </div>
              </div>
            </div>
          </section>


        </div>
      </div>
    </div>
  );
}