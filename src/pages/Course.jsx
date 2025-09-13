import React, { useState } from 'react';
import CourseCard from './CourseCard';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { FiSearch } from 'react-icons/fi';
export default function PopularCoursesSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const courses = [
    {
      id: 1,
      title: 'React + Tailwind Mastery',
      instructor: 'Jane Doe',
      price: 39,
      language: 'EN',
      tags: ['Frontend', 'React', 'Tailwind'],
      image:
        'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 2,
      title: 'Node.js for Beginners',
      instructor: 'John Smith',
      price: 25,
      language: 'EN',
      tags: ['Backend', 'JavaScript', 'API'],
      image:
        'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=60',
    },
    {
      id: 4,
      title: 'Python Data Science Bootcamp',
      instructor: 'Michael Lee',
      price: 49,
      language: 'EN',
      tags: ['Python', 'Data', 'Machine Learning'],
      image:
        'https://plus.unsplash.com/premium_photo-1720287601920-ee8c503af775?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  const [selectedTag, setSelectedTag] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchTerm, setSearchTerm] = useState('');

  // Get all unique tags
  const allTags = Array.from(new Set(courses.flatMap((course) => course.tags)));

  // Filter
  const filteredCourses =
    selectedTag === 'All'
      ? courses
      : courses.filter((course) => course.tags.includes(selectedTag));

  // Search
  const searchedCourses = filteredCourses.filter(
    (course) =>
      course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort
  const sortedCourses = [...searchedCourses].sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price;
    if (sortBy === 'price-desc') return b.price - a.price;
    if (sortBy === 'title') return a.title.localeCompare(b.title);
    return 0;
  });

  // Animation variants
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="max-w-7xl mx-auto py-20 px-6 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
          variants={fadeUp}
        >
          <h2
            វគ្គសិក្សារបស់យើង
            className="text-4xl md:text-5xl font-bold mb-4 relative z-10   animate-text-gradient"
            style={{ fontFamily: '"Kantumruy Pro", sans-serif' }}
          >
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-600 mx-auto mb-6 rounded-full -py-2"></div>
            <p className='bg-gradient-to-l from-indigo-600 via-fuchsia-600 to-blue-600 text-transparent bg-clip-text py-2'>វគ្គសិក្សារបស់យើង</p>
          </h2>
          <p className="text-lg max-w-2xl mx-auto">
            វេបសាយនេះត្រូវបានបង្កើតឡើងដើម្បីផ្តល់ឱកាសសម្រាប់ការរៀនកូដ
            និងជួយបង្កើតការយល់ដឹងពីភាសាកូដនានាជាភាសាខ្មែរ។
          </p>
        </motion.div>
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Filter, Sort & Search Controls */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <div className="relative w-full sm:w-auto sm:flex-1">
              <input
                type="text"
                placeholder="ស្វែងរកវគ្គសិក្សា ឬ អ្នកបង្រៀន..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="border border-gray-300 rounded-lg px-10 py-2 text-sm shadow-sm focus:ring-2 focus:ring-sky-400 focus:border-sky-400 transition-colors duration-300 ease-in-out bg-white text-gray-700 sm:w-64 w-full"
              />
              <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>

            <div className='flex sm:items-center'>តម្រៀបតាមលំដាប់</div>
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-blue-400 focus:border-blue-400 transition-colors bg-white text-gray-700 sm:w-45 w-full"
            >
              <option value="All">All Tags</option>
              {allTags.map((tag) => (
                <option key={tag} value={tag}>
                  {tag}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 text-sm shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-400 transition-colors bg-white text-gray-700 sm:w-45 w-full"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="title">Title: A → Z</option>
            </select>
          </div>

          {/* Courses Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCourses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                onEnroll={(id) => console.log('Enroll', id)}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
