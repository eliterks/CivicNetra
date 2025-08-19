import React, { useState, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Camera, Upload, Award, MapPin, Clock } from 'lucide-react';

interface Report {
  id: string;
  location: string;
  timeAgo: string;
  status: 'verified' | 'pending' | 'in-progress';
}

interface UserProgress {
  reportsSubmitted: number;
  pointsEarned: number;
  currentRank: string;
  level: number;
  maxLevel: number;
}

const mockReports: Report[] = [
  { id: '1', location: 'MG Road Junction', timeAgo: '2 hours ago', status: 'verified' },
  { id: '2', location: 'Brigade Road', timeAgo: '1 day ago', status: 'pending' },
  { id: '3', location: 'Koramangala 4th Block', timeAgo: '3 days ago', status: 'in-progress' },
];

const mockProgress: UserProgress = {
  reportsSubmitted: 23,
  pointsEarned: 1150,
  currentRank: '#47',
  level: 3,
  maxLevel: 5,
};

export function CitizenReporting() {
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCapture = () => {
    setIsScanning(true);
    // Simulate capture process
    setTimeout(() => {
      setCapturedImage('/api/placeholder/350/250'); // Placeholder image
      setIsScanning(false);
    }, 2000);
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setCapturedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'verified': return 'Verified';
      case 'pending': return 'Pending';
      case 'in-progress': return 'In Progress';
      default: return 'Unknown';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Camera className="h-6 w-6 text-blue-600" />
        <h2 className="text-2xl font-semibold">Citizen Reporting Module</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Report Pothole Section */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera className="h-5 w-5" />
                Report Pothole
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Camera/Upload Area */}
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-gray-50">
                {capturedImage ? (
                  <div className="space-y-3">
                    <img 
                      src={capturedImage} 
                      alt="Captured road damage" 
                      className="w-full h-32 object-cover rounded-lg mx-auto"
                    />
                    <Button 
                      onClick={() => setCapturedImage(null)}
                      variant="outline"
                      size="sm"
                    >
                      Retake Photo
                    </Button>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {isScanning ? (
                      <div className="space-y-2">
                        <Camera className="h-12 w-12 mx-auto text-blue-500 animate-pulse" />
                        <p className="text-sm text-gray-600">Scanning road damage...</p>
                      </div>
                    ) : (
                      <>
                        <Camera className="h-12 w-12 mx-auto text-gray-400" />
                        <p className="text-sm text-gray-600">Tap to capture road damage</p>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-2">
                <Button 
                  onClick={handleCapture} 
                  className="w-full" 
                  disabled={isScanning}
                >
                  <Camera className="h-4 w-4 mr-2" />
                  {isScanning ? 'Scanning...' : 'Scan Road'}
                </Button>
                <Button 
                  onClick={handleUpload} 
                  variant="outline" 
                  className="w-full"
                >
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Photo
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress Section */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Your Progress
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{mockProgress.reportsSubmitted}</div>
                  <div className="text-sm text-gray-600">Reports Submitted</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-600">{mockProgress.pointsEarned}</div>
                  <div className="text-sm text-gray-600">Points Earned</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Current Rank</span>
                  <Badge className="bg-green-100 text-green-800">{mockProgress.currentRank}</Badge>
                </div>
              </div>

              {/* Level Progress */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Road Guardian Level</span>
                  <span className="text-sm font-medium">{mockProgress.level}/{mockProgress.maxLevel}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(mockProgress.level / mockProgress.maxLevel) * 100}%` }}
                  ></div>
                </div>
                <div className="flex text-xs text-gray-500">
                  {'★'.repeat(mockProgress.level)}
                  {'☆'.repeat(mockProgress.maxLevel - mockProgress.level)}
                  <span className="ml-2">Road Guardian Level</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Reports */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Recent Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {mockReports.map((report) => (
                  <div key={report.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      <div>
                        <div className="font-medium text-sm">{report.location}</div>
                        <div className="text-xs text-gray-500 flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {report.timeAgo}
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(report.status)}>
                      {getStatusText(report.status)}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
