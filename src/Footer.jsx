import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0B0B0F] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-8 py-16">

        {/* Name */}
        <h2 className="text-4xl font-bold text-center">
          <span className="text-cyan-400">Bilal</span>{" "}
          <span className="text-white">Aziz</span>
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-center mt-5 max-w-xl mx-auto leading-8">
          Building reliable software through manual testing,
          automation testing, API testing, and quality engineering.
        </p>

        {/* Social Links */}
        <div className="flex justify-center gap-8 mt-10">

          <a
            href="https://github.com/bilalaziz244"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/bilal-aziz-a10ba1249/"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            <FaLinkedin />
          </a>

          <a
            href="mailto:bilal.244aziz@gmail.com"
            className="w-12 h-12 rounded-full bg-[#16181D] flex items-center justify-center text-xl hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            <FaEnvelope />
          </a>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm gap-4">

          <p>
            © {year} Bilal Aziz. All Rights Reserved.
          </p>

          

        </div>

      </div>
    </footer>
  );
};

export default Footer;