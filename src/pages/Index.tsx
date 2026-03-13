
import Hero from "@/components/Hero";
import FeatureSection from "@/components/FeatureSection";
import ApplicationShowcase from "@/components/ApplicationShowcase";
import CallToAction from "@/components/CallToAction";
import { 
  FlaskConical, 
  Shield, 
  Lock, 
  Wand2, 
  CloudSun, 
  RefreshCw 
} from "lucide-react";

const features = [
  {
    title: "AI-Powered Insights",
    description: "Our applications harness the latest advancements in artificial intelligence to deliver personalized experiences, predict user needs, and drive smarter decision-making.",
    icon: <FlaskConical className="w-6 h-6" color="#9b87f5" />
  },
  {
    title: "Seamless Integration",
    description: "Every LucidStack solution is designed to work fluidly across platforms—mobile, web, or cloud—ensuring a connected experience from start to finish.",
    icon: <Shield className="w-6 h-6" color="#1EAEDB" />
  },
  {
    title: "Data Privacy",
    description: "Privacy isn't optional. We implement enterprise-grade encryption and transparent data policies to protect your information every step of the way.",
    icon: <Lock className="w-6 h-6" color="#ea384c" />
  },
  {
    title: "Intuitive Design",
    description: "We make advanced technology feel effortless. Our user-first design approach ensures your experience is clean, fast, and actually enjoyable.",
    icon: <Wand2 className="w-6 h-6" color="#E5DEFF" />
  },
  {
    title: "Cloud-Native Infrastructure",
    description: "Your data goes where you go. With always-on cloud sync, your information stays up-to-date and secure—no matter the device.",
    icon: <CloudSun className="w-6 h-6" color="#33C3F0" />
  },
  {
    title: "Continuous Evolution",
    description: "LucidStack products don't sit still. We ship regular updates driven by real user feedback and a relentless drive to improve.",
    icon: <RefreshCw className="w-6 h-6" color="#7E69AB" />
  }
];

const Index = () => {
  return (
    <div>
      <Hero />
      <FeatureSection 
        title="Why Choose LucidStack?" 
        subtitle="We combine innovative technology with thoughtful design to create applications that enhance your digital life."
        features={features}
      />
      <div id="applications-showcase">
        <ApplicationShowcase />
      </div>
      <CallToAction />
    </div>
  );
};

export default Index;
