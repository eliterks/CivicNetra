import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { SignInButton, useUser } from "@clerk/clerk-react";
import { Authenticated, Unauthenticated } from "convex/react";
import {
  ArrowRight,
  MapPin,
  Camera,
  Route,
  AlertTriangle,
  Cloud,
  Users,
  Shield,
  Zap,
} from "lucide-react";
import { useNavigate } from "react-router";

const FEATURES = [
  {
    icon: <MapPin className="h-6 w-6" />,
    title: "Interactive Map Dashboard",
    description:
      "Heat map visualization showing current potholes and predicted risk zones with color-coded severity indicators",
  },
  {
    icon: <Camera className="h-6 w-6" />,
    title: "Citizen Reporting Module",
    description:
      "Camera integration with gamified reporting system allowing users to scan road cracks and earn points",
  },
  {
    icon: <Route className="h-6 w-6" />,
    title: "Smart Route Planner",
    description:
      "Navigation component that suggests alternate routes avoiding high-risk or pothole-dense areas",
  },
  {
    icon: <AlertTriangle className="h-6 w-6" />,
    title: "Municipal Alert System",
    description:
      "Admin dashboard with automated notifications for preventive maintenance in high-risk zones",
  },
  {
    icon: <Cloud className="h-6 w-6" />,
    title: "Weather & Traffic Integration",
    description:
      "Data visualization showing correlation between weather patterns, traffic density and road deterioration",
  },
  {
    icon: <Shield className="h-6 w-6" />,
    title: "AI-Powered Predictions",
    description:
      "Machine learning algorithms predict pothole formation before they become hazardous",
  },
] as const;

const TESTIMONIALS = [
  {
    content:
      "CivicNetra has revolutionized how we manage road maintenance. The predictive analytics help us allocate resources more efficiently and prevent major road damage.",
    author: "Rajesh Kumar",
    role: "Municipal Engineer",
    company: "Bangalore Municipal Corporation",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&auto=format&fit=crop",
  },
  {
    content:
      "As a daily commuter, CivicNetra's route planning has saved me countless hours and vehicle damage. The gamified reporting system makes contributing to road safety fun and rewarding.",
    author: "Priya Sharma",
    role: "Software Developer",
    company: "Tech Mahindra",
    image:
      "https://images.unsplash.com/photo-1494790108755-2616b612b786?q=80&w=1200&auto=format&fit=crop",
  },
];

function App() {
  const { user, isLoaded: isUserLoaded } = useUser();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD]">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-24">
          {/* Hero Section */}
          <div className="relative flex flex-col items-center text-center space-y-6 pb-24">
            <div className="absolute inset-x-0 -top-24 -bottom-24 bg-gradient-to-b from-[#FBFBFD] via-white to-[#FBFBFD] opacity-80 blur-3xl -z-10" />
            <div className="inline-flex items-center gap-2 rounded-[20px] bg-[#0066CC]/10 px-4 py-2">
              <Zap className="h-4 w-4 text-[#0066CC]" />
              <span className="text-sm font-medium text-[#0066CC]">
                AI-Powered Road Health Platform
              </span>
            </div>
            <h1 className="text-6xl font-semibold text-[#1D1D1F] tracking-tight max-w-[900px] leading-[1.1]">
              CivicNetra
            </h1>
            <p className="text-2xl text-[#86868B] max-w-[700px] leading-relaxed font-medium">
              Predictive Road Health Platform
            </p>
            <p className="text-xl text-[#86868B] max-w-[800px] leading-relaxed">
              Leverage AI and citizen engagement to predict, report, and
              visualize pothole formation across Indian roads. Help
              municipalities prioritize repairs and commuters navigate safer
              routes.
            </p>

            {!isUserLoaded ? (
              <div className="flex gap-4 pt-4">
                <div className="h-12 px-8 w-[145px] rounded-[14px] bg-gray-200 animate-pulse"></div>
              </div>
            ) : (
              <div className="flex items-center gap-5 pt-4">
                <Unauthenticated>
                  <SignInButton mode="modal">
                    <Button className="h-12 px-8 text-base rounded-[14px] bg-[#0066CC] hover:bg-[#0077ED] text-white shadow-sm transition-all">
                      Start Reporting Potholes
                    </Button>
                  </SignInButton>
                </Unauthenticated>
                <Authenticated>
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="h-12 px-8 text-base rounded-[14px] bg-[#0066CC] hover:bg-[#0077ED] text-white shadow-sm transition-all"
                  >
                    Open Dashboard
                  </Button>
                </Authenticated>
                <Button className="h-12 px-8 text-base rounded-[14px] border border-[#0066CC] text-[#0066CC] hover:bg-[#0066CC]/5 transition-all">
                  View Live Map
                </Button>
              </div>
            )}
          </div>

          {/* Features Grid */}
          <div className="py-24">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-semibold text-[#1D1D1F] mb-4">
                Comprehensive Road Health Solutions
              </h2>
              <p className="text-xl text-[#86868B] max-w-[600px] mx-auto">
                From citizen reporting to municipal management, CivicNetra
                provides end-to-end solutions for safer roads.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURES.map((feature) => (
                <Card
                  key={feature.title}
                  className="group transition-all hover:scale-[1.02] hover:shadow-lg border-0 bg-white rounded-[20px]"
                >
                  <CardHeader className="pb-4">
                    <div className="text-[#0066CC] mb-4 transform-gpu transition-transform group-hover:scale-110">
                      {feature.icon}
                    </div>
                    <CardTitle className="text-lg font-semibold text-[#1D1D1F]">
                      {feature.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-base text-[#86868B] leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div className="py-24">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-24">
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0066CC] mb-2">
                  50,000+
                </div>
                <div className="text-lg text-[#86868B]">Potholes Reported</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0066CC] mb-2">
                  25+
                </div>
                <div className="text-lg text-[#86868B]">Cities Covered</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0066CC] mb-2">
                  85%
                </div>
                <div className="text-lg text-[#86868B]">
                  Prediction Accuracy
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-[#0066CC] mb-2">
                  1M+
                </div>
                <div className="text-lg text-[#86868B]">Safer Journeys</div>
              </div>
            </div>
          </div>

          {/* Testimonials Section */}
          <div className="py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-semibold text-[#1D1D1F] mb-3">
                Trusted by Citizens & Municipalities
              </h2>
              <p className="text-xl text-[#86868B]">
                See how CivicNetra is making Indian roads safer for everyone.
              </p>
            </div>
            <div className="space-y-24">
              {TESTIMONIALS.map((testimonial, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-16 ${index % 2 === 1 ? "flex-row-reverse" : ""}`}
                >
                  <div className="flex-1">
                    <div className="max-w-xl">
                      <p className="text-[32px] font-medium text-[#1D1D1F] mb-8 leading-tight">
                        {testimonial.content}
                      </p>
                      <div className="space-y-1">
                        <div className="text-xl font-semibold text-[#1D1D1F]">
                          {testimonial.author}
                        </div>
                        <div className="text-lg text-[#86868B]">
                          {testimonial.role} at {testimonial.company}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden bg-[#F5F5F7]">
                      <img
                        src={testimonial.image}
                        alt={`${testimonial.author}'s workspace`}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-black/10" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* How It Works Section */}
          <div className="py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-semibold text-[#1D1D1F] mb-3">
                How CivicNetra Works
              </h2>
              <p className="text-xl text-[#86868B]">
                Simple steps to make your commute safer
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Camera className="h-8 w-8 text-[#0066CC]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">
                  1. Report
                </h3>
                <p className="text-[#86868B]">
                  Use your phone camera to scan and report road cracks or
                  potholes. Earn points for every verified report.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="h-8 w-8 text-[#0066CC]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">
                  2. Predict
                </h3>
                <p className="text-[#86868B]">
                  AI algorithms analyze weather, traffic, and historical data to
                  predict where new potholes might form.
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-[#0066CC]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Route className="h-8 w-8 text-[#0066CC]" />
                </div>
                <h3 className="text-xl font-semibold text-[#1D1D1F] mb-2">
                  3. Navigate
                </h3>
                <p className="text-[#86868B]">
                  Get optimized routes that avoid known potholes and high-risk
                  areas for a smoother, safer journey.
                </p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="py-24">
            <div className="rounded-[32px] bg-gradient-to-b from-[#0066CC] to-[#0077ED] p-16 text-center text-white">
              <h2 className="text-4xl font-semibold mb-4">
                Ready to make roads safer?
              </h2>
              <p className="text-xl mb-8 text-white/90">
                Join thousands of citizens and municipalities using CivicNetra
                to build better infrastructure.
              </p>
              <div className="flex items-center justify-center gap-5 flex-wrap">
                <Unauthenticated>
                  <SignInButton mode="modal">
                    <Button
                      variant="default"
                      className="h-12 px-8 text-base rounded-[14px] bg-white text-[#0066CC] hover:bg-white/90 transition-all"
                    >
                      Start Reporting
                    </Button>
                  </SignInButton>
                </Unauthenticated>
                <Authenticated>
                  <Button
                    onClick={() => navigate("/dashboard")}
                    className="h-12 px-8 text-base rounded-[14px] bg-white text-[#0066CC] hover:bg-white/90 transition-all"
                  >
                    Open Dashboard
                  </Button>
                </Authenticated>
                <Button className="h-12 px-8 text-base rounded-[14px] border-white/20 text-white hover:bg-white/10 group transition-all">
                  View Live Map
                  <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
                <Button className="h-12 px-8 text-base rounded-[14px] border-white/20 text-white hover:bg-white/10 group transition-all">
                  Municipal Portal
                  <Users className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;
