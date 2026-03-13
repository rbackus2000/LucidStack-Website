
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
              
              {/* Reddit */}
              <a 
                href="https://www.reddit.com/user/LucidStackai/" 
                className="text-gray-400 hover:text-lucid-DEFAULT transition-all duration-200 hover:scale-125"
                aria-label="Reddit"
                target="_blank"
                rel="noopener noreferrer"
              >
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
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
