
import React from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <section
      id="home"
      className="bg-gray-50 px-6 py-16 sm:px-15 sm:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <p className="mb-4 font-semibold uppercase tracking-[0.2em] text-orange-900">
            Welcome to my portfolio
          </p>

          <h1 className="text-2xl font-extrabold leading-tight text-gray-900 sm:text-5xl lg:text-6xl">
            <ReactTyped
              className="text-red-800 text-1x1"
              strings={["MUHAMMAD ADIL"]}
              typeSpeed={40}
              backSpeed={100}
              loop={true}
            />
          </h1>

          <h2 className="mt-4 text-2xl font-bold text-gray-700 sm:text-3xl">
            Software Developer
          </h2>

          <p className="mt-4 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
            I build modern, responsive, and user-friendly web
            applications using React.js, Next.js, JavaScript,
            and Tailwind CSS. I enjoy turning ideas into
            practical digital experiences.
          </p>

          {/* Buttons */}
          <div className="mt-6 flex flex-wrap gap-4">
            <motion.a
              href="#contact"
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-lg bg-orange-800 px-6 py-3 font-semibold text-white shadow-md transition hover:bg-orange-600"
            >
              Hire Me
            </motion.a>

            <motion.a
              href="/cv.pdf"
              download
              whileHover={{ scale: 1.08, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className="rounded-lg border-2 border-orange-700 px-6 py-3 font-semibold text-orange-800 transition hover:bg-orange-700 hover:text-white"
            >
              Download CV
            </motion.a>
          </div>

          {/* Skills */}
          <div className="mt-7 flex flex-wrap gap-3">
            {["Tailwind CSS", "React.js", "Next.js", "MongoDB"].map(
              (skill, index) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  whileHover={{ scale: 1.1 }}
                  className="rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-orange-800 shadow-sm"
                >
                  {skill}
                </motion.span>
              )
            )}
          </div>
        </motion.div>

        {/* Right Side: Profile Image */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, scale: 0.5, x: 100 }}
          whileInView={{ opacity: 1, scale: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="relative">

            <div className="absolute -inset-4 rounded-full bg-orange-900/60 blur-2xl animate-pulse" />

            <motion.img
              src="/adil2.jpg"
              alt="Muhammad Adil - Software Developer"
              whileHover={{ scale: 1.05, rotate: 3 }}
              transition={{ duration: 0.4 }}
              className="relative h-64 w-64 rounded-full border-8 border-white object-cover p-1 shadow-2xl sm:h-80 sm:w-80 lg:h-[400px] lg:w-[400px]"
            />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute bottom-5 -left-5 rounded-xl bg-white px-5 py-3 shadow-lg"
            >
              <p className="font-bold text-orange-800">
                Web Developer
              </p>
              <p className="text-sm text-gray-500">
                Building for the web
              </p>
            </motion.div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
