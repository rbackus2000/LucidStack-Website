
import { Button } from "@/components/ui/button";

const Hero = () => {
  const scrollToApplications = () => {
    const applicationsSection = document.getElementById('applications-showcase');
    if (applicationsSection) {
      applicationsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-lucid-dark relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-lucid-DEFAULT/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-lucid-DEFAULT/10 rounded-full blur-3xl"></div>
      </div>
      
      {/* Hero content */}
      <div className="container-custom relative z-10 px-4 md:px-8 py-20 md:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8 animate-fade-in opacity-0">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Intelligent Solutions for the <span className="text-lucid-DEFAULT">Digital Age</span>
            </h1>
            <p className="text-xl text-gray-300">
              LucidStack designs, builds and owns complete software systems with AI embedded in each one. Every application here is our own.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button 
                size="lg" 
                className="px-8 py-6 text-base"
                onClick={scrollToApplications}
              >
                Explore Our Apps
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="px-8 py-6 text-base"
                onClick={() => window.location.href = '/about'}
              >
                Learn More
              </Button>
            </div>
          </div>
          
          <div className="relative animate-fade-in opacity-0 flex justify-start -mt-8" style={{ animationDelay: "200ms" }}>
            <img 
              src="/lovable-uploads/46c86d25-c7db-4805-8a5f-0525e4427a6c.png" 
              alt="LucidStack Logo" 
              className="w-full h-auto max-w-[150%]" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
