import { useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_4ig52nw",
        "template_gdxvdt4",
        form.current,
        "ADmDB3abqYkLZyzUl"
      )
      .then(
        () => {
          alert("✅ Message sent successfully!");
          form.current.reset();
        },
        (error) => {
          console.error(error);
          alert("❌ Failed to send message. Please try again.");
        }
      );
  };

  return (
    <section id="contact" className="py-24 bg-[#0B0B0F] text-white">
      <div className="max-w-7xl mx-auto px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[6px] text-cyan-400 mb-3">
            Get In Touch
          </p>

          <h2 className="text-5xl font-bold">Contact Me</h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            I'm always interested in discussing QA opportunities,
            automation testing projects, or collaborating on software
            quality initiatives. Feel free to reach out!
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="space-y-8"
          >

            <div className="bg-[#16181D] border border-gray-800 rounded-3xl p-8">

              <div className="mb-8">
                <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-full text-sm">
                  🟢 Available for QA Opportunities
                </span>
              </div>

              <div className="space-y-8">

                <div className="flex items-center gap-4">
                  <FaEnvelope className="text-cyan-400 text-2xl" />
                  <div>
                    <h3 className="font-semibold">Email</h3>
                    <p className="text-gray-400">
                      bilal.244aziz@gmail.com
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <FaPhoneAlt className="text-cyan-400 text-2xl" />
                  <div>
                    <h3 className="font-semibold">Phone</h3>
                    <p className="text-gray-400">
                      +92 325 6413682
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <FaMapMarkerAlt className="text-cyan-400 text-2xl" />
                  <div>
                    <h3 className="font-semibold">Location</h3>
                    <p className="text-gray-400">
                      Lahore, Pakistan
                    </p>
                  </div>
                </div>

              </div>

              <div className="flex gap-6 pt-8">

                <a
                  href="https://github.com/bilalaziz244"
                  target="_blank"
                  rel="noreferrer"
                  className="text-3xl hover:text-cyan-400 transition"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/bilal-aziz-a10ba1249/"
                  target="_blank"
                  rel="noreferrer"
                  className="text-3xl hover:text-cyan-400 transition"
                >
                  <FaLinkedin />
                </a>

              </div>

            </div>

          </motion.div>

          {/* Right Side */}
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="bg-[#16181D] p-8 rounded-3xl border border-gray-800"
          >

            {/* Name */}
            <div className="mb-5">
              <label className="block mb-2 text-gray-300">
                Name
              </label>

              <input
                type="text"
                name="from_name"
                placeholder="Enter your name"
                required
                className="w-full bg-[#0B0B0F] border border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />
            </div>

            {/* Email */}
            <div className="mb-5">
              <label className="block mb-2 text-gray-300">
                Email
              </label>

              <input
                type="email"
                name="from_email"
                placeholder="Enter your email"
                required
                className="w-full bg-[#0B0B0F] border border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />
            </div>

            {/* Subject */}
            <div className="mb-5">
              <label className="block mb-2 text-gray-300">
                Subject
              </label>

              <input
                type="text"
                name="subject"
                placeholder="Enter subject"
                required
                className="w-full bg-[#0B0B0F] border border-gray-700 rounded-xl p-4 outline-none focus:border-cyan-400"
              />
            </div>

            {/* Message */}
            <div className="mb-6">
              <label className="block mb-2 text-gray-300">
                Message
              </label>

              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                required
                className="w-full bg-[#0B0B0F] border border-gray-700 rounded-xl p-4 outline-none resize-none focus:border-cyan-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-cyan-400 text-black font-semibold py-4 rounded-xl hover:bg-cyan-300 transition duration-300"
            >
              Send Message
            </button>

          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Contact;