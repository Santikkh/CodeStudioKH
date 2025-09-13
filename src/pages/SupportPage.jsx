import React from 'react';
import img from '../assets/img/QR.JPG'; // ដាក់ផ្លូវរបស់រូបភាព Logo របស់អ្នក
import logo from '../assets/logo.svg'; // ដាក់ផ្លូវរបស់រូបភាព QR code របស់អ្នក
const SupportPage = () => {
  return (
    <div className=" min-h-screen p-8 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-lg p-8 max-w-5xl w-full flex flex-col md:flex-row gap-8 border border-gray-300">
        {/* Left Section */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <img
              src={logo} // ដាក់ Logo របស់អ្នក
              alt="Logo"
              className="w-12 h-12 border border-gray-300 rounded-full "
            />
            <h2 className="text-2xl font-bold text-gray-800">
              ការគាំទ្រគម្រោង
            </h2>
          </div>

          <p className="text-gray-600 mb-4 leading-relaxed">
            ជួយឲ្យមនុស្សកម្ពុជាផ្តល់ឱកាសរៀនបច្ចេកវិទ្យាថ្មីៗ ជាភាសាខ្មែរ។
            ការគាំទ្ររបស់អ្នកនឹងជួយឲ្យយើងបន្តចែកចាយចំណេះដឹងដោយឥតគិតថ្លៃ
            និងបង្កើតមាតិកាថ្មីៗសម្រាប់សិស្ស។
          </p>

          <h3 className="text-lg font-semibold mb-2">✨ គោលបំណង</h3>
          <ul className="list-disc list-inside text-gray-600 space-y-1 mb-6">
            <li>ចែករំលែកចំណេះដឹងបច្ចេកវិទ្យាដល់សិស្សខ្មែរ</li>
            <li>បង្កើតមាតិកាផ្ទាល់ខ្លួនជាភាសាខ្មែរ</li>
            <li>
              ផ្ដល់ឱកាសសិក្សា{' '}
              <a
                href="https://www.codekhmerlearning.com"
                className="text-blue-600 underline"
              >
                url
              </a>
            </li>
            <li>ជួយបណ្តុះបណ្តាលជំនាន់ថ្មីក្នុងវិស័យបច្ចេកវិទ្យា</li>
          </ul>

          <div className="flex gap-4">
            <button className="px-6 py-3 bg-gray-800 text-white rounded-lg hover:bg-gray-900 transition">
              ទាក់ទងផ្ទាល់
            </button>
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              ចូលរួមគាំទ្រ
            </button>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex-1 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold mb-4">
            ✨ ស្កេនទីនេះដើម្បីបរិច្ចាគទៅកាន់៖ Khtis Santtik
          </h3>
          <div className="bg-white p-4 rounded-xl shadow-md">
            <img
              src={img} // ដាក់ QR code របស់អ្នក
              alt="QR Code"
              className="w-64 h-64 object-contain"
            />
          </div>
          <p className="text-gray-500 mt-2">(KHTIS SANTIK)</p>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
