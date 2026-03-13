
import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-lucid-dark sticky top-0 z-50 border-b border-lucid-gray/20">
      <div className="container-custom px-4 md:px-8 mx-auto">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <span className="font-inter text-lucid-DEFAULT text-2xl font-bold tracking-tight">
                LucidStack
              </span>
            </Link>
          </div>
          
          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-6">
            <NavLink to="/">Home</NavLink>
            <NavLink to="/about">About</NavLink>
            <NavLink to="/privacy">Privacy</NavLink>
            <NavLink to="/terms">Terms</NavLink>
            <NavLink to="/opt-out">Opt-Out</NavLink>
            <NavLink to="/contact">Contact Us</NavLink>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                </svg>
              )}
            </button>
          </div>
        </div>
        
        {/* Mobile menu */}
        <div className={cn(
          "md:hidden transition-all duration-300 ease-in-out overflow-hidden", 
          isMenuOpen ? "max-h-60 py-4" : "max-h-0"
        )}>
          <div className="flex flex-col space-y-3 pb-3">
            <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>Home</MobileNavLink>
            <MobileNavLink to="/about" onClick={() => setIsMenuOpen(false)}>About</MobileNavLink>
            <MobileNavLink to="/privacy" onClick={() => setIsMenuOpen(false)}>Privacy</MobileNavLink>
            <MobileNavLink to="/terms" onClick={() => setIsMenuOpen(false)}>Terms</MobileNavLink>
            <MobileNavLink to="/opt-out" onClick={() => setIsMenuOpen(false)}>Opt-Out</MobileNavLink>
            <MobileNavLink to="/contact" onClick={() => setIsMenuOpen(false)}>Contact Us</MobileNavLink>
          </div>
        </div>
      </div>
    </nav>
  );
};

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => (
  <Link 
    to={to} 
    className="text-gray-300 hover:text-lucid-DEFAULT transition-colors duration-200"
  >
    {children}
  </Link>
);

const MobileNavLink = ({ 
  to, 
  onClick, 
  children 
}: { 
  to: string; 
  onClick?: () => void; 
  children: React.ReactNode 
}) => (
  <Link 
    to={to} 
    className="text-gray-300 hover:text-lucid-DEFAULT transition-colors duration-200 py-2"
    onClick={onClick}
  >
    {children}
  </Link>
);

export default Navbar;
