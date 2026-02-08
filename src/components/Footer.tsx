import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-8 bg-gray-900 dark:bg-black transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center justify-center space-y-4">
          
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Chandra Kishore Tiwari. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
