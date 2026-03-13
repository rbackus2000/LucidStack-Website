
import { cn } from "@/lib/utils";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

interface FeatureSectionProps {
  title: string;
  subtitle: string;
  features: Feature[];
}

const FeatureSection = ({ title, subtitle, features }: FeatureSectionProps) => {
  return (
    <section className="app-section bg-lucid-dark">
      <div className="container-custom">
        <div className="text-center mb-16 animate-fade-in opacity-0">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">{title}</h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">{subtitle}</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={cn(
                "bg-lucid-gray/10 rounded-xl p-6 border border-lucid-gray/20 animate-fade-in opacity-0",
              )}
              style={{ animationDelay: `${(index + 1) * 100}ms` }}
            >
              <div className="bg-lucid-dark/40 w-12 h-12 rounded-lg flex items-center justify-center mb-4 shadow-inner">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureSection;
