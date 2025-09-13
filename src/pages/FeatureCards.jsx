import React from "react";
import { FaStar, FaPlayCircle, FaUsers } from "react-icons/fa";

const features = [
  {
    title: "បង្កើនចំណេះដឹង និងជំនាញ",
    description:
      "រៀនបានច្រើនជាងសៀវភៅផ្ទាល់ តាមរយៈមេរៀន និង project ដែលជួយបង្កើនទំនុកចិត្ត និងជំនាញថ្មីៗ។",
    icon: <FaStar className="text-white text-3xl" />,
    bg: "bg-indigo-500",
  },
  {
    title: "អនុវត្តបានជាក់ស្តែង",
    description:
      "អាចអនុវត្តគំនិត និង project ពិតប្រាកដ ដែលជួយឱ្យយល់ដឹងល្អ និងអាចប្រើប្រាស់បានក្នុងជីវិត និងការងារ។",
    icon: <FaPlayCircle className="text-white text-3xl" />,
    bg: "bg-green-500",
  },
  {
    title: "ទំនាក់ទំនង និងការទទួលបានជំនួយ",
    description:
      "ទទួលបានការណែនាំពីគ្រូឯកទេស ឬសហសិស្ស បង្កើន networking និងការសហការដែលជួយដល់ការអភិវឌ្ឍខ្លួនឯង។",
    icon: <FaUsers className="text-white text-3xl" />,
    bg: "bg-pink-500",
  },
];

export default function FeatureCards() {
  return (
    <section className="py-20 pb-4">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-12">
          អត្ថប្រយោជន៍ដែលទទួលបាន
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="rounded-2xl border border-gray-200 shadow-md p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl cursor-pointer bg-transparent"
            >
              <div
                className={`w-16 h-16 flex items-center justify-center rounded-full mb-4 mx-auto ${feature.bg} transition-transform duration-300 hover:scale-125`}
              >
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
