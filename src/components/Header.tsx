import { Menu, Github, Youtube, Linkedin } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full bg-purple-900/90 backdrop-blur-sm z-50">
      <nav className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <a href="#" className="text-white font-bold text-xl">MDC</a>
          
          {/* Mobile menu button */}
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-white">
            <Menu size={24} />
          </button>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center space-x-8">
            <NavLinks />
          </div>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pt-4 pb-3">
            <NavLinks mobile />
          </div>
        )}
      </nav>
    </header>
  );
}

function NavLinks({ mobile = false }: { mobile?: boolean }) {
  const baseClasses = "text-white hover:text-purple-300 transition-colors";
  const classes = mobile ? `${baseClasses} block py-2` : baseClasses;

  return (
    <div className={mobile ? "flex flex-col" : "flex items-center space-x-8"}>
      <a href="#about" className={classes}>About</a>
      <a href="#projects" className={classes}>Projects</a>
      <a href="#skills" className={classes}>Skills</a>
      <a href="#contact" className={classes}>Contact</a>
      <div className={mobile ? "flex space-x-4 pt-4" : "flex space-x-4"}>
        <a href="https://github.com/yourusername" className="text-white hover:text-purple-300">
          <Github size={20} />
        </a>
        <a href="https://youtube.com/@yourchannel" className="text-white hover:text-purple-300">
          <Youtube size={20} />
        </a>
        <a href="https://linkedin.com/in/yourprofile" className="text-white hover:text-purple-300">
          <Linkedin size={20} />
        </a>
      </div>
    </div>
  );
}