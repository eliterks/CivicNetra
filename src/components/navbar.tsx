import { Link } from "react-router-dom";
import { MapPin } from "lucide-react";

export function Navbar() {
  return (
    <nav className="sticky top-0 w-full bg-white/80 backdrop-blur-xl border-b border-neutral-200/50 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-12 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-[#0066CC]" />
            <span className="text-base font-medium text-[#1D1D1F]">
              CivicNetra
            </span>
          </Link>
          <div className="flex-1"></div>
          <Link
            to="/dashboard"
            className="inline-flex items-center px-3.5 py-1.5 text-sm font-medium text-[#1D1D1F] bg-[#F5F5F7] hover:bg-[#E5E5E5] rounded-full transition-colors duration-200 mr-2"
          >
            Dashboard
          </Link>
          <Link
            to="/pothole-detection"
            className="inline-flex items-center px-3.5 py-1.5 text-sm font-medium text-[#1D1D1F] bg-[#E6F7FF] hover:bg-[#B3E5FC] rounded-full transition-colors duration-200"
          >
            Pothole Detection
          </Link>
        </div>
      </div>
    </nav>
  );
}
