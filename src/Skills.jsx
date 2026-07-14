const Skills = () => {
  const skills = [
    "Manual Testing",
    "Automation Testing",
    "API Testing",
    "Playwright",
    "Python",
    "JavaScript",
    "SQL",
    "Postman",
    "Git",
    "GitHub",
    "Jira",
    "Test Case Design",
    "Bug Reporting",
    "Regression Testing",
    "Smoke Testing",
    "Functional Testing",
    "UI Testing",
    "Cross Browser Testing",
  ];

  return (
    <section
      id="skills"
      className="bg-[#0B0B0F] text-white py-24"
    >
      <div className="max-w-7xl mx-auto px-8">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-[5px] mb-3">
            What I Know
          </p>

          <h2 className="text-4xl lg:text-5xl font-bold">
            My <span className="text-cyan-400">Skills</span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg">
            I specialize in software quality assurance, automation, API
            testing, and modern testing tools to deliver reliable and
            high-quality software.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <div
              key={index}
              className="bg-[#16161D] border border-gray-700 rounded-xl p-6 text-center hover:border-cyan-400 hover:-translate-y-2 transition-all duration-300"
            >
              <h3 className="text-lg font-semibold text-white">
                {skill}
              </h3>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold mb-4">
            Always Learning 🚀
          </h3>

          <p className="text-gray-400 max-w-3xl mx-auto leading-8">
            I continuously improve my testing skills by learning new
            automation frameworks, QA best practices, CI/CD integration,
            and modern software testing techniques to ensure the highest
            quality of every application.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;