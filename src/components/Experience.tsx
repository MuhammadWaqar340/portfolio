import { Briefcase, Calendar } from "lucide-react";

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Work <span className="text-gradient">Experience</span>
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />

          <div className="space-y-12">
            {/* Experience Item */}
            <div className="relative pl-20 md:pl-0 md:grid md:grid-cols-2 md:gap-8">
              <div className="md:text-right md:pr-8">
                <div className="inline-block bg-card border border-primary rounded-lg p-6 hover:scale-105 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2 md:justify-end">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <h3 className="text-2xl font-bold">MERN Stack Developer</h3>
                  </div>
                  <p className="text-xl text-accent mb-2">
                    Nextbridge (Pvt.) Ltd
                  </p>
                  <div className="flex items-center gap-2 text-muted-foreground md:justify-end">
                    <Calendar className="w-4 h-4" />
                    <span>Dec 2021 - Present</span>
                  </div>
                </div>
              </div>

              {/* Timeline dot */}
              <div className="absolute left-7 md:left-1/2 top-6 w-4 h-4 bg-primary rounded-full border-4 border-background transform md:-translate-x-1/2" />

              <div className="md:pl-8 mt-4 md:mt-0">
                <div className="bg-card rounded-lg p-6 border border-border hover:border-primary/50 transition-all duration-300">
                  <h4 className="text-lg font-semibold mb-3 text-primary">
                    Major Responsibilities
                  </h4>
                  <p className="text-muted-foreground leading-relaxed">
                    Extensive experience as a MERN Stack Developer, managing
                    both frontend and backend development. Specializing in
                    creating dynamic user interfaces with React.js and building
                    robust server-side logic with Node.js, Express.js, and
                    Nest.js. Proficient in database design and management, and
                    successfully incorporated Flutter for cross-platform mobile
                    app development.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
