import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { MapPin, AlertTriangle, CheckCircle } from 'lucide-react';

interface PotholeData {
  id: string;
  x: number;
  y: number;
  severity: 'high' | 'medium' | 'low';
  status: 'active' | 'repaired';
  location: string;
}

interface MapStats {
  activePotholes: number;
  predictedRisks: number;
  repairsCompleted: number;
}

const mockPotholes: PotholeData[] = [
  { id: '1', x: 15, y: 30, severity: 'high', status: 'active', location: 'High Risk Area' },
  { id: '2', x: 35, y: 45, severity: 'medium', status: 'active', location: 'Medium Risk Area' },
  { id: '3', x: 70, y: 25, severity: 'low', status: 'repaired', location: 'Repaired Section' },
  { id: '4', x: 50, y: 60, severity: 'high', status: 'active', location: 'Critical Zone' },
];

const mockStats: MapStats = {
  activePotholes: 127,
  predictedRisks: 43,
  repairsCompleted: 89,
};

export function InteractiveMap() {
  const [selectedPothole, setSelectedPothole] = useState<PotholeData | null>(null);

  const getSeverityColor = (severity: string, status: string) => {
    if (status === 'repaired') return '#10B981'; // Green
    switch (severity) {
      case 'high': return '#EF4444'; // Red
      case 'medium': return '#F59E0B'; // Yellow
      case 'low': return '#6B7280'; // Gray
      default: return '#6B7280';
    }
  };

  const getSeverityLabel = (severity: string, status: string) => {
    if (status === 'repaired') return 'Repaired';
    switch (severity) {
      case 'high': return 'High Risk';
      case 'medium': return 'Medium Risk';
      case 'low': return 'Low Risk';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <MapPin className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-semibold">Interactive Map Dashboard</h2>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-red-600">{mockStats.activePotholes}</div>
            <div className="text-sm text-gray-600">Active Potholes</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-orange-600">{mockStats.predictedRisks}</div>
            <div className="text-sm text-gray-600">Predicted Risks</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600">{mockStats.repairsCompleted}</div>
            <div className="text-sm text-gray-600">Repairs Completed</div>
          </CardContent>
        </Card>
      </div>

      {/* Map Container */}
      <Card>
        <CardHeader>
          <CardTitle>Road Network Heat Map</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative bg-gradient-to-br from-green-100 to-blue-100 rounded-lg h-96 overflow-hidden">
            {/* Mock Road Network */}
            <svg className="absolute inset-0 w-full h-full">
              {/* Road lines */}
              <line x1="10%" y1="30%" x2="90%" y2="35%" stroke="#6B7280" strokeWidth="8" />
              <line x1="20%" y1="10%" x2="25%" y2="90%" stroke="#6B7280" strokeWidth="8" />
              <line x1="60%" y1="15%" x2="85%" y2="80%" stroke="#6B7280" strokeWidth="8" />
              
              {/* Potholes */}
              {mockPotholes.map((pothole) => (
                <g key={pothole.id}>
                  <circle
                    cx={`${pothole.x}%`}
                    cy={`${pothole.y}%`}
                    r="8"
                    fill={getSeverityColor(pothole.severity, pothole.status)}
                    className="cursor-pointer transition-all hover:r-10"
                    onClick={() => setSelectedPothole(pothole)}
                  />
                  {pothole.status === 'repaired' && (
                    <CheckCircle 
                      className="h-4 w-4 text-white absolute"
                      style={{
                        left: `calc(${pothole.x}% - 8px)`,
                        top: `calc(${pothole.y}% - 8px)`,
                        pointerEvents: 'none'
                      }}
                    />
                  )}
                </g>
              ))}
            </svg>

            {/* Pothole Details Popup */}
            {selectedPothole && (
              <div 
                className="absolute bg-white p-3 rounded-lg shadow-lg border z-10"
                style={{
                  left: `${selectedPothole.x}%`,
                  top: `${selectedPothole.y - 10}%`,
                  transform: 'translate(-50%, -100%)'
                }}
              >
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-orange-500" />
                  <span className="font-medium">{selectedPothole.location}</span>
                </div>
                <Badge 
                  variant={selectedPothole.status === 'repaired' ? 'default' : 'destructive'}
                  className="text-xs"
                >
                  {getSeverityLabel(selectedPothole.severity, selectedPothole.status)}
                </Badge>
                <button 
                  onClick={() => setSelectedPothole(null)}
                  className="absolute -top-2 -right-2 bg-gray-200 rounded-full w-6 h-6 flex items-center justify-center text-gray-600 hover:bg-gray-300"
                >
                  ×
                </button>
              </div>
            )}
          </div>

          {/* Legend */}
          <div className="mt-4 flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full"></div>
              <span className="text-sm">High Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-yellow-500 rounded-full"></div>
              <span className="text-sm">Medium Risk</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full"></div>
              <span className="text-sm">Safe/Repaired</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
