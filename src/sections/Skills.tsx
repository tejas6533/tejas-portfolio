
const Skills = () => {
  const skillGroups = [
    {
      number: "01",
      icon: "⚡",
      title: "Salesforce Development",
      description: "Building custom Salesforce solutions",
      skills: ["Apex", "Apex Triggers", "SOQL", "DML"],
    },
    
{
  number: "02",
  icon: "🐍",
  title: "Django",
  description: "Backend development and REST API integration",
  skills: [
    "Django",
    "Python",
    "MySQL",
  ],
},

    {
      number: "03",
      icon: "💻",
      title: "Programming",
      description: "Programming and web technologies",
      skills: ["Python", "HTML", "CSS"],
    },
    {
      number: "04",
      icon: "🛠️",
      title: "Tools & Database",
      description: "Development tools and databases",
      skills: ["VS Code", "Salesforce CLI" , "MySQL", "Git & GitHub"],
    },
  ];

  return (
    <section
      id="skills"
      className="skills-section relative w-full overflow-hidden"
    >
      <div className="absolute top-10 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-indigo-600/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="skills-container relative z-10">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-purple-400 tracking-[5px] uppercase text-sm mb-3">
            My Expertise
          </p>

          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold">
            Technical <span className="text-purple-400">Skills.</span>
          </h2>

          <div className="w-20 h-1 bg-purple-500 rounded-full mt-5" />

          <p className="text-gray-400 text-base md:text-lg mt-5 max-w-2xl leading-7">
            Technologies and tools I use to develop
            applications and practical software solutions.
          </p>
        </div>

        {/* Skill cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.number}
              className="skill-card group relative rounded-2xl p-[1px] overflow-hidden"
            >
              {/* Gradient border */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/50 via-indigo-500/20 to-fuchsia-500/40 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Card content */}
              <div className="relative h-full rounded-2xl bg-[#171124] p-7 overflow-hidden">

                {/* Glow */}
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-purple-500/10 blur-3xl group-hover:bg-purple-500/20 transition-all duration-500" />

                <div className="relative z-10">

                  {/* Card header */}
                  <div className="flex items-start justify-between mb-7">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br from-purple-500/20 to-indigo-500/20 border border-purple-400/20 text-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      {group.icon}
                    </div>

                    <span className="text-4xl font-bold text-white/[0.07] group-hover:text-purple-400/30 transition-colors">
                      {group.number}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl md:text-2xl font-bold text-white mb-2 group-hover:text-purple-300 transition-colors">
                    {group.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-6">
                    {group.description}
                  </p>

                  {/* Divider */}
                  <div className="w-full h-px bg-white/10 mb-6" />

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-2 rounded-lg border border-white/10 bg-white/[0.04] text-sm text-gray-300 group-hover:border-purple-400/20 hover:!border-purple-400 hover:!bg-purple-500/20 hover:!text-white transition-all duration-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Skills;
