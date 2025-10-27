import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const projects = [
  {
    title: "F&B Management System",
    description:
      "Sophisticated platform managing food & beverages with requisition approval workflow, multi-stage purchase orders, QR Code & barcode functionality for product expiry tracking.",
    url: "https://fnb.vteamslabs.com",
    technologies: [
      "React.js",
      "TypeScript",
      "Nest.js",
      "MongoDB",
      "Redux",
      "Bootstrap5",
    ],
    highlights: [
      "RBAC Implementation",
      "QR Code Integration",
      "Event-Driven Notifications",
    ],
  },
  {
    title: "Multi-Family Portal",
    description:
      "Comprehensive SaaS platform for Real Estate Investors focusing on multi-family properties with multi-tenancy architecture and interconnected portals.",
    technologies: [
      "React.js",
      "TypeScript",
      ".NET",
      "SQL",
      "Context API",
      "KandoReact",
    ],
    highlights: [
      "Multi-Tenancy Architecture",
      "Property Underwriting",
      "Investor Relations",
    ],
  },
  {
    title: "General Ledger App",
    description:
      "Financial transaction management system helping organizations record, manage, and report all transactions in one centralized platform.",
    technologies: [
      "Next.js",
      "TypeScript",
      "Redux",
      "Tailwind CSS",
      "Material UI",
      "Django",
      "Postgres",
    ],
    highlights: [
      "Financial Reporting",
      "Transaction Tracking",
      "Centralized System",
    ],
  },
  {
    title: "OpenSourceBilling",
    description:
      "Billing/invoicing software enabling companies to create and send invoices, track payments, manage disputes, and generate comprehensive reports.",
    technologies: ["Next.js", "TypeScript", "Node.js", "MongoDB"],
    highlights: ["Invoice Management", "Payment Tracking", "Revenue Reports"],
  },
  {
    title: "ParkConnect Mobile App",
    description:
      "Versatile platform for event creation and participation with social authentication, group functionality, and real-time chat features.",
    technologies: ["Flutter", "Dart", "GetX", "Node.js", "Express", "MongoDB"],
    highlights: ["Social Auth", "Event Management", "Real-time Chat"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">
          Featured <span className="text-gradient">Projects</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="bg-card border-border hover:border-primary/50 transition-all duration-300 hover:scale-105 group"
            >
              <CardHeader>
                <CardTitle className="flex items-start justify-between gap-2">
                  <span className="text-xl">{project.title}</span>
                  {project.url && (
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:text-primary/80 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  )}
                </CardTitle>
                <CardDescription className="text-muted-foreground leading-relaxed">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-semibold mb-2 text-primary">
                    Key Highlights:
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.highlights.map((highlight, i) => (
                      <Badge
                        key={i}
                        variant="secondary"
                        className="bg-primary/10 text-primary border-primary/20"
                      >
                        {highlight}
                      </Badge>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-sm font-semibold mb-2">Technologies:</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <Badge
                        key={i}
                        variant="outline"
                        className="border-accent/50 text-accent hover:bg-accent/10"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
