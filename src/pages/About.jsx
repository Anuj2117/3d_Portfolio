import { Chrono } from "react-chrono";
import CTA from "../components/CTA";
import { skills, socialLinks, education } from "../constants";
import {useNavigate} from "react-router-dom";

const About = () => {

  const navigate = useNavigate();

  const items = education.map((edu) => ({
    title: edu.year,
    cardTitle: edu.title,
    cardSubtitle: edu.institution,
    cardDetailedText: [`${edu.cgpa}`],
    url: edu.link,
  }));

  return (
    <section className="pt-30">
      <h1 className="head-text text-center p-2 font-bold ">
        Hello, I'm{"  "}
        <span
          className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-3xl
"
        >
          Anuj Kushwaha
        </span>{" "}
        👋
      </h1>

      <div className="mt-5 flex flex-col gap-3 text-slate-500 text-center ">
        <p className="text-slate-500 mt-2 p-2 leading-relaxed">
          Hi, I'm Anuj Kushwaha, a passionate and performance-driven Full Stack
          Developer with strong expertise in MERN Stack (MongoDB, Express,
          React, Node.js). I specialize in building scalable, user-centric web
          applications with clean UI and efficient backend logic. With hands-on
          experience in real-time chat apps, ride-booking systems, e-commerce
          clones, healthcare portals, and AI-based utilities, I bring a solid
          blend of front-end aesthetics and back-end functionality.
        </p>
      </div>

      {/* Skills Section */}
      <div className="py-10 flex flex-col">
        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-wide text-center">
          My{" "}
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-3xl">
            Skills
          </span>
        </h3>

        <div className="mt-16 flex flex-wrap gap-12 justify-center">
          {skills.map((skill) => (
            <div className="block-container w-20 h-20" key={skill.name}>
              <div className="btn-back rounded-xl" />
              <div className="btn-front rounded-xl flex justify-center items-center">
                <img
                  src={skill.imageUrl}
                  alt={skill.name}
                  className="w-1/2 h-1/2 object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="py-16">
        <h3 className="text-2xl sm:text-3xl font-semibold text-gray-800 tracking-wide text-center">
          My{" "}
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent font-bold text-3xl">
            Education
          </span>
        </h3>
        <div className="mt-5 text-slate-500 text-center">
          <p>My academic journey and qualifications over the years.</p>
        </div>

        <div className="mt-12 px-2">
          <Chrono
            items={items}
            mode="VERTICAL"
            cardHeight={150}
            scrollable={{ scrollbar: true }}
            theme={{
              primary: "#3b82f6", // blue-500
              secondary: "#dbeafe", // blue-100
              cardBgColor: "#f9fafb", // gray-50
              titleColor: "#111827", // gray-900
              titleColorActive: "#1d4ed8", // blue-700
            }}
            mediaSettings={{
              mediaQuery: "only screen and (max-width: 768px)",
            }}
          />
        </div>
      </section>

      {/* Social Links Section */}
      <div className="flex flex-wrap gap-6 justify-center items-center m-5">
        {socialLinks.map(({ name, iconUrl, link, isInternal }) => (
        <div key={name} className="flex flex-col items-center gap-2">
          <button
            onClick={() =>
              isInternal
                ? navigate(link)
                : window.open(link, "_blank", "noopener,noreferrer")
            }
            className="flex items-center gap-2 px-4 py-2 rounded hover:bg-gradient-to-r hover:from-blue-300 hover:to-indigo-400 transition-all duration-300 text-black"
          >
            <img src={iconUrl} alt={name} className="w-5 h-5" />
            {name}
          </button>
        </div>
      ))}
      </div>

      <hr className="border-slate-200" />
      <CTA />
    </section>
  );
};

export default About;
