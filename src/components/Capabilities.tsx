import { Card } from "@/components/ui/card";
import { Settings, Cpu, Ruler, Microscope } from "lucide-react";
import { DualPaneLayout } from "@/components/ui/dual-pane-layout";
import precisionImage from "@/assets/precision-parts.jpg";

export const Capabilities = () => {
  const capabilities = [
    {
      icon: Settings,
      title: "Advanced CNC Turning",
      description: "Multi-axis CNC turning centers (3, 4, and 5-axis) from leading brands like Haas, Mazak, and DMG MORI for complex geometries.",
    },
    {
      icon: Cpu,
      title: "Wire EDM Precision",
      description: "Ultra-fine precision cutting for intricate geometries and hard materials that standard CNC alone cannot achieve.",
    },
    {
      icon: Ruler,
      title: "In-House CAD/CAM",
      description: "Dedicated workstations for efficient prototyping and programming, reducing lead times for new projects.",
    },
    {
      icon: Microscope,
      title: "Comprehensive Metrology",
      description: "CMMs, surface finish testers, optical comparators, and digital gauges for micron-level accuracy verification.",
    },
  ];

  return (
    <section id="capabilities" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our <span className="bg-industrial-gradient bg-clip-text text-transparent">Capabilities</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            State-of-the-art equipment and technology for unparalleled precision and efficiency
          </p>
        </div>

        <DualPaneLayout
          leftPane={
            <div className="w-full h-full flex items-center">
              <img 
                src={precisionImage} 
                alt="Precision machined components" 
                className="rounded-2xl shadow-lg w-full h-auto object-cover"
              />
            </div>
          }
          rightPane={
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6 h-full">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon;
                return (
                  <Card 
                    key={index}
                    className="p-4 md:p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth bg-card/80 backdrop-blur-sm"
                  >
                    <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                      <Icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-2">
                      {capability.title}
                    </h3>
                    <p className="text-xs md:text-sm text-muted-foreground">
                      {capability.description}
                    </p>
                  </Card>
                );
              })}
            </div>
          }
          reverseOnMobile={true}
          containerClassName="mb-12"
        />

        <Card className="p-8 bg-industrial-gradient text-primary-foreground">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">950-1150</div>
              <div className="text-primary-foreground/80">Sq Ft Facility</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">Micron</div>
              <div className="text-primary-foreground/80">Level Precision</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-primary-foreground/80">Operations Ready</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
