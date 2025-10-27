import { Button } from "@/components/ui/button";
import { Mail, Phone, Linkedin, MapPin, Github } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-4 bg-card/30">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Get In <span className="text-gradient">Touch</span>
        </h2>

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border">
          <p className="text-center text-lg text-muted-foreground mb-8">
            I'm always open to discussing new projects, creative ideas, or
            opportunities to be part of your visions.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <a
              href="mailto:muhammadwaqarahmed77@gmail.com"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Mail className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">Email</p>
                <p className="text-sm text-muted-foreground">
                  muhammadwaqarahmed77@gmail.com
                </p>
              </div>
            </a>

            <a
              href="tel:+923403887818"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="bg-accent/10 p-3 rounded-lg group-hover:bg-accent/20 transition-colors">
                <Phone className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold">Phone</p>
                <p className="text-sm text-muted-foreground">+92 340 3887818</p>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/in/muhammad-waqar-ahmed"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 rounded-lg border border-border hover:border-primary/50 hover:bg-primary/5 transition-all duration-300 group"
            >
              <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                <Linkedin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold">LinkedIn</p>
                <p className="text-sm text-muted-foreground">Connect with me</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 rounded-lg border border-border">
              <div className="bg-accent/10 p-3 rounded-lg">
                <MapPin className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="font-semibold">Location</p>
                <p className="text-sm text-muted-foreground">
                  Johar Town, Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
