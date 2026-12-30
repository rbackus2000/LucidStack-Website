
import { useNavigate } from "react-router-dom";

const CallToAction = () => {
  const navigate = useNavigate();

  return (
    <section className="app-section bg-gradient-to-br from-lucid-dark to-lucid-dark/80">
      <div className="container-custom">
        <div className="bg-lucid-gray/10 rounded-2xl p-8 md:p-12 border border-lucid-gray/20 relative overflow-hidden">
          {/* Background decorative elements */}
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-lucid-DEFAULT/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-16 -left-16 w-64 h-64 bg-lucid-DEFAULT/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 text-center max-w-3xl mx-auto animate-fade-in opacity-0">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ready to experience the future?</h2>
            <p className="text-xl text-gray-300">
              Explore the systems we have built for ourselves and our customers, and see AI doing real work inside each one.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
