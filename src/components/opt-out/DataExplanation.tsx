
const DataExplanation = () => {
  return (
    <div className="md:col-span-2 space-y-6">
      <div className="bg-lucid-gray/10 rounded-xl p-6 md:p-8 border border-lucid-gray/20">
        <h2 className="text-xl font-semibold text-white mb-4">Control Your Data</h2>
        <p className="text-gray-300 mb-4">
          We respect your privacy and your right to control how your data is used. This page allows you to opt out of certain data processing activities that LucidStack performs.
        </p>
        <p className="text-gray-300">
          Please note that some data processing is necessary for the basic functionality of our services. Opting out of all data processing may limit your ability to use certain features of our applications.
        </p>
      </div>
      
      <div className="bg-lucid-gray/10 rounded-xl p-6 md:p-8 border border-lucid-gray/20">
        <h2 className="text-xl font-semibold text-white mb-4">Data Processing Activities</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-medium text-white mb-2">Marketing Communications</h3>
            <p className="text-gray-300">
              We use your data to send you information about our products, services, and promotions. Opting out means you will no longer receive marketing emails, push notifications, or other promotional messages.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-white mb-2">Analytics and Improvements</h3>
            <p className="text-gray-300">
              We analyze how users interact with our applications to improve user experience and develop new features. Opting out means your usage data will not be included in our analytics.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-white mb-2">Personalization</h3>
            <p className="text-gray-300">
              We use your data to personalize your experience with our applications. Opting out means you will receive a more generic experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataExplanation;
