
import { FaGithub } from "react-icons/fa";

type Project = {
  number: string;
  name: string;
  category: string;
  description: string;
  technologies: string[];
  image: string;
  github?: string;
  demo?: string;
};

const projects: Project[] = [
  {
    number: "01",
    name: "NoiseGuard AI",
    category: "AI / DEEPFAKE DETECTION",
    description:
      "An AI-powered platform designed to detect manipulated images and AI-generated audio. It combines machine learning with a simple interface for analyzing suspicious media.",
    technologies: ["DJANGO", "REACT", "TYPESCRIPT", "MACHINE LEARNING"],
    image: "/projects/noiseguard.png",
    github: "https://github.com/tejas6533/NoiseGuard-AI.git",
  },
  {
    number: "02",
    name: "SupplyChainIQ",
    category: "SMART SUPPLY CHAIN",
    description:
      "An intelligent supply chain management platform with shipment tracking, inventory management, analytics, and machine-learning-based delivery delay predictions.",
    technologies: ["PYTHON", "DJANGO", "REACT", "MYSQL", "SCIKIT-LEARN"],
    image: "/projects/supplychain.png",
    github: "https://github.com/tejas6533/SupplyChainIQ.git",
  },
  {
    number: "03",
    name: "Deepfake Detection",
    category: "COMPUTER VISION",
    description:
      "A deepfake image detection application using an EfficientNet-B0 model and Grad-CAM visualization to help users understand image classification results.",
    technologies: ["PYTHON", "DJANGO", "PYTORCH", "EFFICIENTNET", "GRAD-CAM"],
    image: "/projects/deepfake.png",
    github: "https://github.com/tejas6533/DeepfakeDection",
  },
  {
    number: "04",
    name: "CargoConnect",
    category: "LOGISTICS MANAGEMENT",
    description:
      "A cargo booking and shipment tracking application with user authentication, shipment management, cargo categories, and delivery status updates.",
    technologies: ["DJANGO", "TYPESCRIPT", "HTML", "CSS"],
    image: "/projects/cargoconnect.png",
    github: "https://github.com/tejas6533/CargoConnect",
  },
];

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 px-6 md:px-8"
    >
      <div className="w-full max-w-[1200px] mx-auto">

        {/* Projects Heading */}
        <div className="mb-10">
          <p className="text-purple-400 text-sm font-semibold tracking-[3px] uppercase mb-3">
            What I've Built
          </p>

          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="text-purple-400">Projects</span>
          </h2>

          <p className="text-gray-400 mt-3">
            A collection of projects I've developed using modern technologies.
          </p>
        </div>

        {/* Project Cards */}
        <div className="flex flex-col gap-10 md:gap-14">

          {projects.map((project) => (
            <article
              key={project.number}
              className="w-full rounded-2xl p-[1px] bg-gradient-to-br from-purple-500/50 via-indigo-500/20 to-fuchsia-500/40 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="w-full rounded-2xl bg-[#171124] p-6 sm:p-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">

                  {/* Project Image */}
                  <div className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-[#10091f]">
                    <img
                      src={project.image}
                      alt={`${project.name} project screenshot`}
                      loading="lazy"
                      className="w-full h-[260px] sm:h-[300px] md:h-[330px] object-cover object-top transition-transform duration-700 hover:scale-105"
                    />
                  </div>

                  {/* Project Information */}
                  <div className="min-w-0 flex flex-col justify-center">

                    <div className="flex items-center justify-between gap-4">
                      <p className="text-purple-300 text-xs uppercase tracking-widest">
                        {project.category}
                      </p>

                      <span className="text-gray-500 text-sm shrink-0">
                        {project.number} / 04
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-4 mt-4">
                      <h3 className="text-2xl sm:text-3xl font-bold text-white">
                        {project.name}
                      </h3>

                      <div className="flex gap-3">

                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.name} live demo`}
                            title="Live Demo"
                            className="w-11 h-11 rounded-full bg-white/10 hover:bg-purple-500 flex items-center justify-center text-2xl transition-all duration-300"
                          >
                            ↗
                          </a>
                        )}

                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${project.name} GitHub repository`}
                            title="GitHub"
                            className="w-11 h-11 rounded-full bg-white/10 hover:bg-purple-500 flex items-center justify-center text-xl transition-all duration-300"
                          >
                            <FaGithub />
                          </a>
                        )}

                      </div>
                    </div>

                    <p className="text-gray-400 leading-7 mt-5">
                      {project.description}
                    </p>

                    {/* Technologies Used */}
                    <div className="mt-6">
                      <h4 className="text-white font-semibold mb-4">
                        Technologies Used
                      </h4>

                      <div className="flex flex-wrap gap-2.5">
                        {project.technologies.map((technology) => (
                          <span
                            key={technology}
                            className="px-4 py-2 rounded-lg text-sm text-purple-200 border border-purple-400/20 bg-purple-500/[0.07] hover:bg-purple-500/15 transition duration-300"
                          >
                            {technology}
                          </span>
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              </div>
            </article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Projects;
