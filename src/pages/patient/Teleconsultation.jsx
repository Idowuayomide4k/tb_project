import React, { useState } from "react";
import DoctorProfileCard from "../../components/DoctorProfileCard";
import ChatInterface from "../../components/ChatInterface";
import VideoCall from "../../components/VideoCall";

const MedicalChatApp = () => {
  const [currentView, setCurrentView] = useState("profile");

  const doctor = {
    name: "Dr. Kenny Adeola",
    specialty: "General Practitioner",
    rating: "4.4",
    reviews: "54 reviews",
  };

  const patient = { name: "John Doe" };
  const currentUserRole = "patient";

  return (
    <div className="w-full max-w-md mx-auto bg-white">
      {currentView === "profile" && (
        <div className="p-6">
          <DoctorProfileCard doctor={doctor} onStartChat={() => setCurrentView("chat")} />
        </div>
      )}

      {currentView === "chat" && (
        <ChatInterface
          doctor={doctor}
          patient={patient}
          currentUserRole={currentUserRole}
          onStartVideoCall={() => setCurrentView("video")}
          onBack={() => setCurrentView("profile")}
        />
      )}

      {currentView === "video" && (
        <VideoCall doctor={doctor} onEndCall={() => setCurrentView("chat")} />
      )}
    </div>
  );
};

export default MedicalChatApp;
