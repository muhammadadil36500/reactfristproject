import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const education = [
    { degree: "BS Software Engineering", institute: "Brains Institute Peshawar", year: "2025", grade: "A Grade" },
    { degree: "DAE (3 Years)", institute: "SPI Sher Garh", year: "2019", grade: "A Grade" },
    { degree: "Secondary Education", institute: "GHSS Sher Garh", year: "2016", grade: "C Grade" },
  ];

  const skills = [
    "HTML, CSS, JavaScript, React.js",
    "PHP, Next.js",
    "MySQL, MongoDB",
    "GitHub, VS Code, Figma",
    "Responsive Design, UI/UX, API Integration",
    "Database Management",
    "MS Word, Excel, PowerPoint",
    "Canva, Video Editing, Image Editing",
    "Shopify, Dropshipping, Theme Design",
    "WordPress, Elementor, WooCommerce",
  ];

  const projects = [
    { name: "E-commerce Website", description: "Developed a Flipkart/Amazon-style web application with cart, product listing, and responsive UI." },
    { name: "Portfolio Website", description: "Created a personal animated portfolio using Tailwind CSS, React, and Next.js." },
    { name: "School Management System", description: "Built a school management system with CRUD operations using Tailwind CSS, React, and Next.js." },
  ];

  const strengths = [
    "Quick Learner & Problem Solver",
    "Strong Communication & Teamwork Skills",
    "Ability to Work Under Pressure",
    "Passion for Continuous Learning",
  ];

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      },
    },
  };

  const listItem = {
    hidden: { opacity: 0, x: -12 },
    visible: { 
      opacity: 1, 
      x: 0, 
      transition: { duration: 0.4, ease: "easeOut" } 
    },
  };

  return (
    <section id="about" className="overflow-hidden bg-white px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        
        {/* Header & Intro */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
         <div className="mb-8 text-center">
  <h2 className="inline-block border-b-2 border-red-800 pb-1 text-2xl font-bold text-red-800 sm:text-3xl">
    ABOUT US
  </h2>
</div>

          <p className="mb-8 text-base leading-8 text-gray-600">
            Hello, I'm Muhammad Adil, a passionate Software Developer
            with a strong foundation in front-end and back-end
            development. I enjoy creating responsive, user-friendly
            websites and web applications using modern technologies.
            My goal is to solve problems and build innovative digital
            experiences.
          </p>
        </motion.div>

        {/* Education */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Education & Training
          </h3>

          <motion.div variants={staggerContainer} className="space-y-3">
            {education.map((item, index) => (
              <motion.div
                key={index}
                variants={listItem}
                whileHover={{ x: 6 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="rounded-lg border-l-2 border-transparent pl-2 transition-colors hover:border-red-800"
              >
                <p className="font-semibold text-gray-800">{item.degree}</p>
                <p className="text-gray-600">
                  {item.institute} | {item.year} | {item.grade}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Skills & Expertise
          </h3>

          <motion.ul
            variants={staggerContainer}
            className="grid gap-2 sm:grid-cols-2"
          >
            {skills.map((skill, index) => (
              <motion.li
                key={index}
                variants={listItem}
                whileHover={{ x: 4, color: "#991b1b" }}
                className="flex cursor-default gap-2 text-gray-700 transition-colors"
              >
                <span className="font-bold text-red-800">✓</span>
                {skill}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Experience */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Professional Experience
          </h3>

          <h4 className="font-semibold text-gray-800">
            Web Developer Intern
          </h4>

          <p className="mb-2 text-gray-600">
            Smart Start | 6 Months Web Development Certificate | 2025
          </p>

          <ul className="list-disc space-y-1 pl-5 text-gray-600">
            <li>Assisted in developing responsive web pages.</li>
            <li>Maintained and updated existing websites.</li>
            <li>
              Collaborated with senior developers to integrate APIs
              and improve user interfaces.
            </li>
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Projects
          </h3>

          <motion.ul variants={staggerContainer} className="space-y-3">
            {projects.map((project, index) => (
              <motion.li
                key={index}
                variants={listItem}
                whileHover={{ scale: 1.01, x: 4 }}
                className="rounded-md bg-gray-50/70 p-3 text-gray-700 transition-shadow hover:shadow-sm"
              >
                <span className="font-semibold text-gray-900">
                  {project.name}
                </span>
                {" – "}
                {project.description}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Strengths */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Strengths
          </h3>

          <motion.ul
            variants={staggerContainer}
            className="grid gap-2 sm:grid-cols-2"
          >
            {strengths.map((strength, index) => (
              <motion.li
                key={index}
                variants={listItem}
                className="text-gray-700"
              >
                - {strength}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Languages */}
        <motion.div
          className="mb-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Languages
          </h3>

          <p className="text-gray-700">
            English | Urdu | Arabic
          </p>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={fadeUp}
        >
          <h3 className="mb-3 text-xl font-bold text-red-800">
            Mission Statement
          </h3>

          <p className="leading-8 text-gray-600">
            My mission is to use my software development skills and
            creativity to build innovative, responsive, and
            user-friendly web applications that solve real-world
            problems and deliver valuable digital experiences.
          </p>
        </motion.div>

      </div>
    </section>
  );
}