
import { useState } from "react";
import OptOutForm from "@/components/opt-out/OptOutForm";
import OptOutConfirmation from "@/components/opt-out/OptOutConfirmation";
import DataExplanation from "@/components/opt-out/DataExplanation";

const OptOut = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const handleSubmitSuccess = (email: string) => {
    setSubmittedEmail(email);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
  };

  return (
    <div className="bg-lucid-dark min-h-screen">
      <div className="container-custom px-4 md:px-8 py-16">
        {submitted ? (
          <OptOutConfirmation email={submittedEmail} onReset={handleReset} />
        ) : (
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 animate-fade-in opacity-0">Opt-Out Preferences</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="animate-fade-in opacity-0" style={{ animationDelay: "100ms" }}>
                <DataExplanation />
              </div>
              
              <div className="animate-fade-in opacity-0" style={{ animationDelay: "200ms" }}>
                <OptOutForm onSubmitSuccess={handleSubmitSuccess} />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OptOut;
