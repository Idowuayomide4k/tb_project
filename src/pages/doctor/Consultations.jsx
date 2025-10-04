import { useState } from "react";
import DoctorProfileCard from "../../components/DoctorProfileCard";
import ChatInterface from "../../components/ChatInterface";
import VideoCall from "../../components/VideoCall";

export default function DoctorDashboard() {
  const [currentView, setCurrentView] = useState("profile"); // profile | chat | video
  const [selectedPatient, setSelectedPatient] = useState(null);

  const doctorData = {
    name: "Dr. Kenny Adeola",
    specialty: "General Practitioner",
    rating: "4.4",
    reviews: "54 reviews",
    image: "/api/placeholder/64/64",
  };

  const patientData = {
    name: "John Doe",
    condition: "Fever and Cough",
    image: "/api/placeholder/64/64",
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white min-h-screen">
      {currentView === "profile" && (
        <div className="p-6">
          {/* Show patient card(s) */}
          <DoctorProfileCard
            doctor={patientData} // ✅ pass patient as "doctor" because card expects "doctor"
            onStartChat={() => {
              setSelectedPatient(patientData);
              setCurrentView("chat");
            }}
          />
        </div>
      )}

      {currentView === "chat" && (
        <ChatInterface
          doctor={doctorData}
          patient={selectedPatient}
          currentUserRole="doctor"
          onStartVideoCall={() => setCurrentView("video")}
          onBack={() => setCurrentView("profile")}
        />
      )}

      {currentView === "video" && (
        <VideoCall
          doctor={selectedPatient}
          onEndCall={() => setCurrentView("chat")}
        />
      )}
    </div>
  );
}
