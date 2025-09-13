import React from "react";
import { useNavigate } from "react-router-dom";

const CourseCard = (props) => {
  const { id, title, instructor, price, language, tags, image } = props;
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-xl flex flex-col">
      <div className="h-40 bg-gray-200">
        <img
          src={image}
          alt="course"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <div className="flex gap-1 flex-wrap">
            {tags?.map((tag, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-600 text-xs font-medium px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="text-sm font-semibold text-green-600">${price}</span>
        </div>
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <p className="text-gray-600 text-sm mt-2 flex-1">{instructor}</p>
        <button
          onClick={() => navigate(`/courses/${id}`)}
          className="mt-4 w-full bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-sm font-medium py-2 rounded-lg shadow-md hover:shadow-lg hover:scale-105 transition-all duration-300 ease-out cursor-pointer"
        >
          ព័ត៏មានលម្អិត
        </button>
      </div>
    </div>
  );
};

export default CourseCard;
