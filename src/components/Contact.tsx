import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DualPaneLayout } from "@/components/ui/dual-pane-layout";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const Contact = () => {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Location",
      details: ["Survey no 103, Plot no -3", "Datir mala, Ambad Shivar", "Nashik, Maharashtra – 422010"],
    },
    {
      icon: Phone,
      title: "Phone",
      details: ["+917666371687", "Authorized Person: Hitesh Bhausaheb Jadhav", "Position: CEO and Managing Director"],
      link: "tel:+917666371687",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["protekcorporation@gmail.com"],
      link: "mailto:protekcorporation@gmail.com",
    },
    {
      icon: Clock,
      title: "Business Hours",
      details: ["Monday - Saturday", "9:00 AM - 6:00 PM"],
    },
  ];

  return (
    <section id="contact" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Get in <span className="bg-industrial-gradient bg-clip-text text-transparent">Touch</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to discuss your precision machining needs? Contact us today for a consultation.
          </p>
        </div>

        <DualPaneLayout
          leftPane={
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {contactInfo.slice(0, 2).map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card 
                    key={index}
                    className="p-4 md:p-6 border-2 hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                      <Icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        info.link ? (
                          <a 
                            key={idx}
                            href={info.link}
                            className="block text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p key={idx} className="text-xs md:text-sm text-muted-foreground">
                            {detail}
                          </p>
                        )
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          }
          rightPane={
            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {contactInfo.slice(2, 4).map((info, index) => {
                const Icon = info.icon;
                return (
                  <Card 
                    key={index}
                    className="p-4 md:p-6 border-2 hover:border-primary/50 transition-all duration-300"
                  >
                    <div className="bg-accent/10 p-3 rounded-lg w-fit mb-4">
                      <Icon className="h-5 w-5 md:h-6 md:w-6 text-accent" />
                    </div>
                    <h3 className="text-base md:text-lg font-bold text-foreground mb-3">
                      {info.title}
                    </h3>
                    <div className="space-y-1">
                      {info.details.map((detail, idx) => (
                        info.link ? (
                          <a 
                            key={idx}
                            href={info.link}
                            className="block text-xs md:text-sm text-muted-foreground hover:text-primary transition-colors"
                          >
                            {detail}
                          </a>
                        ) : (
                          <p key={idx} className="text-xs md:text-sm text-muted-foreground">
                            {detail}
                          </p>
                        )
                      ))}
                    </div>
                  </Card>
                );
              })}
            </div>
          }
          containerClassName="mb-12"
        />

        <Card className="p-8 bg-industrial-gradient text-primary-foreground text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Start Your Project?
          </h3>
          <p className="text-xl text-primary-foreground/90 mb-6 max-w-2xl mx-auto">
            Let's discuss how our precision machining capabilities can meet your specific requirements.
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-glow text-lg"
            onClick={() => window.location.href = 'mailto:protekcorporation@gmail.com'}
          >
            Request a Quote
          </Button>
        </Card>
      </div>
    </section>
  );
};
