import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import FeatureCards from './FeatureCards';
const Hero = () => {
  return (
    <section className="relative text-center py-20 px-6 khmer-font overflow-hidden bg-white">
      {/* Subtle Animated Blobs */}
      <motion.div
        className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-indigo-100 opacity-50 rounded-full filter blur-2xl z-0"
        animate={{ x: [0, 60, 0], y: [0, 40, 0] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-120px] right-[-120px] w-96 h-96 bg-pink-100 opacity-40 rounded-full filter blur-2xl z-0"
        animate={{ x: [0, -60, 0], y: [0, -40, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-100 opacity-30 rounded-full filter blur-2xl z-0"
        style={{ transform: 'translate(-50%, -50%)' }}
        animate={{ scale: [1, 1.2, 1], rotate: [0, 30, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative z-10"
      >
        {/* <!-- Welcome text --> */}
        <p className="text-indigo-600 font-medium text-lg mb-2">
          👋 សូមស្វាគមន៍មកកាន់វេទិការៀនកូដ
        </p>

        {/* <!-- Main Title --> */}
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 ">
          រៀន <span className="bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text">កូដកម្មវិធី</span> ជាមួយយើង
        </h1>

        {/* <!-- Description --> */}
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          ចាប់ផ្តើមការសិក្សាពី HTML, CSS, JavaScript និង React 🚀
          រៀនបានគ្រប់ពេលវេលា តាមល្បឿនផ្ទាល់ខ្លួន។
        </p>

        {/* <!-- CTA Buttons --> */}
        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#start"
            className="px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl shadow transition duration-300 transform hover:bg-indigo-700 hover:scale-105 hover:shadow-xl"
          >
            ចាប់ផ្តើមរៀន
          </a>
          <Link
            to="/courses"
            className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl transition duration-300 transform hover:bg-gray-100 hover:scale-105 hover:shadow"
          >
            មើលវគ្គសិក្សា
          </Link>
        </div>
        <FeatureCards />
      </motion.div>
      
    </section>
  );
};

export default Hero;
