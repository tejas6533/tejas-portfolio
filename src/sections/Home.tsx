
import ConstellationBackground from "../components/ConstellationBackground";

const Home = () => {
  const skills = [
    "Salesforce",
    "Apex",
    "Triggers",
    "SOQL",
    "Lightning Web Components (LWC)",
    "Salesforce Flows",
  ];

  return (
    <section
      id="home"
      className="home-section relative w-full min-h-screen overflow-hidden"
    >
      {/* Constellation Network Background */}
      <ConstellationBackground />

      {/* Background effects */}
      <div className="absolute top-32 left-[10%] w-72 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-[8%] w-72 h-72 bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="home-container relative z-10 max-w-[1200px] mx-auto min-h-screen px-6 md:px-8 flex items-center">
        <div className="home-grid grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full py-32">

          {/* LEFT: Introduction */}
          <div className="home-intro">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-400/20 bg-purple-500/[0.08] text-purple-300 text-sm mb-7">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Welcome to my portfolio
            </div>

            <p className="text-gray-400 text-lg mb-3">
              Hello, I'm
            </p>

            <h1 className="text-5xl sm:text-6xl xl:text-7xl font-bold leading-tight text-white whitespace-nowrap">
              Tejas{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-400 to-fuchsia-400">
                Tagde
              </span>
            </h1>

            <h2 className="text-2xl sm:text-3xl font-semibold text-gray-200 mt-6">
              Salesforce Developer
            </h2>

            <p className="text-gray-400 text-base sm:text-lg leading-8 mt-6 max-w-xl">
              I build customized Salesforce solutions using Apex, Triggers,
              SOQL and Lightning Web Components (LWC). Passionate about CRM
              development, automation and creating efficient solutions to
              real-world business problems.
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-3 mt-7 max-w-xl">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 rounded-lg text-sm text-purple-200 border border-purple-400/20 bg-purple-500/[0.07] hover:bg-purple-500/15 hover:border-purple-400/50 transition duration-300"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#projects"
                className="px-7 py-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-semibold shadow-lg shadow-purple-900/30 hover:scale-105 hover:shadow-purple-700/30 transition duration-300"
              >
                Explore My Work
              </a>

              <a
                href="#contact"
                className="px-7 py-3.5 rounded-xl border border-purple-400/30 text-purple-200 font-semibold hover:bg-purple-500/10 hover:border-purple-400/60 transition duration-300"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-5 mt-8">
              <a
                href="https://github.com/tejas6533"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-gray-400 hover:text-purple-300 transition duration-300"
              >
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.08-1.24-5.08-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.53.23 2.67.11 2.95.72.78 1.15 1.78 1.15 3 0 4.28-2.61 5.23-5.1 5.5.4.35.75 1.03.75 2.08v3.06c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/tejas-tagde-aa5818328?original_referer="
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-gray-400 hover:text-purple-300 transition duration-300"
              >
                <svg
                  width="25"
                  height="25"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM7.93 18.45H4.97V9h2.96v9.45ZM6.45 7.71a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12 10.74h-2.95v-4.6c0-1.1-.02-2.51-1.53-2.51-1.53 0-1.76 1.2-1.76 2.43v4.68H9.26V9h2.83v1.29h.04c.39-.74 1.36-1.52 2.8-1.52 3 0 3.56 1.97 3.56 4.53v5.15Z" />
                </svg>
              </a>
            </div>

            {/* Availability */}
            <div className="flex items-center gap-3 mt-8">
              <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
              <p className="text-gray-400 text-sm">
                Open to entry-level opportunities
              </p>
            </div>

            {/* Scroll link */}
            <a
              href="#about"
              className="inline-flex items-center gap-2 mt-10 text-sm text-gray-500 hover:text-purple-300 transition duration-300"
            >
              Scroll to explore
              <span className="animate-bounce">↓</span>
            </a>
          </div>

          {/* RIGHT: Profile card */}
          <div className="home-profile flex justify-center lg:justify-end mt-4 lg:mt-0">
            <div className="relative w-full max-w-[390px] group">

              {/* Outer glow */}
              <div className="absolute -inset-5 rounded-[35px] bg-gradient-to-br from-purple-500/30 to-indigo-500/20 blur-3xl opacity-60 group-hover:opacity-100 transition duration-700" />

              {/* Gradient border */}
              <div className="relative rounded-[28px] p-[1px] bg-gradient-to-br from-purple-400/70 via-indigo-500/30 to-fuchsia-500/50 shadow-2xl shadow-purple-950/50">
                <div className="rounded-[27px] bg-[#171124] overflow-hidden">

                  {/* Profile photo */}
                  <div className="relative h-[420px] sm:h-[460px] overflow-hidden">
                    <img
                      src="/profile.jpg"
                      alt="Tejas Tagde"
                      className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 to-transparent pointer-events-none" />
                  </div>

                  {/* Profile information */}
                  <div className="relative px-7 py-7 sm:px-9">

                    <div className="w-12 h-1 rounded-full bg-gradient-to-r from-purple-400 to-indigo-500 mb-5" />

                    <p className="text-purple-300 text-xs tracking-[4px] uppercase mb-3">
                      Hello, I'm
                    </p>

                    <h2 className="text-3xl sm:text-4xl font-bold text-white">
                      Tejas Tagde
                    </h2>

                    <p className="text-gray-400 mt-2 text-base">
                      Salesforce Developer
                    </p>

                    <div className="inline-flex items-center gap-3 mt-5 px-4 py-3 rounded-full border border-green-400/30 bg-green-400/[0.06] text-green-300 text-sm">
                      <span className="relative flex w-2.5 h-2.5">
                        <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-70 animate-ping" />
                        <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-green-400" />
                      </span>
                      Available for Opportunities
                    </div>

                  </div>
                </div>
              </div>

              {/* Floating tech badge */}
              <div className="absolute -right-4 top-16 hidden sm:flex items-center gap-2 px-4 py-3 rounded-xl border border-purple-400/20 bg-[#211633] shadow-xl animate-bounce">
                <span className="text-purple-300">{"</>"}</span>
                <span className="text-xs text-gray-300">
                  Apex & LWC
                </span>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
