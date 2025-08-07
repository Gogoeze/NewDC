// import React, { useState } from "react";
// import CardDisplay from "./components/CardDisplay";
// import CardForm from "./components/CardForm";
// import ThankYou from "./components/ThankYou";

// function App() {
//   const [submitted, setSubmitted] = useState(false);
//   const [formData, setFormData] = useState({});

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-purple-700 to-blue-900 text-gray-900">
//       <div className="bg-white flex p-10 gap-12 rounded-xl shadow-xl">
//         <CardDisplay {...formData} />
//         {!submitted ? (
//           <CardForm 
//             onSubmit={() => setSubmitted(true)}
//           />
//         ) : (
//           <ThankYou onContinue={() => setSubmitted(false)} />
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;



import React, { useState } from "react";
import CardDisplay from "./components/CardDisplay";
import CardForm from "./components/CardForm";
import CardBack from "./components/CardBack";
import ThankYou from "./components/ThankYou";

function App() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({});

  const handleSubmit = (data) => {
    setCardData(data);         // Optional: Save form data
    setFormSubmitted(true);    // Switch to Thank You screen
  };

  const handleContinue = () => {
    setFormSubmitted(false);   // Go back to form if needed
    setCardData(null);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen">
      <aside
        style={{ backgroundImage: "url('src/assets/aside-bg.jpeg')" }}
        className="relative bg-cover bg-center w-full md:w-1/3 p-8"
      >
        <CardDisplay className="" type="front" {...formData} />
  </aside>

  <div className="bg-white w-full md:w-2/3 flex items-center justify-center p-8">
    {/* Show form only when not submitted */}
    {!submitted ? (
      <CardForm
            onSubmit={(data) => {
              setFormData(data);
              setSubmitted(true); // ⬅️ This triggers the ThankYou page
            }}
          />
        ) : (
          <ThankYou onContinue={() => setSubmitted(false)} />
    // ) : (
    //   <div className="text-center">
    //     <h1 className="text-2xl font-bold">Thank you!</h1>
    //     <p className="text-gray-600">Your card details have been submitted successfully.</p>
    //   </div>
    )}
  </div>
</div>
  );
}

export default App;
