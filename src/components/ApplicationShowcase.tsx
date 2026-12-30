
import { apps } from "@/data/apps";
import AppCard from "./AppCard";

const ApplicationShowcase = () => {
  return (
    <section className="app-section bg-lucid-dark relative">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-40 right-0 w-96 h-96 bg-lucid-DEFAULT/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-lucid-DEFAULT/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container-custom relative z-10">
        <div className="text-center mb-16 animate-fade-in opacity-0">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Applications</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Each one is our own product or business, not client work. We design, build and own the whole system, with AI working inside it.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {apps.map((app, index) => (
            <AppCard key={app.id} app={app} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ApplicationShowcase;
