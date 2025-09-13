// src/pages/Contact.jsx
import React from "react";
import { FaFacebookF, FaTelegramPlane, FaLinkedinIn, FaYoutube } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="min-h-screen bg-gray-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-800 mb-4">
            ទំនាក់ទំនង
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            សូមទាក់ទងមកកាន់យើងប្រសិនបើអ្នកមានសំណួរ ការសហការងារ ឬការផ្ដល់យោបល់។
          </p>
        </div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              ព័ត៌មានទំនាក់ទំនង
            </h2>
            <p className="text-gray-600">
              យើងមានមន្ទីរនៅទីក្រុងភ្នំពេញ។ អ្នកអាចមកលេង ឬទំនាក់ទំនងតាមអ៊ីមែល
              និងទូរស័ព្ទបានគ្រប់ពេល។
            </p>
            <ul className="space-y-4">
              <li className="flex gap-3 items-center">
                <span className="h-10 w-10 flex items-center justify-center rounded-full bg-sky-100 text-sky-600 font-bold">
                  📍
                </span>
                <p className="text-gray-700">ផ្លូវលេខ 123, ភ្នំពេញ, កម្ពុជា</p>
              </li>
              <li className="flex gap-3 items-center">
                <span className="h-10 w-10 flex items-center justify-center rounded-full bg-sky-100 text-sky-600 font-bold">
                  📞
                </span>
                <p className="text-gray-700">(+855) 12 345 678</p>
              </li>
              <li className="flex gap-3 items-center">
                <span className="h-10 w-10 flex items-center justify-center rounded-full bg-sky-100 text-sky-600 font-bold">
                  ✉️
                </span>
                <p className="text-gray-700">info@clearning.com</p>
              </li>
            </ul>

            {/* Social Links */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-3">បណ្តាញសង្គម</h3>
              <div className="flex gap-4">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-600 text-white hover:bg-blue-700 transition"
                >
                  <FaFacebookF size={18} />
                </a>
                <a
                  href="https://t.me/username"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-sky-500 text-white hover:bg-sky-600 transition"
                >
                  <FaTelegramPlane size={18} />
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-800 text-white hover:bg-blue-900 transition"
                >
                  <FaLinkedinIn size={18} />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="h-10 w-10 flex items-center justify-center rounded-full bg-red-600 text-white hover:bg-red-700 transition"
                >
                  <FaYoutube size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white shadow-lg rounded-2xl p-8">
            <h2 className="text-xl font-bold mb-6">ផ្ញើសារមកយើង</h2>
            <form className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  ឈ្មោះ
                </label>
                <input
                  type="text"
                  placeholder="បញ្ចូលឈ្មោះ..."
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 px-3 shadow-inner 
                             focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  អ៊ីមែល
                </label>
                <input
                  type="email"
                  placeholder="example@email.com"
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 px-3 shadow-inner 
                             focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  សារ
                </label>
                <textarea
                  rows="4"
                  placeholder="សរសេរសាររបស់អ្នក..."
                  className="w-full rounded-lg border border-gray-200 bg-gray-50 py-2.5 px-3 shadow-inner 
                             focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-sky-600 text-white font-medium py-2.5 rounded-lg hover:bg-sky-700 transition-colors"
              >
                ផ្ញើសារ
              </button>
            </form>
          </div>
        </div>

        {/* Map */}
        {/* <div className="mt-16 rounded-2xl overflow-hidden shadow-lg">
          <iframe
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3903.707864070991!2d104.91698121533508!3d11.556373047068048!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x310951e1f5e58d5f%3A0x7c28c1f30bfb7f91!2sPhnom%20Penh%2C%20Cambodia!5e0!3m2!1sen!2skh!4v1632891234567!5m2!1sen!2skh"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div> */}
      </div>
    </section>
  );
}
