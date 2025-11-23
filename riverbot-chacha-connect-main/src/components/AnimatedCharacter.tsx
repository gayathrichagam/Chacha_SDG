import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import chachaImage from "@/assets/chacha_img.png";

const riverFacts = [
  "India ranks 111th out of 125 in the 2023 Global Hunger Index.",
  "The Jal Jeevan Mission has provided clean tap water to over 13 crore rural households as of July 2024.",
  " India is the world’s 4th largest solar power producer, with over 73 GW installed as of March 2024.",
  " India generates 62 million tonnes of solid waste per year, but only about 20% is processed.",
  "India faced extreme heatwaves in 2023, with Delhi recording temperatures above 49°C, the highest ever.",
  " India is home to 75% of the world’s wild tigers — from 1,411 in 2006 to 3,682 tigers in 2024",
  "The Smart Cities Mission covers 100 cities, aiming to improve infrastructure and digital governance.",
  "35.5% of Indian children under 5 are stunted (low height for age), a sign of chronic undernutrition.",
  "Rural sanitation coverage improved from 39% in 2014 to 100% in 2019, according to government data.",
  " India aims for 500 GW of renewable energy capacity by 2030 as part of its net-zero goals.",
  " India has banned single-use plastics starting July 2022 to reduce plastic pollution.",
  "Climate change is affecting Indian agriculture, with yield losses in wheat and rice due to changing rainfall.",
  " India’s total forest cover is 24.6% of its geographical area, showing slow growth in afforestation.",
  " Metro rail systems now operate in 15+ Indian cities, helping reduce urban traffic and emissions.",
];

export const AnimatedCharacter = () => {
  const [fact, setFact] = useState("");

  useEffect(() => {
    const randomFact = riverFacts[Math.floor(Math.random() * riverFacts.length)];
    setFact(randomFact);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 1 }}
      className="flex flex-col items-center justify-center space-y-6 relative"
    >
      {/* Character Image with pulse background */}
      <div className="relative">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-blue-300 to-cyan-300 opacity-25 dark:opacity-20 rounded-full blur-xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        
        <motion.img
          src={chachaImage}
          alt="Chacha Chaudhary"
          className="w-80 h-80 object-contain relative z-10"
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
      </div>

      {/* Speech Bubble */}
      <motion.div
        className="relative bg-gradient-to-r from-blue-200 to-green-200 dark:from-blue-800 dark:to-green-700 backdrop-blur-sm rounded-3xl px-6 py-4 shadow-floating max-w-sm"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.8 }}
      >
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-4 h-4 bg-white/90 dark:bg-black/50 rotate-45"></div>
        <p className="text-center text-foreground font-medium text-sm leading-relaxed">
          {fact}
        </p>
      </motion.div>

      {/* Floating Bubbles */}
      <motion.div
        className="absolute top-10 left-10 w-3 h-3 bg-primary/30 rounded-full"
         animate={{ 
          y: [0, -10, 0],       
          scale: [0, 2, 0]    
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-20 right-20 w-3 h-3 opacity-35 bg-yellow-300 rounded-full"
        animate={{ y: [0, -8, 0],
          scale: [0, 2, 0]
         }}
        transition={{ duration: 6, repeat: Infinity, delay: 1, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 left-20 w-4 h-4 bg-[hsl(20,85%,55%,0.2)] rounded-full"
        animate={{ y: [0, -6, 0],
          scale: [0, 2, 0]
         }}
        transition={{ duration: 6, repeat: Infinity, delay: 2, ease: "easeInOut" }}
      />
    </motion.div>
  );
};