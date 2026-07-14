import bilal from "./assets/imeges/bilal.png";
import bilal2 from "./assets/imeges/bilal2.jpeg";
import { motion } from "framer-motion";
import {
  FaCheckCircle,
  FaBug,
  FaRobot,
  FaDatabase,
} from "react-icons/fa";

const About = () => {
  return (
    <section
      id="about"
      className="py-24 bg-[#111111] text-white"
    >
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 mb-3">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold">
            About Me
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* Left Side */}

          <motion.div
            initial={{ opacity: 0, x: -80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <img
              src={bilal}
              alt="Bilal Aziz"
              className="rounded-3xl shadow-2xl"
            />

          </motion.div>

          {/* Right Side */}

          <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >

            <h3 className="text-4xl font-bold mb-8">
              Software QA Engineer
            </h3>

            <p className="text-gray-400 leading-8 text-lg mb-8">
              I'm Bilal Aziz, a passionate Software QA Engineer with
              experience in Manual Testing, Automation Testing,
              API Testing, Playwright, Python, SQL, and Bug Reporting.

              I enjoy improving software quality by creating structured
              test cases, automating repetitive tasks, and ensuring
              every release is reliable and user-friendly.
            </p>

            {/* Skills */}

            <div className="grid md:grid-cols-2 gap-5">

              <div className="flex items-center gap-3">
                <FaBug className="text-cyan-400" />
                <span>Manual Testing</span>
              </div>

              <div className="flex items-center gap-3">
                <FaRobot className="text-cyan-400" />
                <span>Automation Testing</span>
              </div>

              <div className="flex items-center gap-3">
                <FaDatabase className="text-cyan-400" />
                <span>SQL & Databases</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>API Testing</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Playwright</span>
              </div>

              <div className="flex items-center gap-3">
                <FaCheckCircle className="text-cyan-400" />
                <span>Python</span>
              </div>

            </div>

            {/* Cards */}

            <div className="grid grid-cols-3 gap-5 mt-12">

              <div className="bg-[#1B1B1B] rounded-2xl p-6 text-center">
                <h3 className="text-3xl font-bold text-cyan-400">
                  2+
                </h3>

                <p className="text-gray-400 mt-2">
                  Years Learning
                </p>
              </div>

              <div className="bg-[#1B1B1B] rounded-2xl p-6 text-center">
                <h3 className="text-3xl font-bold text-cyan-400">
                  10+
                </h3>

                <p className="text-gray-400 mt-2">
                  Projects
                </p>
              </div>

              <div className="bg-[#1B1B1B] rounded-2xl p-6 text-center">
                <h3 className="text-3xl font-bold text-cyan-400">
                  1000+
                </h3>

                <p className="text-gray-400 mt-2">
                  Test Cases
                </p>
              </div>

            </div>

          </motion.div>

        </div>

      </div>
    </section>
  );
};

export default About;