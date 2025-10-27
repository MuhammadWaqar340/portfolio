const About = () => {
  return (
    <section id="about" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          About <span className="text-gradient">Me</span>
        </h2>

        <div className="bg-card rounded-2xl p-8 md:p-12 border border-border hover:border-primary/50 transition-all duration-300">
          <p className="text-lg leading-relaxed text-muted-foreground">
            I am dedicated to leveraging my expertise in{" "}
            <span className="text-primary font-semibold">
              MERN Stack development
            </span>{" "}
            (Web Development) and{" "}
            <span className="text-accent font-semibold">Flutter</span> (Mobile
            App). I aim to achieve not only my professional objectives but also
            contribute significantly to the success of an esteemed organization.
          </p>
          <p className="text-lg leading-relaxed text-muted-foreground mt-4">
            Through the application of my education and hands-on experience, I
            strive to drive innovation and excellence in Web App development and
            Mobile App development. My commitment extends to staying abreast of
            the latest technologies and best practices, ensuring that I can
            deliver high-quality and cutting-edge solutions for the
            organization's success.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
