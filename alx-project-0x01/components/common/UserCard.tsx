import React from "react";
import { UserProps } from "@/interfaces";

interface UserCardProps {
  user: UserProps;
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-sm hover:shadow-lg transition-shadow">
      {/* User Info */}
      <div className="flex flex-col items-center text-center">
        {/* Avatar (just use initials for now) */}
        <div className="w-16 h-16 flex items-center justify-center bg-blue-500 text-white text-2xl font-bold rounded-full">
          {user.name.charAt(0)}
        </div>

        <h2 className="mt-4 text-xl font-semibold">{user.name}</h2>
        <p className="text-gray-500">@{user.username}</p>
        <p className="text-sm text-gray-600">{user.email}</p>
      </div>

      {/* Company Info */}
      <div className="mt-4 text-sm text-gray-700">
        <p>
          <span className="font-semibold">Company:</span> {user.company.name}
        </p>
        <p className="italic text-gray-500">"{user.company.catchPhrase}"</p>
      </div>

      {/* Website + Phone */}
      <div className="mt-4 flex justify-between text-sm text-blue-600">
        <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
          {user.website}
        </a>
        <span>{user.phone}</span>
      </div>
    </div>
  );
};

export default UserCard;
