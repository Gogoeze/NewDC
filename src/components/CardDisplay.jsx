import React from "react";
import cardFrontImage from "../assets/bg-card-front.png";

const CardDisplay = ({ name, number, expiry, cvc }) => {
  return (
    <div className="absolute flex flex-col items-center gap-4 pt-36">
      {/* Front of Card */}
      <div className="w-80 h-44 rounded-lg text-white p-4 flex ml-[300px] flex-col justify-between shadow-lg bg-cover bg-center" 
      style={{ backgroundImage: `url(${cardFrontImage})` }}>
        <div className="flex gap-2">
          <div className="w-6 h-6 bg-white rounded-full"></div>
          <div className="w-3 h-3 border border-white mt-2 rounded-full"></div>
        </div>
        <div className="text-xl tracking-widest">{number || "0000 0000 0000 0000"}</div>
        <div className="flex justify-between text-sm uppercase">
          <span>{name || "Jane Appleseed"}</span>
          <span>{expiry || "00/00"}</span>
        </div>
      </div>

      {/* Back of Card */}
      <div className="w-80 h-44 rounded-lg bg-gray-200 ml-[400px] text-gray-800 shadow-lg relative mt-4">
        <div className="bg-black h-10 w-full mt-4"></div>
        <div className="absolute right-5 top-20 bg-gray-300 px-4 py-1 text-sm rounded">
    {cvc || "000"}
  </div>
      </div>
    </div>
  );
};

export default CardDisplay;