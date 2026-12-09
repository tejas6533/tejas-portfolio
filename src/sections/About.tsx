
const About = () => {
  const skills = [
    "Salesforce",
    "Apex",
    "Apex Triggers",
    "SOQL",
    "Lightning Web Components (LWC)",
    "Python",
    "Django",
    "MySQL",
    "HTML & CSS",
    "Git & GitHub",
  ];

  return (
    <section
      id="about"
      className="about-section relative w-full overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Centered container */}
      <div className="about-container relative z-10">

        {/* Heading */}
        <div className="mb-14">
          <p className="text-purple-400 tracking-[5px] uppercase text-sm mb-4">
            Get to know me
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight">
            About <span className="text-purple-400">Me.</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mt-6" />
        </div>

        {/* Main content */}
        <div className="about-grid grid grid-cols-1 lg:grid-cols-2 items-center">

          {/* Introduction */}
          <div className="w-full min-w-0">
            <h3 className="text-2xl md:text-3xl font-semibold leading-snug mb-6">
              Building solutions with
              <span className="text-purple-400"> Salesforce & Django.</span>
            </h3>

            <p className="text-gray-400 text-base md:text-lg leading-8 mb-5">
              I'm a developer interested in building practical software
              solutions using Salesforce and Django. I enjoy developing
              customized CRM applications, backend systems and database-driven
              applications that help solve real-world problems.
            </p>

            <p className="text-gray-400 text-base md:text-lg leading-8 mb-8">
              My Salesforce skills include Apex, Apex Triggers, SOQL
              and Lightning Web Components (LWC). I also work with
              Python, Django and MySQL for backend development
              and database management.
            </p>

            {/* Highlights */}
            <div className="grid grid-cols-2 gap-4">

              <div className="group p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-purple-500/[0.08] hover:border-purple-400/50 transition-all duration-300">
                <h4 className="text-3xl font-bold text-purple-400 group-hover:translate-x-1 transition-transform">
                  CRM
                </h4>

                <p className="text-gray-400 mt-2 text-sm sm:text-base">
                  Salesforce Development
                </p>
              </div>

              <div className="group p-5 sm:p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-purple-500/[0.08] hover:border-purple-400/50 transition-all duration-300">
                <h4 className="text-3xl font-bold text-purple-400 group-hover:translate-x-1 transition-transform">
                  API
                </h4>

                <p className="text-gray-400 mt-2 text-sm sm:text-base">
                  Django Backend Development
                </p>
              </div>

            </div>
          </div>

          {/* Technical skills */}
          <div className="about-skills w-full min-w-0 p-6 sm:p-8 md:p-10 rounded-3xl border border-white/10 bg-white/[0.035] backdrop-blur-xl shadow-xl shadow-purple-950/10">

            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-purple-400 text-xs tracking-[3px] uppercase mb-2">
                  What I work with
                </p>

                <h3 className="text-2xl font-semibold">
                  Technical Skills
                </h3>
              </div>

              <span className="text-purple-400 text-3xl">✦</span>
            </div>

            {/* Skills */}
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-3 rounded-xl border border-purple-400/20 bg-purple-500/[0.05] text-sm sm:text-base text-gray-300 hover:bg-purple-500/20 hover:text-white hover:border-purple-400 hover:-translate-y-1 transition-all duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Current focus */}
            <div className="mt-9 pt-7 border-t border-white/10">
              <p className="text-purple-400 text-xs tracking-[3px] mb-3">
                CURRENT FOCUS
              </p>

              <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                Strengthening my Salesforce development and Django
                backend skills while building practical applications
                using Apex, LWC, Python and MySQL.
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
