interface SkillsProps {
  t: {
    title: string;
    categories: {
        frontend: string;
        backend: string;
        languages: string;
    };
  };
}

export default function Skills({ t }: SkillsProps) {
  const skills = {
    "Frontend": [
      { name: "React", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "Next.js", level: 80 },
      { name: "Bootstrap", level: 85 }
    ],
    "Backend": [
      { name: "Node.js", level: 85 },
      { name: "Express", level: 80 },
      { name: "MongoDB", level: 75 },
      { name: "PostgreSQL", level: 70 }
    ],
    "Languages": [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Python", level: 70 },
      { name: "Java", level: 65 }
    ],
  };

  return (
    <section id="skills" className="py-20 bg-purple-900">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 text-center">
          {t.title}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="bg-purple-800/50 rounded-xl p-6">
              <h3 className="text-xl font-bold text-white mb-6">
                {(t.categories as Record<string, string>)[category.toLowerCase()] || category}
              </h3>
              <div className="space-y-4">
                {items.map((skill) => (
                  <SkillBar key={skill.name} {...skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillBar({ name, level }: { name: string; level: number; }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span className="text-purple-100">{name}</span>
        <span className="text-purple-200">{level}%</span>
      </div>
      <div className="w-full bg-purple-950 rounded-full h-2.5">
        <div 
          className="bg-purple-500 h-2.5 rounded-full transition-all duration-500"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}