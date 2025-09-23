import React from "react";
import { UserModalProps } from "@/interfaces";

const UserModal: React.FC<UserModalProps> = ({ user, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div className="bg-white p-6 rounded-2xl shadow-xl w-full max-w-md relative">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
        >
          ✖
        </button>

        {user ? (
          <>
            {/* Show User Info */}
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-blue-600 text-white text-2xl font-bold rounded-full">
                {user.name.charAt(0)}
              </div>
              <h2 className="mt-4 text-2xl font-semibold">{user.name}</h2>
              <p className="text-gray-500">@{user.username}</p>
              <p className="text-sm text-gray-600">{user.email}</p>
            </div>
          </>
        ) : (
          <>
            {/* Add User Form */}
            <h2 className="text-2xl font-semibold mb-4">Add New User</h2>
            <form className="space-y-4">
              <input
                type="text"
                placeholder="Name"
                className="w-full border rounded-lg px-3 py-2"
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full border rounded-lg px-3 py-2"
              />
              <input
                type="text"
                placeholder="Username"
                className="w-full border rounded-lg px-3 py-2"
              />
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Save
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default UserModal;
