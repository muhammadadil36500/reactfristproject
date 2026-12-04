import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Skills() {
  const skills = [
   
    
    {
      name: "Tialwin CSS",
      badgeText: "CSS3",
      badgeBg: "bg-blue-600 text-white",
      image: "./tailwind2.webp",
    },
    {
      name: "React.js",
      badgeText: "React",
      badgeBg: "bg-gray-900 text-white",
      image: "./react.webp",
    },
     {
      name: "Next.js",
      badgeText: "NEXT",
      badgeBg: "bg-gray-900 text-white",
      image: "./next.webp",
    },
   {
      name: "MongoDB",
      badgeText: "DB",
      badgeBg: "bg-emerald-600 text-white",
      image: "./mongo2.png",
    },
    {
      name: "GitHub",
      badgeText: "GIT",
      badgeBg: "bg-neutral-800 text-white",
      image: "./github.png",
    },
 
  
 
  ];

  const [failedImages, setFailedImages] = useState({});

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 18 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <section id="skills" className="bg-white px-6 py-16 sm:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Heading & Subheading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <h2 className="inline-block border-b-2 border-red-800 pb-1 text-2xl font-bold text-red-800 sm:text-3xl">
            Skills &amp; Expertise
          </h2>
          <p className="mt-2.5 text-sm text-gray-600 sm:text-base">
            Technologies and tools I use to build responsive web applications and digital experiences.
          </p>
        </motion.div>

        {/* Circular Skill Badges Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          {skills.map((skill, index) => {
            const showImage = Boolean(skill.image) && !failedImages[index];

            return (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="mx-auto flex h-44 w-44 flex-col items-center justify-center rounded-full border border-gray-100 bg-white p-4 text-center shadow-[0_8px_24px_rgba(0,0,0,0.06)] transition-all hover:border-red-800/30 hover:shadow-[0_12px_28px_rgba(153,27,27,0.12)] border-b-2 border-red-200"
              >
                {showImage ? (
                  <img
                    src={skill.image}
                    alt={skill.name}
                    loading="lazy"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [index]: true }))
                    }
                    className="mb-2.5 h-16 w-16 object-contain"
                  />
                ) : (
                  <div
                    className={`mb-2.5 flex h-14 w-14 items-center justify-center rounded-full text-sm font-extrabold tracking-wide shadow-sm ${skill.badgeBg}`}
                  >
                    {skill.badgeText}
                  </div>
                )}

                <span className="text-sm font-semibold text-gray-800">
                  {skill.name}
                </span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}