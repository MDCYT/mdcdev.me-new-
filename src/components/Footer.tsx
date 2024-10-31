import { Github, Youtube, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-purple-950 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-white mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">MDC</h3>
            <p className="text-purple-200">Building digital experiences with passion</p>
          </div>
          <div className="flex space-x-6">
            <SocialLink href="https://github.com/yourusername" icon={<Github size={24} />} />
            <SocialLink href="https://youtube.com/@yourchannel" icon={<Youtube size={24} />} />
            <SocialLink href="https://linkedin.com/in/yourprofile" icon={<Linkedin size={24} />} />
            <SocialLink href="https://twitter.com/yourhandle" icon={<Twitter size={24} />} />
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-purple-800 text-center text-purple-200">
          <p>&copy; {new Date().getFullYear()} MDC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

function SocialLink({ href, icon }: { href: string; icon: React.ReactNode }) {
  return (
    <a 
      href={href}
      className="text-purple-300 hover:text-white transition-colors"
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon}
    </a>
  );
}