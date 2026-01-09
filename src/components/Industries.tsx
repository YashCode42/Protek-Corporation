import { Card } from "@/components/ui/card";
import { Plane, Heart, Car, Shield } from "lucide-react";

export const Industries = () => {
  const industries = [
    {
      icon: Plane,
      title: "Aerospace",
      description: "High-precision components for aircraft and spacecraft systems requiring exceptional accuracy and reliability.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Shield,
      title: "Defense",
      description: "Critical parts for defense applications with stringent quality standards and supply chain security.",
      color: "from-slate-600 to-slate-800",
    },
    {
      icon: Car,
      title: "Automotive",
      description: "Precision machined parts for high-performance engines, drivetrains, and electric vehicle components.",
      color: "from-red-500 to-orange-500",
    },
    {
      icon: Heart,
      title: "Medical Devices",
      description: "Intricate surgical instruments and implant components with biocompatible surface finishes.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Industries <span className="bg-industrial-gradient bg-clip-text text-transparent">We Serve</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Delivering precision components to critical sectors that demand the highest standards
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry, index) => {
            const Icon = industry.icon;
            return (
              <Card 
                key={index}
                className="p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth hover:-translate-y-2 group"
              >
                <div className={`bg-gradient-to-br ${industry.color} p-4 rounded-xl w-fit mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {industry.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {industry.description}
                </p>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};
