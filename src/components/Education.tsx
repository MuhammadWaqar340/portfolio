import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "BS Computer Science",
    institution: "Lahore Garrison University",
    period: "2017 - 2021",
    location: "Lahore, Pakistan",
  },
  {
    degree: "HSSC (Pre-Engineering)",
    institution: "FG Inter College",
    period: "2014 - 2016",
    location: "Sialkot, Pakistan",
  },
];

const Education = () => {
  return (
    <section id="education" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          <span className="text-gradient">Education</span>
        </h2>

        <div className="space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-card rounded-xl p-6 md:p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:scale-105"
            >
              <div className="flex items-start gap-4">
                <div className="bg-primary/10 p-3 rounded-lg">
                  <GraduationCap className="w-8 h-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">{edu.degree}</h3>
                  <p className="text-xl text-accent mb-3">{edu.institution}</p>
                  <div className="flex flex-wrap gap-4 text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{edu.period}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" />
                      <span>{edu.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
