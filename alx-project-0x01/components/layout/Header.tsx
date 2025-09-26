import React from 'react'
import briefcase from '../../public/assets/icons/Linear/School/Case Minimalistic.svg'
import Image from 'next/image'

const Header = () => {
  return (
    <header className="w-full shadow-sm">
      {/* Top Banner */}
      <div className="bg-[#34967C] font-['Quicksand'] text-white text-sm py-2 flex justify-center items-center" >
         <Image className='max-w-24 max-h-24' src={briefcase} alt="" /> 
        <span>Overseas trip? Get the latest information on travel guides</span>
        <button className="ml-2 bg-black text-white text-xs px-3 py-1 rounded-full">
          More Info
        </button>
      </div>

      {/* Main Header */}
      <div className="flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <div className="text-2xl font-bold">al<span className="text-black">x</span></div>

        {/* Search Bar */}
        <div className="flex items-center border rounded-full shadow-sm overflow-hidden w-1/2">
          <input
            type="text"
            placeholder="Location"
            className="px-4 py-2 outline-none flex-1 border-r"
          />
          <input
            type="text"
            placeholder="Check in"
            className="px-4 py-2 outline-none border-r"
          />
          <input
            type="text"
            placeholder="Check out"
            className="px-4 py-2 outline-none border-r"
          />
          <input
            type="text"
            placeholder="People"
            className="px-4 py-2 outline-none border-r"
          />
          <button className="bg-yellow-400 p-3">
            <Search className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Auth Buttons */}
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-green-600 text-white rounded-full">
            Sign in
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-full">
            Sign up
          </button>
        </div>
      </div>

      {/* Category Nav */}
      <div className="flex justify-center gap-8 py-4 border-t text-gray-600 text-sm overflow-x-auto">
        {[
          "Rooms",
          "Mansion",
          "Countryside",
          "Villa",
          "Tropical",
          "New",
          "Amazing pool",
          "Beach house",
          "Island",
          "Camping",
          "Apartment",
          "House",
          "Lakefront",
          "Farm house",
          "Treehouse",
          "Cabins",
          "Castles",
          "Lakeside",
        ].map((category) => (
          <div
            key={category}
            className="flex flex-col items-center cursor-pointer hover:text-black"
          >
            <div className="w-6 h-6 mb-1 bg-gray-300 rounded"></div>
            {/* Placeholder for icons */}
            <span>{category}</span>
          </div>
        ))}
      </div>
    </header>
  );
  
}


export default Header;




