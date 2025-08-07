
import React, { useState } from "react";
import CardDisplay from "./components/CardDisplay";
import CardForm from "./components/CardForm";
import CardBack from "./components/CardBack";
import ThankYou from "./components/ThankYou";

// import cardAsideImage from "public/assets/aside-bg.jpeg";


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
  style={{ backgroundImage: "url('/assets/aside-bg.jpeg')" }}
        className="relative bg-cover bg-center w-full md:w-1/3 p-8"
      >
        <div className="ml-48">
        <CardDisplay className="" type="front" {...formData} />
        <CardBack className="" type="back" {...formData} />
        </div>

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
