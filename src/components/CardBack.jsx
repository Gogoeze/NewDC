import React from "react";

const CardDisplay = ({ name, number, expiry, cvc }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Back of Card */}
      <div className="w-80 h-44 rounded-lg bg-gray-200 text-gray-800 shadow-lg relative">
        <div className="bg-black h-10 w-full mt-4"></div>
        <div className="absolute right-5 top-20 bg-gray-300 px-3 py-1 text-sm rounded">
          {cvc || "000"}
        </div>
      </div>
    </div>
  );
};

export default CardDisplay;