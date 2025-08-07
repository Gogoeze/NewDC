import React from "react";

const ThankYou = ({ onContinue }) => {
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-12 h-12 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 flex items-center justify-center text-white text-2xl">✓</div>
      <h2 className="text-xl font-bold">THANK YOU!</h2>
      <p className="text-gray-500">We've added your card details</p>
      <button 
        className="bg-purple-900 text-white py-2 px-28 rounded mt-3 hover:bg-purple-700 transition"
        onClick={onContinue}
      >
        Continue
      </button>
    </div>
  );
};

export default ThankYou;