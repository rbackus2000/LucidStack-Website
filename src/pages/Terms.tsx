
const Terms = () => {
  return (
    <div className="bg-lucid-dark min-h-screen">
      <div className="container-custom px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 animate-fade-in opacity-0">Terms of Service</h1>
          
          <div className="bg-lucid-gray/10 rounded-xl p-6 md:p-8 border border-lucid-gray/20 space-y-6 animate-fade-in opacity-0" style={{ animationDelay: "100ms" }}>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Last Updated: May 2, 2025</h2>
              <p className="text-gray-300">
                Please read these Terms of Service ("Terms") carefully before using the LucidStack.Ai application operated by LucidStack.Ai.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Acceptance of Terms</h2>
              <p className="text-gray-300">
                By accessing or using our application, you agree to be bound by these Terms. If you disagree with any part of the terms, you may not access our application.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Use of Services</h2>
              <p className="text-gray-300 mb-3">
                Our services allow you to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>Create accounts to access the platform</li>
                <li>Submit app ideas through voice or text</li>
                <li>Receive AI-generated app designs and functionalities</li>
                <li>Modify and improve these designs</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">User Accounts</h2>
              <p className="text-gray-300">
                When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our service.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Intellectual Property</h2>
              <p className="text-gray-300">
                You retain ownership of the ideas you submit to our platform. However, you grant us a license to use, modify, and transform these ideas into app designs as part of our service. The technologies, algorithms, and systems used by LucidStack.Ai remain our exclusive property.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Limitation of Liability</h2>
              <p className="text-gray-300">
                In no event shall LucidStack.Ai, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our service.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Changes to Terms</h2>
              <p className="text-gray-300">
                We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will provide notice of changes by posting the updated Terms on this page and updating the "Last Updated" date.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Governing Law</h2>
              <p className="text-gray-300">
                These Terms shall be governed by and construed in accordance with the laws of the jurisdiction in which LucidStack.Ai is established, without regard to its conflict of law provisions.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Contact Us</h2>
              <p className="text-gray-300">
                If you have any questions about these Terms of Service, please contact us at:
              </p>
              <p className="text-lucid-DEFAULT mt-2">support@lucidstack.ai</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
