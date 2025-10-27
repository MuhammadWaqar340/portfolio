import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin } from "lucide-react";
import profileImage from "@/assets/Profile.png";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 hero-gradient opacity-10" />

      {/* Floating orbs for visual interest */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
      <div
        className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-float"
        style={{ animationDelay: "1s" }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in-up">
          {/* Profile Image */}
          <div className="flex items-center justify-center mb-8">
            <div className="relative mx-auto">
              <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary rounded-full blur-2xl opacity-30 animate-pulse" />
              <img
                src={profileImage}
                alt="Muhammad Waqar Ahmed - Senior Software Engineer"
                className="relative w-48 h-48 md:w-64 md:h-64 rounded-full object-cover object-center border-4 border-primary/20 shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-bold">
              Muhammad Waqar Ahmed
            </h1>
            <p className="text-2xl md:text-3xl text-gradient font-semibold">
              Senior Software Engineer
            </p>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              MERN Stack Developer | Flutter Mobile Developer | 4 Years of
              Experience
            </p>
          </div>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-4 text-sm md:text-base">
            <a
              href="mailto:muhammadwaqarahmed77@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-4 h-4" />
              <span className="hidden md:inline">
                muhammadwaqarahmed77@gmail.com
              </span>
              <span className="md:hidden">Email</span>
            </a>
            <a
              href="tel:+923403887818"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>+92 340 3887818</span>
            </a>
            <a
              href="https://www.linkedin.com/in/muhammad-waqar-ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn</span>
            </a>
            <div className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="w-4 h-4" />
              <span>Lahore, Pakistan</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <a href="#contact">Get In Touch</a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <a href="#projects">View Projects</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
