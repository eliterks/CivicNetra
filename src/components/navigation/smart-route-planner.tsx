import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Route, MapPin, Clock, AlertTriangle, CheckCircle, Navigation } from 'lucide-react';

interface RouteOption {
  id: string;
  type: 'fastest' | 'safest' | 'balanced';
  title: string;
  description: string;
  duration: string;
  distance: string;
  potholes: number;
  condition: string;
  recommended: boolean;
  warning?: string;
}

const mockRoutes: RouteOption[] = [
  {
    id: '1',
    type: 'fastest',
    title: 'Fastest Route',
    description: 'Via Hosur Road • 45 min • 28 km',
    duration: '45 min',
    distance: '28 km',
    potholes: 12,
    condition: 'Poor road conditions',
    recommended: false,
    warning: 'Not Recommended'
  },
  {
    id: '2',
    type: 'safest',
    title: 'Safest Route',
    description: 'Via Bannerghatta Road • 52 min • 31 km',
    duration: '52 min',
    distance: '31 km',
    potholes: 0,
    condition: 'Good road conditions',
    recommended: true
  },
  {
    id: '3',
    type: 'balanced',
    title: 'Balanced Route',
    description: 'Via Outer Ring Road • 48 min • 29 km',
    duration: '48 min',
    distance: '29 km',
    potholes: 3,
    condition: 'Good road conditions',
    recommended: false
  }
];

export function SmartRoutePlanner() {
  const [fromLocation, setFromLocation] = useState('Koramangala, Bangalore');
  const [toLocation, setToLocation] = useState('Electronic City, Bangalore');
  const [selectedRoute, setSelectedRoute] = useState<string>('2');
  const [isNavigating, setIsNavigating] = useState(false);

  const getRouteTypeColor = (type: string, recommended: boolean) => {
    if (recommended) return 'bg-green-100 text-green-800 border-green-200';
    switch (type) {
      case 'fastest': return 'bg-red-100 text-red-800 border-red-200';
      case 'safest': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'balanced': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getRouteIcon = (type: string, recommended: boolean) => {
    if (recommended) return <CheckCircle className="h-4 w-4" />;
    if (type === 'fastest') return <AlertTriangle className="h-4 w-4" />;
    return <Route className="h-4 w-4" />;
  };

  const handleStartNavigation = () => {
    setIsNavigating(true);
    // Simulate navigation start
    setTimeout(() => setIsNavigating(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Route className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-semibold">Smart Route Planner</h2>
      </div>

      {/* Location Inputs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MapPin className="h-5 w-5" />
            Plan Your Route
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">From</label>
              <Input
                value={fromLocation}
                onChange={(e) => setFromLocation(e.target.value)}
                placeholder="Enter starting location"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-gray-700">To</label>
              <Input
                value={toLocation}
                onChange={(e) => setToLocation(e.target.value)}
                placeholder="Enter destination"
              />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Route Options */}
      <div className="space-y-4">
        <h3 className="text-lg font-semibold">Route Options</h3>
        
        {mockRoutes.map((route) => (
          <Card 
            key={route.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedRoute === route.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedRoute(route.id)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg border ${getRouteTypeColor(route.type, route.recommended)}`}>
                    {getRouteIcon(route.type, route.recommended)}
                  </div>
                  <div>
                    <h4 className="font-medium">{route.title}</h4>
                    <p className="text-sm text-gray-600">{route.description}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {route.recommended && (
                    <Badge className="bg-green-100 text-green-800">
                      Recommended
                    </Badge>
                  )}
                  {route.warning && (
                    <Badge className="bg-red-100 text-red-800">
                      {route.warning}
                    </Badge>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-sm">
                <div>
                  <div className="text-gray-500">Duration</div>
                  <div className="font-medium">{route.duration}</div>
                </div>
                <div>
                  <div className="text-gray-500">Distance</div>
                  <div className="font-medium">{route.distance}</div>
                </div>
                <div>
                  <div className="text-gray-500">Condition</div>
                  <div className="font-medium">{route.condition}</div>
                </div>
              </div>

              {route.potholes > 0 && (
                <div className="mt-3 flex items-center gap-2 text-sm text-orange-600">
                  <AlertTriangle className="h-4 w-4" />
                  <span>{route.potholes} potholes detected on route</span>
                </div>
              )}

              {route.potholes === 0 && (
                <div className="mt-3 flex items-center gap-2 text-sm text-green-600">
                  <CheckCircle className="h-4 w-4" />
                  <span>Avoids all known potholes</span>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Navigation Button */}
      <Card>
        <CardContent className="p-4">
          <Button 
            onClick={handleStartNavigation}
            disabled={isNavigating}
            className="w-full"
            size="lg"
          >
            {isNavigating ? (
              <>
                <Navigation className="h-5 w-5 mr-2 animate-spin" />
                Starting Navigation...
              </>
            ) : (
              <>
                <Navigation className="h-5 w-5 mr-2" />
                Start Navigation (Safest Route)
              </>
            )}
          </Button>
          
          {isNavigating && (
            <div className="mt-3 p-3 bg-blue-50 rounded-lg">
              <div className="flex items-center gap-2 text-sm text-blue-800">
                <CheckCircle className="h-4 w-4" />
                <span>Navigation started! Following safest route to avoid potholes.</span>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
