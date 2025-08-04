import { Link } from "react-router-dom";

import { arrow } from "../assets/icons";

const HomeInfo = ({ currentStage }) => {
  if (currentStage === 1)
    return (
      <div className="relative inset-0 z-25">
        <h1 className="relative text-black text-center font-semibold py-6 px-8 mx-5 rounded-xl backdrop-blur-xl border bg-white/50 border-blue-200 shadow-2xl glossy-shine overflow-hidden ">
          Hi, I'm
          <span className="font-bold mx-2 text-black">Anuj Kushwaha</span>
          👋
          <br />A MERN Stack Developer
        </h1>
      </div>
    );

  if (currentStage === 2) {
    return (

      <div className="relative text-black text-center font-semibold py-6 px-8 mx-5 rounded-xl backdrop-blur-xl border bg-white/50 border-blue-200 shadow-2xl glossy-shine overflow-hidden flex flex-col justify-center items-center">

        <p className="font-medium sm:text-xl text-center z-10">
          Worked in many projects <br /> and picked up many skills along the way
        </p>

        <Link
          to="/about"
          className="neo-brutalism-white neo-btn mt-4 flex items-center justify-center gap-2 p-2 rounded-xl"
        >
          Learn more
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  if (currentStage === 3) {
    return (
      <div className="relative text-black text-center font-semibold py-6 px-8 mx-5 rounded-xl backdrop-blur-xl border bg-white/50 border-blue-200 shadow-2xl glossy-shine overflow-hidden flex flex-col justify-center items-center">
        <p className="font-medium text-center sm:text-xl">
          Build multiple projects to success over the years. <br /> Curious
          about the impact?
        </p>

        <div className="">
            <Link
          to="/projects"
          className="neo-brutalism-white neo-btn mt-4 flex items-center justify-center gap-2 p-2 rounded-xl "
        >
          Visit my portfolio
          <img
            src={arrow}
            alt="arrow"
            className="w-4 h-4 object-contain ml-2"
          />
        </Link>
        </div>
      </div>
    );
  }

  if (currentStage === 4) {
    return (
      <div className="relative text-black text-center font-semibold py-6 px-8 mx-5 rounded-xl backdrop-blur-xl border bg-white/50 border-blue-200 shadow-2xl glossy-shine overflow-hidden flex flex-col justify-center items-center">
        <p className="font-medium sm:text-xl text-center">
          Need a project done or looking for a dev? <br /> I'm just a few
          keystrokes away
        </p>

        <Link to="/contact" className="neo-brutalism-white neo-btn mt-4 flex items-center justify-center gap-2 p-2 rounded-xl">
          Let's talk
          <img src={arrow} alt="arrow" className="w-4 h-4 object-contain" />
        </Link>
      </div>
    );
  }

  return null;
};

export default HomeInfo;
