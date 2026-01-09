import { Navigation } from "@/components/Navigation";
import { Capabilities } from "@/components/Capabilities";
import { Footer } from "@/components/Footer";

const CapabilitiesPage = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-20">
        <Capabilities />
      </div>
      <Footer />
    </div>
  );
};

export default CapabilitiesPage;

