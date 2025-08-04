import { Link } from "react-router-dom";

const CTA = () => {
  return (
    <section className="bg-gray px-6 py-12 rounded-2xl shadow-md flex flex-col md:flex-row items-center justify-between gap-6 border border-gray-200">
      <p className="text-xl md:text-2xl font-semibold text-center md:text-left text-gray-800 leading-snug">
        Have a project in mind? <br className="sm:block hidden" />
        Let’s build something together!
      </p>

      <Link
        to="/contact"
        className="bg-gray-200 font-bold py-3 px-6 rounded-xl shadow-md hover:bg-gradient-to-r hover:from-blue-300 hover:to-indigo-400 transition-all duration-300 text-whitehover:shadow-lg"
      >
        Contact
      </Link>
    </section>
  );
};

export default CTA;
