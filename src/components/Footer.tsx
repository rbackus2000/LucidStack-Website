
import { Link } from "react-router-dom";
import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-lucid-dark border-t border-lucid-gray/20 py-10">
      <div className="container-custom px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-4">
          <div className="flex flex-col items-center -mt-20">
            <img 
              src="/lovable-uploads/46c86d25-c7db-4805-8a5f-0525e4427a6c.png" 
              alt="LucidStack Logo" 
              className="h-56 w-auto mb-0" 
            />
            <p className="text-gray-400 text-sm text-center -mt-12">
              Empowering innovation through intelligent technology solutions.
            </p>
          </div>
          
          <div className="md:pl-8">
            <h3 className="text-white font-medium mb-4">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  Our Applications
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-4">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/privacy" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/opt-out" className="text-gray-400 hover:text-lucid-DEFAULT text-sm transition-colors hover:translate-x-1 inline-block transition-transform">
                  Opt Out
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-medium mb-6">Connect</h3>
            <div className="flex space-x-6">
              {/* X (formerly Twitter) */}
              <a 
                href="https://x.com/JLucidstack" 
                className="text-gray-400 hover:text-lucid-DEFAULT transition-all duration-200 hover:scale-125"
                aria-label="X (formerly Twitter)"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-lucid-gray/20">
          <p className="text-gray-400 text-sm text-center">
            &copy; {new Date().getFullYear()} LucidStack. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
