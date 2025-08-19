import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InteractiveMap } from "@/components/map/interactive-map";
import { CitizenReporting } from "@/components/reporting/citizen-reporting";
import { SmartRoutePlanner } from "@/components/navigation/smart-route-planner";
import { MunicipalAlertSystem } from "@/components/municipal/alert-system";
import { ArrowRight, User, Database, Clock, Shield, MapPin, Camera, Route, AlertTriangle } from "lucide-react";
// Features to be added in future
// - chatbot 
// - detection model
// - complaint feature 
// - dashboard mein piechart 
// Quick stats for dashboard overview
const dashboardStats = {
  activePotholes: 127,
  reportsSubmitted: 23,
  alertsActive: 67,
  routesOptimized: 156
};

function Dashboard() {
    return (
        <div className="min-h-screen flex flex-col bg-[#FBFBFD]">
            <Navbar />
            <main className="flex-grow">
                <div className="container mx-auto px-4 py-8">
                    {/* Dashboard Header */}
                    <div className="mb-8">
                        <h1 className="text-3xl font-bold text-[#1D1D1F] mb-2">
                            Welcome to the SafePath Dashboard!
                        </h1>
                        <p className="text-lg text-[#86868B]">
                            Monitor road conditions, report issues, and optimize your routes
                        </p>
                    </div>

                    {/* Quick Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <Card>
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 bg-red-100 rounded-lg">
                                    <MapPin className="h-6 w-6 text-red-600" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-red-600">{dashboardStats.activePotholes}</div>
                                    <div className="text-sm text-gray-600">Active Potholes</div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 bg-blue-100 rounded-lg">
                                    <Camera className="h-6 w-6 text-blue-600" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-blue-600">{dashboardStats.reportsSubmitted}</div>
                                    <div className="text-sm text-gray-600">Your Reports</div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 bg-orange-100 rounded-lg">
                                    <AlertTriangle className="h-6 w-6 text-orange-600" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-orange-600">{dashboardStats.alertsActive}</div>
                                    <div className="text-sm text-gray-600">Active Alerts</div>
                                </div>
                            </CardContent>
                        </Card>
                        
                        <Card>
                            <CardContent className="p-6 flex items-center gap-4">
                                <div className="p-3 bg-green-100 rounded-lg">
                                    <Route className="h-6 w-6 text-green-600" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-green-600">{dashboardStats.routesOptimized}</div>
                                    <div className="text-sm text-gray-600">Routes Optimized</div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Main Feature Tabs */}
                    <Tabs defaultValue="map" className="space-y-6">
                        <TabsList className="grid w-full grid-cols-4">
                            <TabsTrigger value="map" className="flex items-center gap-2">
                                <MapPin className="h-4 w-4" />
                                Interactive Map
                            </TabsTrigger>
                            <TabsTrigger value="reporting" className="flex items-center gap-2">
                                <Camera className="h-4 w-4" />
                                Report Issues
                            </TabsTrigger>
                            <TabsTrigger value="routes" className="flex items-center gap-2">
                                <Route className="h-4 w-4" />
                                Route Planner
                            </TabsTrigger>
                            <TabsTrigger value="alerts" className="flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4" />
                                Municipal Alerts
                            </TabsTrigger>
                        </TabsList>

                        <TabsContent value="map" className="space-y-6">
                            <InteractiveMap />
                        </TabsContent>

                        <TabsContent value="reporting" className="space-y-6">
                            <CitizenReporting />
                        </TabsContent>

                        <TabsContent value="routes" className="space-y-6">
                            <SmartRoutePlanner />
                        </TabsContent>

                        <TabsContent value="alerts" className="space-y-6">
                            <MunicipalAlertSystem />
                        </TabsContent>
                    </Tabs>

                    {/* User Data Section removed */}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export default Dashboard;
