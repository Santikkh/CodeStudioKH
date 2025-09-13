import React from 'react';
import { motion } from 'framer-motion';
import {
  FaJs,
  FaPython,
  FaJava,
  FaPhp,
  FaReact,
  FaNodeJs,
} from 'react-icons/fa';

const languages = [
  { name: 'JavaScript', icon: <FaJs className="text-yellow-400 text-6xl" /> },
  { name: 'Python', icon: <FaPython className="text-blue-500 text-6xl" /> },
  { name: 'Java', icon: <FaJava className="text-red-500 text-6xl" /> },
  { name: 'PHP', icon: <FaPhp className="text-indigo-500 text-6xl" /> },
  { name: 'React', icon: <FaReact className="text-cyan-400 text-6xl" /> },
  { name: 'Node.js', icon: <FaNodeJs className="text-green-500 text-6xl" /> },
];

export default function PopularLanguages() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-3xl md:text-4xl font-bold mb-12 khmer-font"
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <p className='bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text py-2'>ភាសាពេញនិយម</p>
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {languages.map((lang, index) => (
            <motion.div
              key={index}
              className="flex flex-col items-center justify-center bg-white shadow-lg rounded-xl p-6 hover:shadow-2xl transition-shadow"
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              {lang.icon}
              <p className="mt-4 text-lg font-semibold">{lang.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
