import React from "react";
import { motion } from "motion/react";

function Hero() {
  return (
    <div className="h-[40vh] ">
      <div className="grid place-content-center gap-y-2 bg-[url('https://cms-admin.luceco.com/media/h4rn5uoz/header_0040_mecca.jpg')] h-full bg-no-repeat bg-bottom bg-cover  bg-blend-color-burn bg-black/60 ">
        <motion.h1
          initial={{ x: "-100vw" }}
          animate={{ x: 0 }}
          transition={{ duration: 0.5, ease: "linear" }}
          className="sm:text-5xl text-white font-medium">
          {" "}
          HAJJ 20<span className="text-blue-700">26</span>{" "}
          <span className="text-3xl">avec</span>{" "}
          <span className="text-rose-500">GO-MAKKAH</span>
        </motion.h1>
        <motion.h2
          initial={{ y: "+100vw" }}
          animate={{ y: 0 }}
          transition={{ duration: 1, ease: "linear" }}
          className=" tracking-widest sm:text-md text-sm text-white text-center font-extralight">
          {" "}
          Comprendre, Choisir et Réussir votre Pèlerinage..{" "}
        </motion.h2>
      </div>
    </div>
  );
}

export default Hero;
