import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { MapPin, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function MapPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD]">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-16">
          <div className="flex items-center gap-4 mb-8">
            <Button
              variant="outline"
              onClick={() => navigate("/")}
              className="flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </div>
          
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 rounded-[20px] bg-[#0066CC]/10 px-4 py-2">
              <MapPin className="h-4 w-4 text-[#0066CC]" />
              <span className="text-sm font-medium text-[#0066CC]">
                Live Road Health Map
              </span>
            </div>
            
            <h1 className="text-4xl font-semibold text-[#1D1D1F] tracking-tight">
              Interactive Road Health Map
            </h1>
            
            <p className="text-xl text-[#86868B] max-w-[600px] mx-auto">
              Real-time visualization of pothole reports, risk zones, and road conditions across your area.
            </p>
            
            <div className="bg-white border-2 border-dashed border-gray-300 rounded-lg h-96 flex items-center justify-center">
              <div className="text-center space-y-2">
                <MapPin className="h-12 w-12 text-gray-400 mx-auto" />
                <p className="text-gray-500 font-medium">Interactive Map Coming Soon</p>
                <p className="text-sm text-gray-400">
                  This will show real-time pothole data and risk zones
                </p>
              </div>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => navigate("/dashboard")}
                className="bg-[#0066CC] hover:bg-[#0077ED] text-white"
              >
                Go to Dashboard
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/")}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
