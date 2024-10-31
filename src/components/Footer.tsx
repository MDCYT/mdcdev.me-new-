import SocialLinks from './SocialLinks';

interface FooterProps {
  t: {
    tagline: string;
    rights: string;
  };
}

export default function Footer({ t }: FooterProps) {
  return (
    <footer className="bg-purple-950 py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-white mb-6 md:mb-0">
            <h3 className="text-2xl font-bold mb-2">MDC</h3>
            <p className="text-purple-200">{t.tagline}</p>
          </div>
          <SocialLinks className="flex space-x-6 gap-0" iconSize={24} />
        </div>
        <div className="mt-8 pt-8 border-t border-purple-800 text-center text-purple-200">
          <p>&copy; {new Date().getFullYear()} MDC. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
}