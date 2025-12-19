import { ArrowUpRight } from "lucide-react";

import project1 from "@/assets/project-1.jpeg";
import project2 from "@/assets/project-2.jpeg";
import project3 from "@/assets/project-3.jpeg";
import project4 from "@/assets/project-4.jpeg";
import project5 from "@/assets/project-5.jpeg";
import project6 from "@/assets/project-6.jpeg";
import project7 from "@/assets/project-7.jpeg";
import project8 from "@/assets/project-8.jpeg";
import project9 from "@/assets/project-9.jpeg";
import project10 from "@/assets/project-10.jpeg";

const projects = [
  {
    title: "E-commerce Homepage",
    category: "E-commerce",
    imgUrl: project4,
    size: "large",
    link: "https://e-commerce-template-omega.vercel.app/",
  },
  {
    title: "Interior Design",
    category: "Template",
    imgUrl: project5,
    size: "small",
    link: "https://interior-design-orcin-one.vercel.app/",
  },
  {
    title: "FitLife Gym",
    category: "Fitness Brand",
    imgUrl: project6,
    size: "small",
    link: "https://iron-core-eight.vercel.app/",
  },
  {
    title: "Fashion Forward",
    category: "E-commerce",
    imgUrl: project7,
    size: "medium",
    link: "https://my-kicks.vercel.app/",
  },
  {
    title: "Design Template",
    category: "Template",
    imgUrl: project8,
    size: "medium",
    link: "https://nova-ashen-nine.vercel.app/",
  },
  {
    title: "Splyt",
    category: "Beverage",
    imgUrl: project9,
    size: "large",
    link: "https://clone-spylt.vercel.app/",
  },
  {
    title: "Industrial Solutions",
    category: "Manufacturing",
    imgUrl: project10,
    size: "small",
    link: "https://precision-orpin-five.vercel.app/",
  },
  {
    title: "Industrial",
    category: "Manufacturing",
    imgUrl: project1,
    size: "small",
    link: "https://apex-six-rho.vercel.app/",
  },
  {
    title: "SkinCare",
    category: "E-commerce",
    imgUrl: project2,
    size: "medium",
    link: "https://anzana.vercel.app/",
  },
  {
    title: "Vintage Shop",
    category: "Shop",
    imgUrl: project3,
    size: "medium",
    link: "https://coffee-caafe.vercel.app/",
  },
];

const getGridClass = (size) => {
  switch (size) {
    case "large":
      return "col-span-2 row-span-2";
    case "medium":
      return "col-span-2 row-span-1";
    default:
      return "col-span-1 row-span-1";
  }
};

export const ProjectsSection = () => {
  return (
    <section id="work" className="relative overflow-hidden py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16">
          <div>
            <span className="text-sm font-semibold text-primary uppercase tracking-widest">
              Selected Work
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mt-4 leading-tight">
              Design <br />
              <span className="text-primary">Portfolio</span>
            </h2>
          </div>

          <p className="max-w-md text-muted-foreground lg:text-right">
            These designs represent around{" "}
            <span className="text-primary font-semibold">30%</span> of my
            capability. Every client project is custom-built from scratch.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[200px] md:auto-rows-[260px]">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative rounded-2xl overflow-hidden ${getGridClass(
                project.size
              )}`}
            >
              {/* Image */}
              <img
                src={project.imgUrl}
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              {/* Content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <span className="text-xs text-primary uppercase tracking-wider mb-2">
                  {project.category}
                </span>
                <h3 className="text-xl md:text-2xl font-bold text-white">
                  {project.title}
                </h3>
              </div>

              {/* Arrow */}
              <div className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/20 backdrop-blur flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </div>

              {/* Border */}
              <div className="absolute inset-0 rounded-2xl border border-white/0 group-hover:border-white/20 transition-colors pointer-events-none" />
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-20">
          <p className="text-lg text-muted-foreground mb-6">
            Want something similar for your business?
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
          >
            Start a conversation
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
};
