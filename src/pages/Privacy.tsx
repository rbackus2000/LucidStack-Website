
const Privacy = () => {
  return (
    <div className="bg-lucid-dark min-h-screen">
      <div className="container-custom px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 animate-fade-in opacity-0">Privacy Policy</h1>
          
          <div className="bg-lucid-gray/10 rounded-xl p-6 md:p-8 border border-lucid-gray/20 space-y-6 animate-fade-in opacity-0" style={{ animationDelay: "100ms" }}>
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Last Updated: May 5, 2025</h2>
              <p className="text-gray-300">
                This Privacy Policy describes how LucidStack ("we", "us", or "our") collects, uses, and shares your personal information when you use our applications, websites, or other services (collectively, the "Services").
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Information We Collect</h2>
              <p className="text-gray-300 mb-3">
                We collect several types of information from and about users of our application, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>Personal information such as name and email address when you create an account</li>
                <li>Voice recordings when you use our voice-to-app feature</li>
                <li>Information about your app ideas and concepts</li>
                <li>Technical data including device information and usage statistics</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">How We Use Your Information</h2>
              <p className="text-gray-300 mb-3">
                We use the information we collect to:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>Provide, maintain, and improve our services</li>
                <li>Process and transform your ideas into functional applications</li>
                <li>Personalize your experience and deliver content relevant to your interests</li>
                <li>Communicate with you about updates, support, and new features</li>
                <li>Analyze usage patterns to enhance our platform</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Data Security</h2>
              <p className="text-gray-300">
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Third-Party Services</h2>
              <p className="text-gray-300">
                Our application may integrate with or use third-party services. These third parties have their own privacy policies addressing how they use such information.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Your Rights</h2>
              <p className="text-gray-300 mb-3">
                Depending on your location, you may have certain rights regarding your personal data, including:
              </p>
              <ul className="list-disc pl-6 space-y-2 text-gray-300">
                <li>The right to access your data</li>
                <li>The right to correct inaccurate data</li>
                <li>The right to delete your data</li>
                <li>The right to restrict processing</li>
                <li>The right to data portability</li>
              </ul>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Changes to This Policy</h2>
              <p className="text-gray-300">
                We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
              </p>
            </section>
            
            <section>
              <h2 className="text-xl font-semibold text-white mb-3">Contact Us</h2>
              <p className="text-gray-300">
                If you have any questions about this Privacy Policy, please contact us at:
              </p>
              <p className="text-lucid-DEFAULT mt-2">support@lucidstack.ai</p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
