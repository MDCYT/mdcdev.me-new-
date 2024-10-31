import { Github, ExternalLink } from 'lucide-react';

interface ProjectsProps {
  t: {
    title: string;
    viewCode: string;
    viewDemo: string;
  };
}

export default function Projects({ t }: ProjectsProps) {
  const projects = [
    {
      title: "Bluey Wordle",
      description: "A Wordle clone with a bluey theme",
      image: "https://api.microlink.io/?url=https://wordle.bluey.site&screenshot=true&meta=false&embed=screenshot.url&auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Node.js", "Tailwind"],
      github: "https://github.com/mdcyt/Bluey-Wordle",
      demo: "https://wordle.bluey.site"
    },
    {
      title: "Twitter Search Engine",
      description: "A Twitter search engine using my alternative to the Twitter API",
      image: "https://api.microlink.io/?url=https://twittersearchengine.mdcdev.me&screenshot=true&meta=false&embed=screenshot.url&auto=format&fit=crop&w=800&q=80",
      tags: ["Next.js", "Tailwind", "Vercel"],
      demo: "https://twittersearchengine.mdcdev.me",
    },
    // Add more projects as needed
  ];

  return (
    <section id="projects" className="py-20 bg-purple-950">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          {t.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} codeText={t.viewCode} demoText={t.viewDemo} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, description, image, tags, github, demo, codeText, demoText }: {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github?: string;
  demo: string;
  codeText: string;
  demoText: string;
}) {
  return (
    <div className="bg-purple-900/50 rounded-xl overflow-hidden hover:transform hover:scale-105 transition-transform duration-300">
      <img src={image} alt={title} className="w-full h-48 object-cover" />
      <div className="p-6">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-purple-200 mb-4">{description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <span key={index} className="bg-purple-700 text-purple-100 px-3 py-1 rounded-full text-sm">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          {(github && (
            <a href={github} className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors">
            <Github size={20} />
            <span>{codeText}</span>
          </a>
          ))}
          <a href={demo} className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors">
            <ExternalLink size={20} />
            <span>{demoText}</span>
          </a>
        </div>
      </div>
    </div>
  );
}