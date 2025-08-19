import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, Users, Settings, BarChart3, Clock, MapPin } from 'lucide-react';

interface Alert {
  id: string;
  location: string;
  reports: number;
  timeframe: string;
  severity: 'critical' | 'high' | 'medium';
  status: 'critical' | 'high-priority' | 'scheduled' | 'completed';
  description: string;
}

interface AlertStats {
  critical: number;
  highPriority: number;
  scheduled: number;
  completed: number;
}

interface HighRiskZone {
  id: string;
  location: string;
  reports: number;
  timeframe: string;
  riskLevel: string;
  action: string;
}

const mockAlerts: Alert[] = [
  {
    id: '1',
    location: 'MG Road - Commercial Street Junction',
    reports: 15,
    timeframe: 'last 24 hours',
    severity: 'critical',
    status: 'critical',
    description: 'Heavy traffic area'
  },
  {
    id: '2',
    location: 'Koramangala 4th Block Main Road',
    reports: 8,
    timeframe: 'last 48 hours',
    severity: 'high',
    status: 'high-priority',
    description: 'Predicted high risk due to monsoon damage'
  },
  {
    id: '3',
    location: 'Whitefield Main Road',
    reports: 3,
    timeframe: 'last week',
    severity: 'medium',
    status: 'scheduled',
    description: 'Preventive maintenance recommended'
  }
];

const mockStats: AlertStats = {
  critical: 23,
  highPriority: 67,
  scheduled: 156,
  completed: 89
};

const mockHighRiskZones: HighRiskZone[] = [
  {
    id: '1',
    location: 'MG Road - Commercial Street Junction',
    reports: 15,
    timeframe: 'last 24 hours',
    riskLevel: 'Critical',
    action: 'Assign Crew'
  },
  {
    id: '2',
    location: 'Koramangala 4th Block Main Road',
    reports: 8,
    timeframe: 'last 48 hours',
    riskLevel: 'High Priority',
    action: 'Schedule'
  },
  {
    id: '3',
    location: 'Whitefield Main Road',
    reports: 3,
    timeframe: 'last week',
    riskLevel: 'Medium',
    action: 'Plan'
  }
];

export function MunicipalAlertSystem() {
  const [selectedTab, setSelectedTab] = useState<'alerts' | 'management' | 'analytics'>('alerts');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-800 border-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-500 text-white';
      case 'high-priority': return 'bg-orange-500 text-white';
      case 'scheduled': return 'bg-blue-500 text-white';
      case 'completed': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const getActionButtonColor = (action: string) => {
    switch (action) {
      case 'Assign Crew': return 'bg-red-600 hover:bg-red-700';
      case 'Schedule': return 'bg-orange-600 hover:bg-orange-700';
      case 'Plan': return 'bg-blue-600 hover:bg-blue-700';
      default: return 'bg-gray-600 hover:bg-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-6 w-6 text-orange-600" />
        <h2 className="text-2xl font-semibold">Municipal Alert System</h2>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">{mockStats.critical}</div>
            <div className="text-sm text-gray-600">Critical Alerts</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600">{mockStats.highPriority}</div>
            <div className="text-sm text-gray-600">High Priority</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{mockStats.scheduled}</div>
            <div className="text-sm text-gray-600">Scheduled</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">{mockStats.completed}</div>
            <div className="text-sm text-gray-600">Completed</div>
          </CardContent>
        </Card>
      </div>

      {/* High-Risk Zones Section */}
      <Card>
        <CardHeader>
          <CardTitle>High-Risk Zones Requiring Attention</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {mockHighRiskZones.map((zone) => (
              <div key={zone.id} className="flex items-center justify-between p-4 border rounded-lg bg-gray-50">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <MapPin className="h-4 w-4 text-gray-500" />
                    <h4 className="font-medium">{zone.location}</h4>
                  </div>
                  <div className="text-sm text-gray-600">
                    {zone.reports} reports in {zone.timeframe} • Heavy traffic area
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge className={getSeverityColor(zone.riskLevel.toLowerCase())}>
                    {zone.riskLevel}
                  </Badge>
                  <Button 
                    size="sm"
                    className={`text-white ${getActionButtonColor(zone.action)}`}
                  >
                    {zone.action}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Management Sections */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Crew Management */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              Crew Management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">12</div>
                <div className="text-sm text-gray-600">Active Teams</div>
              </div>
              <p className="text-sm text-gray-600">
                Assign and track repair crews for high-risk zones
              </p>
              <Button variant="outline" className="w-full">
                Manage Crews
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Alert Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Alert Settings
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">Active</div>
                <div className="text-sm text-gray-600">Notification System</div>
              </div>
              <p className="text-sm text-gray-600">
                Configure notification thresholds for preventive maintenance
              </p>
              <Button variant="outline" className="w-full">
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Analytics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Analytics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">85%</div>
                <div className="text-sm text-gray-600">Efficiency Rate</div>
              </div>
              <p className="text-sm text-gray-600">
                View performance reports and maintenance analytics
              </p>
              <Button variant="outline" className="w-full">
                View Reports
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
