import { 
  Github, 
  Youtube, 
  Linkedin, 
  Twitter,
  BookOpen,
  Hash,
  MessageSquare
} from 'lucide-react';

interface SocialLinksProps {
  className?: string;
  iconSize?: number;
}

export default function SocialLinks({ className = '', iconSize = 20 }: SocialLinksProps) {
  const links = [
    { icon: <Github size={iconSize} />, href: 'https://github.com/yourusername', label: 'GitHub' },
    { icon: <Youtube size={iconSize} />, href: 'https://youtube.com/@yourchannel', label: 'YouTube' },
    { icon: <Linkedin size={iconSize} />, href: 'https://linkedin.com/in/yourprofile', label: 'LinkedIn' },
    { icon: <Twitter size={iconSize} />, href: 'https://twitter.com/yourhandle', label: 'Twitter' },
    { icon: <Hash size={iconSize} />, href: 'https://bsky.app/profile/yourusername', label: 'BlueSky' },
    { icon: <MessageSquare size={iconSize} />, href: 'https://mastodon.social/@yourusername', label: 'Mastodon' },
    { icon: <BookOpen size={iconSize} />, href: 'https://stackoverflow.com/users/yourid', label: 'Stack Overflow' },
  ];

  return (
    <div className={`flex gap-4 flex-wrap ${className}`}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          className="text-gray-600 hover:text-purple-600 dark:text-purple-300 dark:hover:text-white transition-colors"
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