import React from 'react';
import { useParams, Link } from 'react-router-dom';

const CourseDetail = () => {
  const { id } = useParams(); // ទទួល id course ពី URL

  // ក្នុងពេលជាក់ស្តែង អ្នកអាច fetch ព័ត៌មានពី database
  // ឬប្រើ state/context ដើម្បីយក data មកបង្ហាញ
  const dummyCourse = {
    id,
    title: 'React for Beginners',
    instructor: 'John Doe',
    description:
      'វគ្គសិក្សានេះនឹងបង្រៀនអ្នកពី React.js ដោយចាប់ផ្តើមពីគោលដៅមូលដ្ឋានរហូតដល់ការប្រើប្រាស់ component, props, state និង hooks។',
    price: 49.99,
    language: 'Khmer / English',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=60',
    tags: ['React', 'Frontend', 'JavaScript'],
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <div className="bg-white shadow-lg rounded-2xl overflow-hidden relative">
        {/* Free tag at top right */}
        <span className="absolute top-4 right-4 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow transition-transform duration-300 hover:rotate-12">
          Free
        </span>
        <img
          src={dummyCourse.image}
          alt={dummyCourse.title}
          className="w-full h-64 object-cover"
        />
        <div className="p-6">
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {dummyCourse.title}
          </h1>
          <p className="text-gray-600 mb-4">
            បង្រៀនដោយ{' '}
            <span className="font-medium">{dummyCourse.instructor}</span>
          </p>
          <div className="flex gap-2 mb-4">
            {dummyCourse.tags.map((tag, idx) => (
              <span
                key={idx}
                className="bg-blue-100 text-blue-600 text-xs font-medium px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            {dummyCourse.description}
          </p>
          <div className="flex justify-between items-center">
            <span className="text-lg font-semibold text-green-600">
              ${dummyCourse.price}
            </span>
            <button className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg shadow hover:scale-105 transition">
              ចូលរៀនឥឡូវនេះ
            </button>
          </div>
          <Link
            to="/"
            className="absolute top-4 left-4 text-blue-600 hover:underline text-sm bg-white/80 px-3 py-1 rounded shadow"
          >
            ⬅ ត្រឡប់ទៅ Home
          </Link>
        </div>
      </div>
    </section>
  );
};

export default CourseDetail;
