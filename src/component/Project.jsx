import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      name: "E-commerce Website",
      description:
        "Developed a Flipkart/Amazon-style web application with cart, product listing, and responsive UI.",
      badgeText: "SHOP",
      image: "./ecom.webp",
      videoUrl: "https://youtube.com",
      codeUrl: "https://github.com",
    },
    {
      name: "School Website",
      description:
        "Created a personal animated portfolio using Tailwind CSS, React, and Next.js.",
      badgeText: "UI",
      image: "./school.webp",
      videoUrl: "https://youtube.com",
      codeUrl: "https://github.com",
    },
    {
      name: "Hospital website",
      description:
        "Built a school management system with CRUD operations using Tailwind CSS, React, and Next.js.",
      badgeText: "SMS",
      image: "./host.webp",
      videoUrl: "https://youtube.com",
      codeUrl: "https://github.com",
    },
    {
      name: "REST API & Backend",
      description:
        "Designed scalable REST APIs and database integrations using PHP, MySQL, and MongoDB.",
      badgeText: "API",
      image: "./water.jpg",
      videoUrl: "https://youtube.com",
      codeUrl: "https://github.com",
    },
  ];

  const [failedImages, setFailedImages] = useState({});

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section id="projects" className="bg-gray-50 px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Centered Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="inline-block border-b-2 border-red-800 pb-1 text-2xl font-bold text-red-800 sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            I have used these technologies for developing MERN stack projects.
          </p>
        </motion.div>

        {/* 4-Column Project Cards Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {projects.map((project, index) => {
            const showImage = Boolean(project.image) && !failedImages[index];

            return (
              <motion.div
                key={index}
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="flex flex-col justify-between overflow-hidden rounded-lg border border-gray-200/80 bg-white shadow-md transition-all hover:border-red-800/30 hover:shadow-xl"
              >
                <div>
                  {/* Full Top Cover Image / Fallback Banner */}
                  <div className="h-44 w-full overflow-hidden bg-gray-100">
                    {showImage ? (
                      <img
                        src={project.image}
                        alt={project.name}
                        loading="lazy"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [index]: true }))
                        }
                        className="h-full w-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-red-800 text-2xl font-extrabold tracking-wider text-white">
                        {project.badgeText}
                      </div>
                    )}
                  </div>

                  {/* Card Body */}
                  <div className="p-5 pb-0">
                    <h3 className="mb-2 text-lg font-bold text-gray-900">
                      {project.name}
                    </h3>

                    <p className="mb-5 text-sm leading-relaxed text-gray-600">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-2.5 px-5 pb-5">
                  <a
                    href={project.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded bg-red-800 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-900"
                  >
                    Video
                  </a>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-red-800 px-3.5 py-2 text-xs font-semibold text-red-800 transition-colors hover:bg-red-800 hover:text-white"
                  >
                    Source Code
                  </a>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}