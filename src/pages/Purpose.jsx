import React from 'react';
import { motion } from 'framer-motion';

const Purpose = () => {
  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="py-24 overflow-hidden bg-white" id="purpose">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          variants={fadeUp}
        >
          <h2
            className="text-4xl md:text-5xl font-bold mb-4 relative z-10 bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text animate-text-gradient"
            style={{ fontFamily: '"Kantumruy Pro", sans-serif' }}
          >
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full"></div>
            គោលបំណងនៃការបង្កើតវេបសាយនេះ
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            វេបសាយនេះត្រូវបានបង្កើតឡើងដើម្បីផ្តល់ឱកាសសម្រាប់ការរៀនកូដ
            និងជួយបង្កើតការយល់ដឹងពីភាសាកូដនានាជាភាសាខ្មែរ។
          </p>
        </motion.div>

        {/* Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto ">
          {/* Card 1 */}
          <motion.div
            className="flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            variants={fadeUp}
          >
            <div className="relative rounded-xl border border-gray-300 shadow-md transition-all duration-300 hover:shadow-xl p-8 h-full">
              <div className="absolute -top-5 left-8 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md bg-white border-2 border-blue-200">
                📚
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-4 text-blue-600">
                  ការអភិវឌ្ឍជំនាញកូដ
                </h3>
                <p className="leading-relaxed">
                  យើងបង្កើតវេបសាយនេះដើម្បីជួយអ្នករៀនបង្កើតកម្មវិធីនិងកូដផ្ទាល់ខ្លួនឲ្យមានការយល់ដឹងនិងជំនាញជាមួយភាសាកូដដែលមានប្រយោជន៍។
                </p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-blue-600 transform translate-y-0.5 rounded-b-xl"></div>
            </div>
          </motion.div>

          {/* Card 2 */}
          <motion.div
            className="flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            variants={fadeUp}
          >
            <div className="relative rounded-xl border border-gray-300 shadow-md transition-all duration-300 hover:shadow-xl p-8 h-full">
              <div className="absolute -top-5 left-8 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md bg-white border-2 border-purple-200">
                🤝
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-4 text-purple-600">
                  ការបង្កើតសហគមន៍អ្នកសិក្សា
                </h3>
                <p className="leading-relaxed">
                  យើងចង់បង្កើតសហគមន៍មួយសម្រាប់អ្នកសិក្សាដើម្បីអាចចែករំលែកគ្នានូវបទពិសោធន៍និងបច្ចេកវិទ្យា
                  ក្នុងការអភិវឌ្ឍន៍វេបសាយ។
                </p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-purple-400 to-purple-600 transform translate-y-0.5 rounded-b-xl"></div>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div
            className="flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            variants={fadeUp}
          >
            <div className="relative rounded-xl border border-gray-300 shadow-md transition-all duration-300 hover:shadow-xl p-8 h-full">
              <div className="absolute -top-5 left-8 w-10 h-10 rounded-full flex items-center justify-center text-xl shadow-md bg-white border-2 border-indigo-200">
                🚀
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold mb-4 text-indigo-600">
                  ការលើកស្ទួយកម្រិតជំនាញ
                </h3>
                <p className="leading-relaxed">
                  វេបសាយនេះក៏មានគោលបំណងលើកស្ទួយកម្រិតជំនាញកូដរបស់អ្នកដោយផ្តល់ឱកាសរៀនពីគម្រោងជាក់ស្តែងនិងវគ្គសិក្សាថ្មីៗ។
                </p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-indigo-400 to-indigo-600 transform translate-y-0.5 rounded-b-xl"></div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Purpose;
