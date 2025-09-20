// ServicePage.jsx
import React from 'react';
import { motion } from 'framer-motion';
// Example of individual service card
const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className=" bg-white shadow-lg rounded-xl p-6 text-center hover:scale-105 transition-transform duration-300">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  );
};

const services = [
  {
    title: 'Web Development',
    description: 'បង្កើត website សម្រាប់អាជីវកម្ម ឬ project ផ្ទាល់ខ្លួន។',
    icon: '💻',
  },
  {
    title: 'Mobile App Development',
    description: 'អភិវឌ្ឍកម្មវិធីទូរស័ព្ទ iOS និង Android។',
    icon: '📱',
  },
  {
    title: 'UI/UX Design',
    description: 'រចនាផ្ទៃមុខ និងបទពិសោធន៍អ្នកប្រើ។',
    icon: '🎨',
  },
  {
    title: 'SEO & Marketing',
    description: 'ជួយ website របស់អ្នកឆ្លៀតចំណងជើងលើ Google។',
    icon: '📈',
  },
];

// Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

const ServicePage = () => {
  return (
   
    <section  className="max-w-7xl mx-auto py-20 px-6 bg-gray-50">
       <motion.div
            className="flex flex-col"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            variants={fadeUp}
          >
      <div className="text-center mb-12 space-y-4">
        <h1 className="text-5xl font-bold bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text py-2">សេវាកម្មរបស់យើង</h1>
        <p className="text-gray-700 max-w-xl mx-auto">
          យើងផ្តល់សេវាកម្មគ្រប់ប្រភេទ ដើម្បីជួយអាជីវកម្ម និងគម្រោងរបស់អ្នកឱ្យរីកចម្រើន។
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {services.map((service, index) => (
          <ServiceCard
            key={index}
            title={service.title}
            description={service.description}
            icon={service.icon}
          />
        ))}
      </div>
       </motion.div>
    </section>
   
  );
};

export default ServicePage;

<div className="min-h-screen w-full bg-[#fef9f7] relative">
  {/* Warm Soft Coral & Cream */}
  <div
    className="absolute inset-0 z-0"
    style={{
      backgroundImage: `
        radial-gradient(circle at 20% 80%, rgba(255, 160, 146, 0.25) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(255, 244, 228, 0.3) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(255, 160, 146, 0.15) 0%, transparent 50%)`,
    }}
  />
     {/* Your Content/Components */}
</div>
