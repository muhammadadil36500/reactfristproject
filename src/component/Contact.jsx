import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Replace this block with your API call, EmailJS, or Formspree logic
    console.log("Form submitted:", formData);
    setSubmitted(true);
    setFormData({
      fullName: "",
      email: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="bg-gray-50 px-6 py-16 sm:px-10">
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
            CONTACT US
          </h2>
          <p className="mt-3 text-sm text-gray-600 sm:text-base">
            Have a project or question in mind? Feel free to reach out.
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto max-w-2xl rounded-xl border border-gray-200/80 bg-white p-6 shadow-md sm:p-8"
        >
          <h3 className="mb-6 text-xl font-bold text-gray-900 sm:text-2xl">
            Send Your Message
          </h3>

          {submitted && (
            <div className="mb-5 rounded-lg border border-red-800/20 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
              Thank you! Your message has been sent.
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="mb-1.5 block text-sm font-semibold text-gray-800"
              >
                Full Name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                required
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              />
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-semibold text-gray-800"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="Email address"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              />
            </div>

            {/* Message */}
            <div>
              <label
                htmlFor="message"
                className="mb-1.5 block text-sm font-semibold text-gray-800"
              >
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                value={formData.message}
                onChange={handleChange}
                placeholder="Type your message here"
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 text-sm text-gray-800 placeholder-gray-400 transition-colors focus:border-red-800 focus:outline-none focus:ring-2 focus:ring-red-800/20"
              />
            </div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="rounded-lg bg-red-800 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-900"
            >
              Send
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}