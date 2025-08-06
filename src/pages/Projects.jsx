import { Chrono } from "react-chrono";
import CTA from "../components/CTA";
import { projects } from "../constants";

const Projects = () => {
  const items = projects.map((project, index) => ({
    title: `Project ${index + 1}`,
    cardTitle: project.name,
    cardSubtitle: project.link,
    cardDetailedText: project.description,
    media: {
      type: "IMAGE",
      source: { url: project.iconUrl },
    },
  }));

  return (
    <section className="pt-30 ">
      <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-wide text-center">
        My{" "}
        <span
          className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-3xl
"
        >
          Projects
        </span>
      </h3>
      <div className=" flex flex-col mt-5 text-slate-500 text-center ">
        <p className="text-slate-500 mt-2 p-2 leading-relaxed ">
          I've embarked on numerous projects throughout the years, but these are
          the ones I hold closest to my heart. Many of them are open-source, so
          if you come across something that piques your interest, feel free to
          explore the codebase and contribute your ideas for further
          enhancements. Your collaboration is highly valued!
        </p>
      </div>

      <div className="mt-12 px-2">
        <Chrono
          items={items}
          mode="VERTICAL_ALTERNATING"
          cardHeight={170}
          scrollable={{ scrollbar: true }}
          theme={{
            primary: "#6366f1",
            secondary: "#e0e7ff",
            cardBgColor: "#f9fafb",
            titleColor: "#111827",
            titleColorActive: "#1d4ed8",
          }}
          mediaSettings={{
            mediaQuery: "only screen and (max-width: 768px)",
          }}
        />
      </div>
      <hr className="border-slate-200" />
      <CTA />
    </section>
  );
};

export default Projects;
