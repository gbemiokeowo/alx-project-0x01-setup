import React from "react";
import { UserProps } from "@/interfaces";

interface UserCardProps {
  props: UserProps;
}

const UserCard: React.FC<UserProps> = (props) => {
  return (
    <div className="bg-white shadow-md rounded-2xl p-6 w-full max-w-sm hover:shadow-lg transition-shadow">
      {/* User Info */}
      <div className="flex flex-col items-center text-center">
        {/* Avatar (just use initials for now) */}
        <div className="w-16 h-16 flex items-center justify-center bg-blue-500 text-white text-2xl font-bold rounded-full">
          {props.name.charAt(0)}
        </div>

        <h2 className="mt-4 text-xl font-semibold">{props.name}</h2>
        <p className="text-gray-500">@{props.username}</p>
        <p className="text-sm text-gray-600">{props.email}</p>
      </div>

      {/* Company Info */}
      <div className="mt-4 text-sm text-gray-700">
        <p>
          <span className="font-semibold">Company:</span> {props.company.name}
        </p>
        <p className="italic text-gray-500">"{props.company.catchPhrase}"</p>
      </div>

      {/* Website + Phone */}
      <div className="mt-4 flex justify-between text-sm text-blue-600">
        <a href={`http://${props.website}`} target="_blank" rel="noreferrer">
          {props.website}
        </a>
        <span>{props.phone}</span>
      </div>
    </div>
  );
};

export default UserCard;
