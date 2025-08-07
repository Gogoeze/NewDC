// import React, { useState } from "react";

// const CardForm = ({ onSubmit }) => {
//   const [name, setName] = useState("");
//   const [number, setNumber] = useState("");
//   const [expiryMonth, setExpiryMonth] = useState("");
//   const [expiryYear, setExpiryYear] = useState("");
//   const [cvc, setCvc] = useState("");
//   const [errors, setErrors] = useState({});

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     let newErrors = {};

//     if (!/^\d{16}$/.test(number.replace(/\s+/g, ''))) {
//       newErrors.number = "Wrong format, numbers only";
//     }
//     if (!expiryMonth || !expiryYear) newErrors.expiry = "Can't be blank";
//     if (!cvc) newErrors.cvc = "Can't be blank";

//     setErrors(newErrors);

//     if (Object.keys(newErrors).length === 0) {
//       onSubmit();
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
//       <label className="text-xs tracking-wide">CARDHOLDER NAME</label>
//       <input 
//         type="text" 
//         className="border border-gray-300 p-2 rounded focus:outline-none focus:border-purple-600"
//         placeholder="e.g. Jane Appleseed"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//       />

//       <label className="text-xs tracking-wide">CARD NUMBER</label>
//       <input 
//         type="text" 
//         className={border p-2 rounded focus:outline-none ${errors.number ? 'border-red-500' : 'border-gray-300'}}
//         placeholder="e.g. 1234 5678 9123 0000"
//         value={number}
//         onChange={(e) => setNumber(e.target.value)}
//       />
//       {errors.number && <span className="text-red-500 text-xs">{errors.number}</span>}

//       <div className="flex gap-2">
//         <div className="flex flex-col w-1/2">
//           <label className="text-xs tracking-wide">EXP. DATE (MM/YY)</label>
//           <div className="flex gap-1">
//             <input 
//               type="text" 
//               className="border border-gray-300 p-2 rounded w-1/2"
//               placeholder="MM"
//               value={expiryMonth}
//               onChange={(e) => setExpiryMonth(e.target.value)}
//             />
//             <input 
//               type="text" 
//               className="border border-gray-300 p-2 rounded w-1/2"
//               placeholder="YY"
//               value={expiryYear}
//               onChange={(e) => setExpiryYear(e.target.value)}
//             />
//           </div>
//           {errors.expiry && <span className="text-red-500 text-xs">{errors.expiry}</span>}
//         </div>
//         <div className="flex flex-col w-1/2">
//           <label className="text-xs tracking-wide">CVC</label>
//           <input 
//             type="text" 
//             className={border p-2 rounded ${errors.cvc ? 'border-red-500' : 'border-gray-300'}}
//             placeholder="e.g. 123"
//             value={cvc}
//             onChange={(e) => setCvc(e.target.value)}
//           />
//           {errors.cvc && <span className="text-red-500 text-xs">{errors.cvc}</span>}
//         </div>
//       </div>

//       <button className="bg-purple-900 text-white py-2 rounded mt-3 hover:bg-purple-700 transition">Confirm</button>
//     </form>
//   );
// };

// export default CardForm;


import React, { useState } from "react";

const CardForm = ({ onSubmit }) => {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");
  const [expiryMonth, setExpiryMonth] = useState("");
  const [expiryYear, setExpiryYear] = useState("");
  const [cvc, setCvc] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};

    if (!/^\d{16}$/.test(number.replace(/\s+/g, ''))) {
      newErrors.number = "Wrong format, numbers only";
    }
    if (!expiryMonth || !expiryYear) newErrors.expiry = "Can't be blank";
    if (!cvc) newErrors.cvc = "Can't be blank";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      onSubmit({
        name,
        number,
        expiry: `${expiryMonth}/${expiryYear}`,
        cvc,
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-80">
      <label className="text-xs tracking-wide">CARDHOLDER NAME</label>
      <input 
        type="text" 
        className="border border-gray-300 p-2 rounded focus:outline-none focus:border-purple-600"
        placeholder="e.g. Jane Appleseed"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <label className="text-xs tracking-wide">CARD NUMBER</label>
      <input 
        type="text" 
        className={`border p-2 rounded ${errors.number ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="e.g. 1234 5678 9123 0000"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      {errors.number && <span className="text-red-500 text-xs">{errors.number}</span>}

      <div className="flex gap-2">
        <div className="flex flex-col w-1/2">
          <label className="text-xs tracking-wide">EXP. DATE (MM/YY)</label>
          <div className="flex gap-1">
            <input 
              type="text" 
              className="border border-gray-300 p-2 rounded w-1/2"
              placeholder="MM"
              value={expiryMonth}
              onChange={(e) => setExpiryMonth(e.target.value)}
            />
            <input 
              type="text" 
              className="border border-gray-300 p-2 rounded w-1/2"
              placeholder="YY"
              value={expiryYear}
              onChange={(e) => setExpiryYear(e.target.value)}
            />
          </div>
          {errors.expiry && <span className="text-red-500 text-xs">{errors.expiry}</span>}
        </div>

        <div className="flex flex-col w-1/2">
          <label className="text-xs tracking-wide">CVC</label>
          <input 
            type="text" 
            className={`border p-2 rounded ${errors.cvc ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. 123"
            value={cvc}
            onChange={(e) => setCvc(e.target.value)}
          />
          {errors.cvc && <span className="text-red-500 text-xs">{errors.cvc}</span>}
        </div>
      </div>

      <button className="bg-black text-white py-2 rounded mt-3 hover:bg-black/80 transition">Confirm</button>
    </form>
  );
};

export default CardForm;
