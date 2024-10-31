import { Github, ExternalLink } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Project Name 1",
      description: "A full-stack web application built with React and Node.js",
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Node.js", "MongoDB"],
      github: "https://github.com/yourusername/project1",
      demo: "https://project1.demo.com"
    },
    {
      title: "Project Name 2",
      description: "Mobile-first responsive website with modern UI/UX",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=800&q=80",
      tags: ["React", "Tailwind CSS", "TypeScript"],
      github: "https://github.com/yourusername/project2",
      demo: "https://project2.demo.com"
    },
    // Add more projects as needed
  ];

  return (
    <section id="projects" className="py-20 bg-purple-950">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          Featured Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({ title, description, image, tags, github, demo }: {
  title: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  demo: string;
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
          <a href={github} className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors">
            <Github size={20} />
            <span>Code</span>
          </a>
          <a href={demo} className="flex items-center gap-2 text-white hover:text-purple-300 transition-colors">
            <ExternalLink size={20} />
            <span>Demo</span>
          </a>
        </div>
      </div>
    </div>
  );
}