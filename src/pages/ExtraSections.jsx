import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaChalkboardTeacher, FaStar } from 'react-icons/fa';

export default function ExtraSections() {
  return (
    <div className="space-y-24">
      {/* Section 1: Courses by Category */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 khmer-font"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            ប្រភេទវគ្គសិក្សា
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Web Development',
                icon: <FaLaptopCode className="text-5xl text-blue-500" />,
              },
              {
                title: 'Teaching & Learning',
                icon: (
                  <FaChalkboardTeacher className="text-5xl text-green-500" />
                ),
              },
              {
                title: 'Design & Creativity',
                icon: <FaStar className="text-5xl text-yellow-500" />,
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                {item.icon}
                <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Why Choose Us */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 khmer-font"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            ហេតុអ្វីជ្រើសយើង?
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              'គ្រូមានបទពិសោធន៍',
              'មេរៀនងាយស្រួលយល់',
              'សិស្សបានទទួលជោគជ័យច្រើន',
            ].map((reason, index) => (
              <motion.div
                key={index}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-lg font-medium">{reason}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Testimonials */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.h2
            className="text-3xl md:text-4xl font-bold mb-12 khmer-font"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            ការពិពណ៌នាពីសិស្ស
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Sokchea',
                feedback: 'វគ្គសិក្សា React ល្អណាស់ ខ្ញុំយល់បានលឿន។',
              },
              {
                name: 'Dara',
                feedback: 'គ្រូបង្រៀនច្បាស់លាស់ មេរៀនងាយស្រួលយល់។',
              },
              {
                name: 'Sophea',
                feedback:
                  'ខ្ញុំបានបង្កើត Project ផ្ទាល់ខ្លួនសម្រាប់ចូលក្រុមហ៊ុន។',
              },
            ].map((t, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <p className="italic text-gray-600">"{t.feedback}"</p>
                <h4 className="mt-4 font-bold">- {t.name}</h4>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
