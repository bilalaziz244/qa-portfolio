import { motion } from "framer-motion";
import {
  FaBriefcase,
  FaCalendarAlt,
  FaCheckCircle,
} from "react-icons/fa";

const experiences = [
  {
    title: "Software QA Engineer",
    company: "CADNZ (FinTech)",
    duration: "June 2025 - Present",
    responsibilities: [
      "Perform manual and automation testing for a fintech lending platform.",
      "Develop and maintain automation scripts using Playwright with Python.",
      "Execute API testing using Postman.",
      "Create and execute test cases for new features and regression testing.",
      "Report and track bugs using Jira.",
      "Validate business workflows and financial calculations.",
    ],
    technologies: [
      "Playwright",
      "Python",
      "Postman",
      "Jira",
      "SQL",
      "Git",
    ],
  },

  {
    title: "QA Intern",
    company: "Alzyatat Technologies",
    duration: "June 2024 - September 2024",
    responsibilities: [
      "Performed manual testing of web applications.",
      "Created and executed test cases.",
      "Performed functional, UI, and regression testing.",
      "Reported defects and verified bug fixes.",
      "Worked closely with developers during testing cycles.",
    ],
    technologies: [
      "Manual Testing",
      "Jira",
      "Regression Testing",
      "Functional Testing",
    ],
  },

  {
    title: "Freelance QA Tester",
    company: "Tester Work",
    duration: "Before June 2024",
    responsibilities: [
      "Tested web and mobile applications.",
      "Reported UI, usability, and functional bugs.",
      "Validated bug fixes.",
      "Worked on multiple crowd-testing projects.",
    ],
    technologies: [
      "Crowd Testing",
      "Bug Reporting",
      "UI Testing",
      "Functional Testing",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 bg-[#0B0B0F] text-white"
    >
      <div className="max-w-6xl mx-auto px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 mb-3">
            Career Journey
          </p>

          <h2 className="text-5xl font-bold">
            Experience
          </h2>

          <p className="text-gray-400 mt-5 max-w-3xl mx-auto">
            My journey as a Software Quality Assurance Engineer,
            specializing in manual testing, automation testing,
            and delivering high-quality software solutions.
          </p>
        </motion.div>

        <div className="relative border-l-2 border-cyan-400 ml-4">

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 80 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="mb-14 ml-10 relative"
            >

              {/* Timeline Dot */}

              <div className="absolute -left-[50px] top-2 w-6 h-6 rounded-full bg-cyan-400 border-4 border-[#0B0B0F]"></div>

              <div className="bg-[#16181D] rounded-3xl border border-gray-800 p-8 hover:border-cyan-400 transition duration-300">

                <div className="flex items-center gap-3 mb-2">
                  <FaBriefcase className="text-cyan-400" />
                  <h3 className="text-2xl font-bold">
                    {exp.title}
                  </h3>
                </div>

                <h4 className="text-cyan-400 text-lg font-semibold mb-3">
                  {exp.company}
                </h4>

                <div className="flex items-center gap-2 text-gray-400 mb-6">
                  <FaCalendarAlt />
                  <span>{exp.duration}</span>
                </div>

                <div className="space-y-3">

                  {exp.responsibilities.map((item, i) => (
                    <div
                      key={i}
                      className="flex gap-3 items-start"
                    >
                      <FaCheckCircle className="text-cyan-400 mt-1" />

                      <p className="text-gray-300">
                        {item}
                      </p>
                    </div>
                  ))}

                </div>

                <div className="flex flex-wrap gap-3 mt-8">

                  {exp.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full bg-cyan-400/10 text-cyan-400 border border-cyan-400/30 text-sm"
                    >
                      {tech}
                    </span>
                  ))}

                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Experience;