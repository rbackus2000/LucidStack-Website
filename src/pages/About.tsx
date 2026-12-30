import { Button } from "@/components/ui/button";
import { Globe, Users, Star, Mail } from "lucide-react";

const About = () => {
  return (
    <div className="bg-lucid-dark min-h-screen">
      <div className="container-custom px-4 md:px-8 py-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8 animate-fade-in opacity-0">About LucidStack</h1>
          
          <div className="space-y-8">
            <section className="bg-lucid-gray/10 rounded-xl p-6 md:p-8 border border-lucid-gray/20 animate-fade-in opacity-0" style={{ animationDelay: "100ms" }}>
              <h2 className="text-2xl font-semibold text-white mb-4">About LucidStack.ai</h2>
              <p className="text-gray-300 mb-4">
                LucidStack.ai is a technology studio dedicated to building intelligent tools that empower creators, developers, and founders to bring ideas to life — faster and with less friction. We specialize in AI-assisted workflows that bridge the gap between imagination and execution, with a focus on practical automation, intuitive design, and scalable development solutions.
              </p>
            </section>
            
            <section className="bg-lucid-blue-100/5 rounded-xl p-6 md:p-8 border border-lucid-gray/20 animate-fade-in opacity-0" style={{ animationDelay: "200ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <Star className="text-blue-400 w-8 h-8" />
                <h2 className="text-2xl font-semibold text-white">Our Mission</h2>
              </div>
              <p className="text-gray-300">
                Our mission is simple: make building easier. Whether it's transforming a raw app idea into a structured development prompt or launching tools that accelerate prototyping, LucidStack.ai creates products that remove roadblocks and put momentum in the hands of makers.
              </p>
            </section>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-fade-in opacity-0" style={{ animationDelay: "300ms" }}>
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 flex flex-col">
                <div className="mb-4">
                  <Globe className="text-amber-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Global Impact</h3>
                <p className="text-gray-300">
                  Based in the U.S. and independently operated, we reach creators worldwide.
                </p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 flex flex-col">
                <div className="mb-4">
                  <Users className="text-blue-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">User-First Design</h3>
                <p className="text-gray-300">
                  We believe in transparency, user-first design, and putting your needs at the center.
                </p>
              </div>
              
              <div className="bg-white/5 rounded-xl p-6 border border-white/10 flex flex-col">
                <div className="mb-4">
                  <Star className="text-amber-400 w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">Innovation</h3>
                <p className="text-gray-300">
                  We're committed to pushing the limits of what's possible with AI — responsibly and creatively.
                </p>
              </div>
            </div>
            
            <section className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10 animate-fade-in opacity-0" style={{ animationDelay: "400ms" }}>
              <div className="flex items-center gap-3 mb-4">
                <Mail className="text-blue-400 w-8 h-8" />
                <h2 className="text-2xl font-semibold text-white">For Support</h2>
              </div>
              <p className="text-gray-300 mb-2">
                Email:
              </p>
              <p className="text-lucid-DEFAULT mb-4">support@lucidstack.ai</p>
            </section>
            
            <section className="bg-white/5 rounded-xl p-6 md:p-8 border border-white/10 animate-fade-in opacity-0" style={{ animationDelay: "500ms" }}>
              <h2 className="text-2xl font-semibold text-white mb-4 text-center">Vallaris, Renderyx, Backus Design Co. and Suds &amp; Surge are just the beginning.</h2>
              <p className="text-gray-300 mb-6 text-center">
                Stay tuned for more tools designed to turn your ideas into impact.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
