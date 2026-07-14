import bilal2 from "./assets/imeges/bilal2.jpeg";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="min-h-screen bg-[#0B0B0F] text-white flex items-center relative overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-32 left-20 w-72 h-72 bg-cyan-500/20 rounded-full blur-[120px]" />

      <div className="max-w-7xl mx-auto px-8 w-full grid lg:grid-cols-2 gap-16 items-center">

        {/* Left Section */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="uppercase tracking-[8px] text-cyan-400 mb-5">
            Welcome to my portfolio
          </p>

          <h1 className="text-6xl lg:text-7xl font-black leading-tight">
            Hi,
            <br />
            I'm <span className="text-cyan-400">Bilal Aziz</span>
          </h1>

          <div className="mt-8 text-3xl font-semibold text-gray-300 h-10">
            <TypeAnimation
              sequence={[
                "Software QA Engineer",
                2000,
                "Manual Tester",
                2000,
                "Automation Tester",
                2000,
                "Playwright Engineer",
                2000,
                "API Tester",
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>

          <p className="text-gray-400 text-lg leading-8 mt-8 max-w-xl">
            I am a Software QA Engineer with hands-on experience in manual and
            automation testing. I specialize in Playwright, Python, API
            testing, SQL, and bug reporting. I enjoy building reliable
            automation frameworks and delivering high-quality software through
            effective testing practices.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-5 mt-10">

            <a
              href="#projects"
              className="bg-cyan-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="/resume.pdf"
              download="resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-gray-700 px-8 py-4 rounded-full flex items-center gap-3 hover:border-cyan-400 transition"
            >
              <FaDownload />
              Download CV
            </a>

          </div>

          {/* Social Icons */}
          <div className="flex gap-6 mt-10 text-2xl">

            <a
              href="https://github.com/bilalaziz244"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub className="hover:text-cyan-400 transition" />
            </a>

            <a
              href="https://www.linkedin.com/in/bilal-aziz-a10ba1249/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-cyan-400 transition" />
            </a>

          </div>
        </motion.div>

        {/* Right Section */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="flex justify-center"
        >
          <div className="relative">

            <div className="absolute inset-0 rounded-full bg-cyan-400 blur-3xl opacity-30"></div>

            <img
              src={bilal2}
              alt="Bilal Aziz"
              className="relative w-[420px] h-[420px] rounded-full object-cover border-4 border-cyan-400"
            />

          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;