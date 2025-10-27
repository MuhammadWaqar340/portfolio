import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    category: "Frontend",
    skills: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "HTML",
      "Tailwind CSS",
      "Material UI",
      "AntD",
      "Prime React",
      "CoreUI",
      "Kando React",
    ],
  },
  {
    category: "Backend",
    skills: ["Node.js", "Express.js", "Nest.js", "MongoDB"],
  },
  {
    category: "Mobile",
    skills: ["Flutter", "Dart", "GetX"],
  },
  {
    category: "State Management",
    skills: ["Redux", "Context API", "GetX"],
  },
  {
    category: "Tools & Others",
    skills: [
      "Git",
      "GitHub",
      "GitLab",
      "Git WorkFlow",
      "GitHub Issues",
      "Trello",
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Technical <span className="text-gradient">Skills</span>
        </h2>

        <div className="space-y-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 md:p-8 border-2 border-border hover:border-primary/50 transition-all duration-300 shadow-lg"
            >
              <h3 className="text-2xl font-bold mb-4 text-primary">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, i) => (
                  <Badge
                    key={i}
                    variant="secondary"
                    className="text-base py-2 px-4 bg-primary/10 text-foreground border border-primary/20 hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default font-medium"
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
