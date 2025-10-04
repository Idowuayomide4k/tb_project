import React from "react";

const ChatMessage = ({ text, type = "text", fileUrl, fileName, isDoctor, timestamp, onImageClick }) => {
  return (
    <div className={`flex ${isDoctor ? "justify-start" : "justify-end"} mb-4`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
          isDoctor ? "bg-gray-100 text-gray-800" : "bg-green-500 text-white"
        }`}
      >
        {/* Render based on type */}
        {type === "text" && <p className="text-sm">{text}</p>}
        {type === "image" && (
          <img
            src={fileUrl}
            alt={fileName}
            className="rounded-lg max-w-[200px] cursor-pointer"
            onClick={() => onImageClick(fileUrl)}
          />
        )}
        {type === "audio" && <audio controls src={fileUrl} className="mt-1 w-full" />}
        {type === "video" && <video controls src={fileUrl} className="rounded-lg max-w-[200px]" />}
        {type === "file" && (
          <a href={fileUrl} download={fileName} className="underline text-blue-600">
            📎 {fileName}
          </a>
        )}

        {timestamp && (
          <p
            className={`text-xs mt-1 ${
              isDoctor ? "text-gray-500" : "text-green-100"
            }`}
          >
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
