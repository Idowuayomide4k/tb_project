import React, { useState, useRef, useEffect } from "react";
import { Phone, Video, Mic, Send, Paperclip, ArrowLeft, X } from "lucide-react";



// ✅ WhatsApp-style voice note player
function VoiceNotePlayer({ audioUrl }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState("0:00");
  const audioRef = useRef(new Audio(audioUrl));

  useEffect(() => {
    const audio = audioRef.current;

    const updateTime = () => {
      setProgress((audio.currentTime / audio.duration) * 100 || 0);
    };

    const setAudioDuration = () => {
      if (!isNaN(audio.duration)) {
        const mins = Math.floor(audio.duration / 60);
        const secs = Math.floor(audio.duration % 60)
          .toString()
          .padStart(2, "0");
        setDuration(`${mins}:${secs}`);
      }
    };

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioDuration);
    audio.addEventListener("ended", () => {
      setIsPlaying(false);
      setProgress(0);
    });

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioDuration);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="flex items-center gap-2 w-56">
      <button
        onClick={togglePlay}
        className="p-2 rounded-full bg-green-500 text-white"
      >
        {isPlaying ? "⏸️" : "▶️"}
      </button>
      <div className="flex-1 h-1 bg-gray-300 rounded">
        <div
          className="h-1 bg-green-500 rounded"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="text-xs text-gray-600">{duration}</span>
    </div>
  );
}

// ✅ Message bubble component
function ChatMessage({ type, text, fileUrl, isDoctor, timestamp, onImageClick }) {
  return (
    <div className={`flex ${isDoctor ? "justify-start" : "justify-end"} mb-4`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
          isDoctor ? "bg-gray-100 text-gray-800" : "bg-green-500 text-white"
        }`}
      >
        {type === "text" && <p className="text-sm">{text}</p>}
        {type === "image" && (
          <img
            src={fileUrl}
            alt="uploaded"
            className="rounded-lg max-w-[200px] cursor-pointer"
            onClick={() => onImageClick(fileUrl)}
          />
        )}
        {type === "audio" && <VoiceNotePlayer audioUrl={fileUrl} />}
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
}

// ✅ Main Chat Interface
const ChatInterface = ({
  doctor,
  patient,
  onStartVideoCall,
  onBack,
  currentUserRole = "patient",
}) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [isTyping, setIsTyping] = useState(false);

  // Upload states
  const fileInputRef = useRef(null);

  // Voice note states
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // Image modal state
  const [previewImage, setPreviewImage] = useState(null);

  const messagesEndRef = useRef(null);
  const isCurrentUserDoctor = currentUserRole === "doctor";
  const otherParty = isCurrentUserDoctor ? patient : doctor;

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // ✅ Handle sending text message
  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        type: "text",
        text: message,
        isDoctor: isCurrentUserDoctor,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages([...messages, newMessage]);
      setMessage("");
    }
  };

  // ✅ Handle file upload (with preview support)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const fileUrl = URL.createObjectURL(file);

      let fileType = "file";
      if (file.type.startsWith("image/")) {
        fileType = "image";
      } else if (file.type.startsWith("audio/")) {
        fileType = "audio";
      } else if (file.type.startsWith("video/")) {
        fileType = "video";
      }

      const newMessage = {
        id: messages.length + 1,
        type: fileType,
        fileUrl,
        fileName: file.name,
        isDoctor: isCurrentUserDoctor,
        timestamp: new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
        }),
      };
      setMessages([...messages, newMessage]);
    }
  };

  // ✅ Handle voice note recording
  const handleVoiceNote = async () => {
    if (!isRecording) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const mediaRecorder = new MediaRecorder(stream);
        mediaRecorderRef.current = mediaRecorder;
        audioChunksRef.current = [];

        mediaRecorder.ondataavailable = (event) => {
          if (event.data.size > 0) {
            audioChunksRef.current.push(event.data);
          }
        };

        mediaRecorder.onstop = () => {
          const audioBlob = new Blob(audioChunksRef.current, {
            type: "audio/webm",
          });
          const audioUrl = URL.createObjectURL(audioBlob);

          const newMessage = {
            id: messages.length + 1,
            type: "audio",
            fileUrl: audioUrl,
            isDoctor: isCurrentUserDoctor,
            timestamp: new Date().toLocaleTimeString("en-US", {
              hour12: false,
              hour: "2-digit",
              minute: "2-digit",
            }),
          };
          setMessages((prev) => [...prev, newMessage]);
        };

        mediaRecorder.start();
        setIsRecording(true);
      } catch (err) {
        console.error("Mic access denied:", err);
      }
    } else {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  return (
    <div className="flex flex-col h-[600px] max-w-md mx-auto bg-gray-50 rounded-lg shadow-md">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <img
              src="/api/placeholder/40/40"
              alt={otherParty?.name}
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-900">{otherParty?.name}</h3>
              <p className="text-sm text-green-500">Online</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Phone className="w-5 h-5 text-gray-600" />
            </button>
            <button
              onClick={onStartVideoCall}
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <Video className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        {messages.map((msg) => (
          <ChatMessage key={msg.id} {...msg} onImageClick={setPreviewImage} />
        ))}
        {isTyping && (
          <div className="flex justify-start mb-4">
            <div className="bg-gray-100 rounded-2xl px-4 py-2">
              <p className="text-xs text-gray-500 mt-1">
                {otherParty?.name} is typing...
              </p>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white border-t border-gray-200 p-4 flex items-center gap-2">
        {/* File Upload */}
        <button
          onClick={() => fileInputRef.current.click()}
          className="p-2 hover:bg-gray-100 rounded-full"
        >
          <Paperclip className="w-5 h-5 text-gray-600" />
        </button>
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          onChange={handleFileUpload}
        />

        {/* Text Input */}
        <input
          type="text"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Write a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500"
        />

        {/* Voice Note */}
        <button
          onClick={handleVoiceNote}
          className={`p-2 rounded-full ${
            isRecording ? "bg-red-500 text-white" : "hover:bg-gray-100"
          }`}
        >
          <Mic className="w-5 h-5" />
        </button>

        {/* Send */}
        <button
          onClick={handleSendMessage}
          className="p-2 bg-green-500 hover:bg-green-600 rounded-full text-white"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>

      {/* Fullscreen Image Modal */}
      {previewImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
          <button
            onClick={() => setPreviewImage(null)}
            className="absolute top-4 right-4 text-white bg-gray-800 p-2 rounded-full"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={previewImage}
            alt="Preview"
            className="max-h-[90%] max-w-[90%] rounded-lg"
          />
        </div>
      )}
    </div>
  );
};

export default ChatInterface;
