import React, { useState } from "react";
import { ArrowLeft, Mic, MicOff, Video, VideoOff, Phone } from "lucide-react";

const VideoCall = ({ doctor, onEndCall }) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [callDuration] = useState("21:16 min");

  return (
    <div className="relative h-[500px] bg-gray-900">
      <img
        src="/api/placeholder/400/600"
        alt={doctor.name}
        className="w-full h-full object-cover"
      />

      <div className="absolute bottom-20 left-4 bg-black bg-opacity-50 rounded-lg px-3 py-2">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-white font-medium">{doctor.name}</span>
        </div>
        <span className="text-green-400 text-sm">{callDuration}</span>
      </div>

      <div className="absolute top-6 right-6 w-32 h-40 bg-gray-800 rounded-xl overflow-hidden border-2 border-white">
        <img
          src="/api/placeholder/128/160"
          alt="You"
          className="w-full h-full object-cover"
        />
        {isVideoOff && (
          <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
            <VideoOff className="w-8 h-8 text-gray-400" />
          </div>
        )}
      </div>

      <button
        onClick={onEndCall}
        className="absolute top-6 left-6 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center"
      >
        <ArrowLeft className="w-6 h-6 text-white" />
      </button>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-6">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            isMuted ? "bg-red-500" : "bg-gray-700"
          }`}
        >
          {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
        </button>

        <button
          onClick={() => setIsVideoOff(!isVideoOff)}
          className={`w-14 h-14 rounded-full flex items-center justify-center ${
            isVideoOff ? "bg-red-500" : "bg-gray-700"
          }`}
        >
          {isVideoOff ? <VideoOff className="w-6 h-6 text-white" /> : <Video className="w-6 h-6 text-white" />}
        </button>

        <button
          onClick={onEndCall}
          className="w-14 h-14 bg-red-500 rounded-full flex items-center justify-center"
        >
          <Phone className="w-6 h-6 text-white transform rotate-[135deg]" />
        </button>
      </div>
    </div>
  );
};

export default VideoCall;
