import React from "react";
import { ArrowLeft, Star } from "lucide-react";

const DoctorProfileCard = ({ doctor, onStartChat }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 w-[500px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-teal-100 flex items-center justify-center">
            <img
              src="/api/placeholder/64/64"
              alt={doctor.name}
              className="w-14 h-14 rounded-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 text-lg">{doctor.name}</h3>
            <p className="text-gray-500 text-sm">{doctor.specialty}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-green-500 text-green-500" />
              <span className="text-sm font-medium text-gray-700">{doctor.rating}</span>
              <span className="text-sm text-gray-500">({doctor.reviews})</span>
            </div>
          </div>
        </div>
        <button
          onClick={onStartChat}
          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 rotate-180" />
        </button>
      </div>
    </div>
  );
};

export default DoctorProfileCard;
