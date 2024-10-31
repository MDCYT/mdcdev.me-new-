import { 
  Github, 
  Youtube, 
  Linkedin, 
  Twitter,
  Hash
  
} from 'lucide-react';

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

export default function SocialLinks({ className = '', iconSize = 20 }: SocialLinksProps) {
  const links = [
    { icon: <Github size={iconSize} />, href: 'https://github.com/MDCYT', label: 'GitHub' },
    { icon: <Youtube size={iconSize} />, href: 'https://youtube.com/@MDCDEV', label: 'YouTube' },
    { icon: <Linkedin size={iconSize} />, href: 'https://linkedin.com/in/MDCDEV', label: 'LinkedIn' },
    { icon: <Twitter size={iconSize} />, href: 'https://twitter.com/MDCYT', label: 'Twitter' },
    { icon: <Hash size={iconSize} />, href: 'https://bsky.app/profile/mdcdev.me', label: 'BlueSky' },
  ];

  return (
    <div className={`flex gap-4 flex-wrap ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="text-purple-300 hover:text-white transition-colors"
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}