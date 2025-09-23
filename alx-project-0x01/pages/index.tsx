import { useState } from "react";
import Header from "@/components/layout/Header";
import UserModal from "@/components/common/UserModal";
import { UserData } from "@/interfaces";

const Home: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // For demo: start with no user (Add User flow)
  const [selectedUser] = useState<UserData | undefined>(undefined);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="flex flex-col h-screen">
      <Header />
      <main className="flex-grow flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-white">
            Welcome to our Application!
          </h1>
          <p className="mt-4 text-xl text-white">
            We're glad you're here. Explore and enjoy your experience.
          </p>
          {/* Button that triggers modal */}
          <button
            onClick={openModal}
            className="mt-6 px-6 py-3 bg-white text-blue-500 rounded-full font-semibold hover:bg-gray-200 transition"
          >
            Get Started
          </button>
        </div>
      </main>

      {/* UserModal integration */}
      <UserModal
      user={selectedUser || undefined}
     isOpen={isModalOpen}
      onClose={closeModal}
      onSubmit={(newUser) => {
  }}
/>

    </div>
  );
};

export default Home;


