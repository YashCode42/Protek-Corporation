import { Card } from "@/components/ui/card";
import { DualPaneLayout } from "@/components/ui/dual-pane-layout";
import { Target, TrendingUp, Award, Factory, Users, Clock, CheckCircle2 } from "lucide-react";

export const About = () => {
  const features = [
    {
      icon: Target,
      title: "Our Mission",
      description: "Delivering micron-level precision for critical industries with cutting-edge CNC technology and uncompromising quality standards.",
    },
    {
      icon: TrendingUp,
      title: "Market Leadership",
      description: "Filling supply gaps in aerospace, defense, automotive, and medical sectors with locally manufactured high-precision components.",
    },
    {
      icon: Award,
      title: "Quality Assurance",
      description: "ISO 9001 and AS9100 certified facility with comprehensive metrology lab ensuring every part meets exact specifications.",
    },
  ];

  const companyInfo = [
    {
      icon: Factory,
      title: "State-of-the-Art Facility",
      description: "Our 950-1150 sq ft facility in Nashik houses advanced CNC turning centers, Wire EDM machines, and a comprehensive metrology lab equipped with CMMs, surface finish testers, and optical comparators.",
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Our skilled engineers and technicians bring decades of combined experience in precision machining, ensuring every component meets the highest standards of quality and accuracy.",
    },
    {
      icon: Clock,
      title: "Timely Delivery",
      description: "With efficient production processes and 24/7 operational readiness, we ensure on-time delivery of critical components without compromising on quality or precision.",
    },
    {
      icon: CheckCircle2,
      title: "Certified Excellence",
      description: "ISO 9001 and AS9100 certifications demonstrate our commitment to quality management systems and aerospace industry standards.",
    },
  ];

  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            About <span className="bg-industrial-gradient bg-clip-text text-transparent">Protek Corporation</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-6">
            A state-of-the-art CNC turning machine shop located in Nashik, equipped to produce 
            intricate, tight-tolerance components for the most demanding applications.
          </p>
          <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
            Established with a vision to bridge the gap in high-precision manufacturing, Protek Corporation 
            specializes in producing critical components for aerospace, defense, automotive, and medical industries. 
            Our commitment to excellence, combined with cutting-edge technology and rigorous quality control, 
            makes us a trusted partner for precision engineering solutions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card 
                key={index}
                className="p-8 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth group"
              >
                <div className="bg-industrial-gradient p-4 rounded-xl w-fit mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Icon className="h-8 w-8 text-primary-foreground" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Additional Company Information */}
        <div className="mt-16">
          <h3 className="text-3xl font-bold text-center text-foreground mb-12">
            Why Choose <span className="bg-industrial-gradient bg-clip-text text-transparent">Protek Corporation</span>?
          </h3>
          <DualPaneLayout
            leftPane={
              <div className="space-y-4 md:space-y-6">
                {companyInfo.slice(0, 2).map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card 
                      key={index}
                      className="p-4 md:p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth bg-card/50 backdrop-blur-sm"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <div className="bg-accent/10 p-2 md:p-3 rounded-lg flex-shrink-0">
                          <Icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                        </div>
                        <div>
                          <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">
                            {info.title}
                          </h4>
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            }
            rightPane={
              <div className="space-y-4 md:space-y-6">
                {companyInfo.slice(2, 4).map((info, index) => {
                  const Icon = info.icon;
                  return (
                    <Card 
                      key={index}
                      className="p-4 md:p-6 border-2 hover:border-primary/50 transition-all duration-300 hover:shadow-smooth bg-card/50 backdrop-blur-sm"
                    >
                      <div className="flex items-start gap-3 md:gap-4">
                        <div className="bg-accent/10 p-2 md:p-3 rounded-lg flex-shrink-0">
                          <Icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                        </div>
                        <div>
                          <h4 className="text-lg md:text-xl font-bold text-foreground mb-2">
                            {info.title}
                          </h4>
                          <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                            {info.description}
                          </p>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            }
          />
        </div>

        {/* Key Statistics */}
        <Card className="mt-16 p-8 bg-industrial-gradient text-primary-foreground">
          <h3 className="text-2xl font-bold text-center mb-8">Our Commitment in Numbers</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">950-1150</div>
              <div className="text-primary-foreground/80 text-sm">Sq Ft Facility</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">Micron</div>
              <div className="text-primary-foreground/80 text-sm">Level Precision</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">24/7</div>
              <div className="text-primary-foreground/80 text-sm">Operations Ready</div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-bold mb-2">100%</div>
              <div className="text-primary-foreground/80 text-sm">Quality Assured</div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
