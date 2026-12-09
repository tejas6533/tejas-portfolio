
const Experience = () => {
  const responsibilities = [
    "Developed Salesforce CRM features using Apex, SOQL and Lightning Web Components (LWC).",
    "Worked with Apex Triggers and Salesforce automation to manage business processes.",
    "Built reusable Lightning Web Components for user interface functionality.",
  ];

  const technologies = ["Apex", "Triggers", "SOQL", "LWC", "Salesforce"];

  return (
    <section
      id="experience"
      className="w-full py-20 px-6 md:px-8"
    >
      {/* Equal spacing container */}
      <div className="w-full max-w-[1200px] mx-auto">

        {/* Heading */}
        <div className="mb-10">
          <p className="text-purple-400 text-sm font-semibold tracking-[3px] uppercase mb-3">
            My Journey
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Work <span className="text-purple-400">Experience</span>
          </h2>

          <p className="text-gray-400 mt-3">
            My professional training and hands-on development experience.
          </p>
        </div>

        {/* Experience Card */}
        <div className="w-full rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/50 via-indigo-500/20 to-fuchsia-500/40">
          <div className="w-full rounded-2xl bg-[#171124] p-6 sm:p-8">

            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-5">
              <div>
                <p className="text-purple-300 text-xs uppercase tracking-widest mb-3">
                  Professional Experience
                </p>

                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  Salesforce Developer Intern
                </h3>

                <p className="text-purple-300 mt-2">
                  Cloud Intellect
                </p>
              </div>

              <span className="w-fit px-4 py-2 rounded-full text-sm text-purple-200 bg-purple-500/10 border border-purple-400/20">
                Jan 2026 – May 2026
              </span>
            </div>

            <div className="w-full h-px bg-white/10 my-7" />

            <h4 className="text-white font-semibold mb-4">
              Responsibilities
            </h4>

            <ul className="space-y-3">
              {responsibilities.map((item, index) => (
                <li
                  key={index}
                  className="flex gap-3 text-gray-400 leading-7"
                >
                  <span className="text-purple-400">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <h4 className="text-white font-semibold mb-4">
                Technologies Used
              </h4>

              <div className="flex flex-wrap gap-2.5">
                {technologies.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 rounded-lg text-sm text-purple-200 border border-purple-400/20 bg-purple-500/[0.07] hover:bg-purple-500/15 transition duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
