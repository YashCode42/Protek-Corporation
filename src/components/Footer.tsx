export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              PROTEK <span className="bg-accent-gradient bg-clip-text text-transparent">CORP</span>
            </h3>
            <p className="text-primary-foreground/80 text-sm">
              High-precision turning machining solutions for critical industries. 
              Excellence in every component.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button 
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("capabilities")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Capabilities
                </button>
              </li>
              <li>
                <button 
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className="text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Certifications</h4>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>• ISO 9001 Certified</li>
              <li>• AS9100 Certified</li>
              <li>• Quality Assured</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Protek Corporation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};
