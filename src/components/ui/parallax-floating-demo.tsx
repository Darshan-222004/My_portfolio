"use client";

import { useEffect } from "react";
import { motion, stagger, useAnimate } from "motion/react";

import Floating, { FloatingElement } from "@/components/ui/parallax-floating";

const exampleImages = [
  "/7b78e99546e7ad98a3e20a4d52eeb979.jpg",
  "/31b466714f934977b768741248838ec4.jpg",
  "/69e2b3be6001c33141a95557a5f2cbcd.jpg",
  "/782067801d27f0880f3af99daedf9223.jpg",
  "/87b0dddfaa155f5322b8754708376b59.jpg",
  "/8d0c72f49aaa0a6a35d34c7b98035baa.jpg",
  "/91237f1eca767ef74d722ca534f9281a.jpg",
  "/994977c48fde58ac674a2d05ba5a5efb.jpg",
  "/cae1b4f6b223fe5a7bb712b680cffa67.jpg",
  "/ddbdaa71dd2e6bd36ca4f9ff5acc2195.jpg",
  "/91237f1eca767ef74d722ca534f9281a.jpg",
];

export const Preview = () => {
  const [scope, animate] = useAnimate();

  useEffect(() => {
    animate("img", { opacity: [0, 1] }, { duration: 0.5, delay: stagger(0.15) });
  }, [animate]);

  return (
    <div
      className="relative flex h-[82vh] min-h-[620px] w-full items-center justify-center overflow-hidden"
      ref={scope}
    >
      <motion.div
        className="z-50 flex flex-col items-center space-y-4 text-center"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.88, delay: 1.2 }}
      >
        <p className="z-50 text-5xl italic text-white md:text-7xl">Technical Skills</p>
      </motion.div>

      <Floating sensitivity={-1} className="overflow-hidden">
        <FloatingElement depth={0.5} className="left-[11%] top-[8%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[0]}
            className="h-16 w-16 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-24 md:w-24"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="left-[32%] top-[10%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[1]}
            className="h-20 w-20 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-28 md:w-28"
          />
        </FloatingElement>
        <FloatingElement depth={2} className="left-[53%] top-[2%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[2]}
            className="h-40 w-28 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-52 md:w-40"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="left-[83%] top-[0%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[3]}
            className="h-24 w-24 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-32 md:w-32"
          />
        </FloatingElement>

        <FloatingElement depth={1} className="left-[2%] top-[40%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[4]}
            className="h-28 w-28 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-36 md:w-36"
          />
        </FloatingElement>
        <FloatingElement depth={2.5} className="left-[86%] top-[34%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[5]}
            className="h-24 w-20 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-32 md:w-28"
          />
        </FloatingElement>
        <FloatingElement depth={4} className="left-[15%] top-[73%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[7]}
            className="h-full w-40 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:w-52"
          />
        </FloatingElement>
        <FloatingElement depth={1} className="left-[50%] top-[80%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[8]}
            className="h-24 w-24 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-32 md:w-32"
          />
        </FloatingElement>
        <FloatingElement depth={2.2} className="left-[66%] top-[74%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[9]}
            className="h-28 w-24 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-36 md:w-28"
          />
        </FloatingElement>
        <FloatingElement depth={1.6} className="left-[35%] top-[66%]">
          <motion.img
            initial={{ opacity: 0 }}
            src={exampleImages[10]}
            className="h-24 w-32 cursor-pointer object-cover transition-transform duration-200 hover:scale-105 md:h-28 md:w-40"
          />
        </FloatingElement>
      </Floating>
    </div>
  );
};
