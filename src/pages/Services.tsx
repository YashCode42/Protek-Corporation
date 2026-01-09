import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Settings, Cpu, Ruler, Microscope, Zap, Shield } from "lucide-react";

const ServicesPage = () => {
  const services = [
    {
      icon: Settings,
      title: "CNC Turning Services",
      description: "Precision CNC turning with multi-axis capabilities for complex geometries and tight tolerances. Our advanced CNC turning centers handle everything from prototypes to high-volume production runs.",
      features: ["3, 4, and 5-axis turning", "Complex geometries", "Tight tolerance machining", "High-volume production"],
    },
    {
      icon: Cpu,
      title: "Wire EDM Services",
      description: "Ultra-fine precision cutting for intricate geometries and hard materials. Perfect for components that require exceptional accuracy and surface finish quality.",
      features: ["Intricate geometries", "Hard material cutting", "Exceptional accuracy", "Superior surface finish"],
    },
    {
      icon: Ruler,
      title: "CAD/CAM Services",
      description: "In-house CAD/CAM programming and design services. Our dedicated workstations ensure efficient prototyping and reduced lead times for new projects.",
      features: ["3D modeling", "CNC programming", "Rapid prototyping", "Design optimization"],
    },
    {
      icon: Microscope,
      title: "Quality Inspection",
      description: "Comprehensive metrology services with CMMs, surface finish testers, optical comparators, and digital gauges for micron-level accuracy verification.",
      features: ["CMM inspection", "Surface finish testing", "Dimensional analysis", "Quality certification"],
    },
    {
      icon: Zap,
      title: "Rapid Prototyping",
      description: "Fast turnaround on prototypes with our in-house CAD/CAM capabilities. Get your designs validated quickly with precision machining.",
      features: ["Quick turnaround", "Design validation", "Material testing", "Iterative development"],
    },
    {
      icon: Shield,
      title: "Certified Manufacturing",
      description: "ISO 9001 and AS9100 certified manufacturing for aerospace and defense applications. Meeting the highest industry standards for quality and compliance.",
      features: ["ISO 9001 certified", "AS9100 certified", "Aerospace standards", "Defense compliance"],
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
                Our <span className="bg-industrial-gradient bg-clip-text text-transparent">Services</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Comprehensive precision machining services for critical industries
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Card
                    key={index}
                    className="p-8 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth group"
                  >
                    <div className="bg-industrial-gradient p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8 text-primary-foreground" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                          <span className="text-accent mt-1">•</span>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default ServicesPage;

