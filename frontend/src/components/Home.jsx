import React from "react";
import profile from "../assets/profile.jpeg";
import { FaArrowRight } from "react-icons/fa6";
import { IoMdDownload } from "react-icons/io";
import { motion } from "framer-motion";

const Home = () => {
  const downloadResume = () => {
    const link = document.createElement("a");
    link.href = "/Paramasivan A resume.pdf";
    link.download = "Paramasivan_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div
      id="home"
      className="min-h-screen w-full flex flex-col justify-center py-10 scroll-mt-24"
    >
      {/* Profile Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.7 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="w-32 mx-auto">
          <img
            src={profile}
            alt="profile"
            className="w-full h-full rounded-xl object-fill drop-shadow-2xl"
          />
        </div>
      </motion.div>

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.3,
        }}
      >
        <div className="flex flex-col px-5 md:w-7/10 mx-auto py-3 text-center">
          <p className="mx-auto text-lg md:text-xl paragraph dark:text-white">
            Hi! I'm Paramasivan 👋
          </p>

          <h1 className="mx-auto paragraph text-2xl md:text-4xl capitalize pt-1 dark:text-white">
            <center>Full Stack Developer</center>
            Building modern and scalable web applications.
          </h1>

          <p className="mx-auto pt-1 text-slate-600 dark:text-gray-300">
            <center>
              I'm a Computer Science engineering student and aspiring Software
              Developer passionate about building responsive, user-friendly, and
              scalable applications. I work with React, TypeScript, Node.js,
              Express, and PostgreSQL, while exploring AI integration, cloud
              technologies, and modern development practices.
            </center>
          </p>
        </div>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.7,
          delay: 0.6,
        }}
      >
        <div className="flex flex-col md:flex md:flex-row gap-5 items-center justify-center pt-3">
          <a
            href="#footer"
            className="poppins capitalize flex items-center gap-3 px-5 py-2 rounded-3xl outline cursor-pointer hover:bg-black hover:text-white duration-500 dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black"
          >
            connect with me
            <FaArrowRight />
          </a>

          <button
            onClick={downloadResume}
            className="poppins capitalize flex items-center gap-3 px-5 py-2 rounded-3xl text-white bg-black cursor-pointer hover:scale-105 duration-300 dark:bg-white dark:text-black"
          >
            my resume <IoMdDownload />
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
