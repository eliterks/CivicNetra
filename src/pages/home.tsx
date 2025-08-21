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
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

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

// Sample Govt Dashboard Data
const pieData = [
  { name: "Fixed", value: 400 },
  { name: "Pending", value: 300 },
  { name: "Reported", value: 300 },
];
const COLORS = ["#0066CC", "#FF9900", "#FF3B30"];

const barData = [
  { city: "Delhi", potholes: 1200 },
  { city: "Mumbai", potholes: 900 },
  { city: "Bangalore", potholes: 750 },
  { city: "Chennai", potholes: 600 },
];

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD]">
      <Navbar />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-24">
          {/* Hero Section */}
          <div className="relative flex flex-col items-center text-center space-y-6 pb-24">
            <div className="absolute inset-x-0 -top-24 -bottom-24 bg-gradient-to-b from-[#FBFBFD] via-white to-[#FBFBFD] opacity-80 blur-3xl -z-10" />
            <div className="inline-flex items-center gap-2 rounded-[20px] bg-[#0066CC]/10 px-4 py-2">
              <h1 className="text-6xl font-semibold text-[#1D1D1F] tracking-tight max-w-[900px] leading-[1.1]">
                Safepath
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

              <div className="flex items-center gap-5 pt-4">
                <Button className="h-12 px-8 text-base rounded-[14px] bg-[#0066CC] hover:bg-[#0077ED] text-white shadow-sm transition-all">
                  View Live Map
                </Button>
                <Button className="h-12 px-8 text-base rounded-[14px] border border-[#0066CC] text-[#0066CC] hover:bg-[#0066CC]/5 transition-all">
                  Municipal Portal
                </Button>
              </div>
            </div>
          </div>

          {/* Govt Dashboard Section */}
          <div className="py-24">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-semibold text-[#1D1D1F] mb-3">
                Government Dashboard Insights
              </h2>
              <p className="text-xl text-[#86868B]">
                Visual overview of pothole reports and resolutions.
              </p>
            </div>
            <div className="grid md:grid-cols-2 gap-12">
              <Card className="p-6 rounded-[20px] shadow-md">
                <CardHeader>
                  <CardTitle>Pothole Status</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={pieData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={120}
                        fill="#8884d8"
                        dataKey="value"
                        label
                      >
                        {pieData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="p-6 rounded-[20px] shadow-md">
                <CardHeader>
                  <CardTitle>City-wise Reports</CardTitle>
                </CardHeader>
                <CardContent className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData}>
                      <XAxis dataKey="city" />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="potholes" fill="#0066CC" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Complaint System Section */}
          <div className="py-24 text-center">
            <h2 className="text-3xl font-semibold text-[#1D1D1F] mb-6">Complaint System</h2>
            <p className="text-xl text-[#86868B] mb-8">
              Lodge complaints directly through the CPGRAMS official portal.
            </p>
            <Button
              className="h-12 px-8 text-base rounded-[14px] bg-[#FF3B30] hover:bg-[#FF5C4D] text-white shadow-sm"
              onClick={() => window.open("https://pgportal.gov.in/", "_blank")}
            >
              Go to CPGRAMS Portal
            </Button>
          </div>

          {/* Existing Sections */}
          {/* Features, Stats, Testimonials, How It Works, CTA */}
          {/* --- same as tere old code --- */}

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

          {/* ... baki sections (Stats, Testimonials, How It Works, CTA) same rakhe hai ... */}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;