
import React from 'react';

const BrandingGuide: React.FC = () => {
  // Color palette
  const colors = {
    primary: [
      { name: 'Teal', hex: '#00BFC5', textColor: 'text-white', border: false },
      { name: 'Dark Blue', hex: '#1A1F2C', textColor: 'text-white', border: false },
      { name: 'Light Teal', hex: '#E6FBFC', textColor: 'text-lucid-dark', border: false },
      { name: 'Charcoal Gray', hex: '#403E43', textColor: 'text-white', border: false },
    ],
    secondary: [
      { name: 'Apple Blue', hex: '#0A84FF', textColor: 'text-white', border: false },
      { name: 'Google Green', hex: '#00C853', textColor: 'text-white', border: false },
      { name: 'White', hex: '#FFFFFF', textColor: 'text-lucid-dark', border: true },
      { name: 'Light Gray', hex: '#F6F6F7', textColor: 'text-lucid-dark', border: true },
    ],
  };

  // Typography examples
  const headings = [
    { tag: 'h1', text: 'Heading 1', size: 'text-4xl font-bold' },
    { tag: 'h2', text: 'Heading 2', size: 'text-3xl font-bold' },
    { tag: 'h3', text: 'Heading 3', size: 'text-2xl font-semibold' },
    { tag: 'h4', text: 'Heading 4', size: 'text-xl font-semibold' },
    { tag: 'h5', text: 'Heading 5', size: 'text-lg font-medium' },
    { tag: 'h6', text: 'Heading 6', size: 'text-base font-medium' },
  ];

  const bodyTexts = [
    { name: 'Large', size: 'text-lg', weight: 'font-normal' },
    { name: 'Regular', size: 'text-base', weight: 'font-normal' },
    { name: 'Small', size: 'text-sm', weight: 'font-normal' },
    { name: 'XSmall', size: 'text-xs', weight: 'font-normal' },
  ];

  return (
    <div className="container-custom py-10">
      <h1 className="text-4xl font-bold mb-10 text-center font-inter">LucidStack Branding Guide</h1>
      
      {/* Color Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 font-inter">Color Palette</h2>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 font-inter">Primary Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colors.primary.map((color) => (
              <div 
                key={color.name} 
                className={`p-4 rounded-lg ${color.border ? 'border border-gray-300' : ''}`} 
                style={{ backgroundColor: color.hex }}
              >
                <p className={`font-medium ${color.textColor}`}>{color.name}</p>
                <p className={`text-sm ${color.textColor}`}>{color.hex}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 font-inter">Secondary Colors</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {colors.secondary.map((color) => (
              <div 
                key={color.name} 
                className={`p-4 rounded-lg ${color.border ? 'border border-gray-300' : ''}`}
                style={{ backgroundColor: color.hex }}
              >
                <p className={`font-medium ${color.textColor}`}>{color.name}</p>
                <p className={`text-sm ${color.textColor}`}>{color.hex}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Typography Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 font-inter">Typography</h2>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 font-inter">Font Families</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-lucid-gray/10 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Primary Font (Headings)</p>
              <p className="text-3xl font-inter font-semibold">Inter</p>
              <p className="text-sm mt-2 font-inter">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                abcdefghijklmnopqrstuvwxyz<br />
                1234567890!@#$%^&*()
              </p>
            </div>
            
            <div className="p-6 bg-lucid-gray/10 rounded-lg">
              <p className="text-sm text-gray-400 mb-2">Secondary Font (Body)</p>
              <p className="text-3xl font-roboto font-medium">Roboto</p>
              <p className="text-sm mt-2 font-roboto">
                ABCDEFGHIJKLMNOPQRSTUVWXYZ<br />
                abcdefghijklmnopqrstuvwxyz<br />
                1234567890!@#$%^&*()
              </p>
            </div>
          </div>
        </div>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 font-inter">Headings</h3>
          <div className="space-y-4 bg-lucid-gray/10 p-6 rounded-lg">
            {headings.map((heading) => (
              <div key={heading.tag} className="font-inter">
                <p className={heading.size}>{heading.text}</p>
                <p className="text-xs text-gray-400 mt-1">{heading.size}</p>
              </div>
            ))}
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 font-inter">Body Text</h3>
          <div className="space-y-6 bg-lucid-gray/10 p-6 rounded-lg">
            {bodyTexts.map((text) => (
              <div key={text.name}>
                <p className="text-xs text-gray-400 mb-1">{text.name}</p>
                <p className={`font-roboto ${text.size} ${text.weight}`}>
                  LucidStack builds innovative AI-powered applications that help users think clearer, work smarter, and achieve more.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* UI Components Section */}
      <section className="mb-16">
        <h2 className="text-2xl font-bold mb-6 font-inter">UI Components</h2>
        
        <div className="mb-8">
          <h3 className="text-xl font-semibold mb-4 font-inter">Buttons</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 bg-lucid-gray/10 p-6 rounded-lg">
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Primary Button</p>
              <button className="bg-lucid-DEFAULT text-white px-4 py-2 rounded-md hover:shadow-lg hover:shadow-lucid-DEFAULT/20 hover:scale-[1.02] transition-all">
                Button Text
              </button>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Secondary Button</p>
              <button className="border border-lucid-DEFAULT/40 bg-transparent text-white px-4 py-2 rounded-md hover:bg-lucid-DEFAULT/10 hover:border-lucid-DEFAULT hover:shadow-lg hover:shadow-lucid-DEFAULT/20 hover:scale-[1.02] transition-all">
                Button Text
              </button>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Tertiary Button</p>
              <button className="text-lucid-DEFAULT hover:underline transition-all">
                Button Text
              </button>
            </div>
          </div>
        </div>
        
        <div>
          <h3 className="text-xl font-semibold mb-4 font-inter">Cards</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-lucid-gray/20 border-lucid-gray/30 border rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-2 font-inter">Card Title</h4>
              <p className="text-gray-300 font-roboto">This is an example of a standard card component using the LucidStack brand styling.</p>
            </div>
            
            <div className="bg-lucid-DEFAULT/10 border-lucid-DEFAULT/30 border rounded-lg p-6">
              <h4 className="text-lg font-semibold mb-2 font-inter">Highlighted Card</h4>
              <p className="text-gray-300 font-roboto">A variation with the primary color, useful for highlighted content or important notices.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BrandingGuide;
