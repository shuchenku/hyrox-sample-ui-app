import { useState } from 'react';
import { ArrowLeft, Share } from 'lucide-react';
import { useApp } from '../App';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  ResponsiveContainer, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  Radar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line
} from 'recharts';

interface RaceAnalysisScreenProps {
  raceId: string;
  onBack: () => void;
}

export default function RaceAnalysisScreen({ raceId, onBack }: RaceAnalysisScreenProps) {
  const [activeTab, setActiveTab] = useState('summary');
  const { theme } = useApp();

  // Mock race data
  const raceData = {
    id: raceId,
    eventName: 'S8 2024 Chicago Navy Pier',
    date: '2024-03-15',
    totalTime: '1:05:48',
    overallRank: 156,
    divisionRank: 12,
    ageGroupRank: 8,
    isPersonalBest: true
  };

  // Spider chart data for performance overview
  const performanceData = [
    { station: 'SkiErg', percentile: 85, fullMark: 100 },
    { station: 'Sled Push', percentile: 72, fullMark: 100 },
    { station: 'Sled Pull', percentile: 90, fullMark: 100 },
    { station: 'Burpees', percentile: 68, fullMark: 100 },
    { station: 'Rowing', percentile: 88, fullMark: 100 },
    { station: 'Farmers', percentile: 95, fullMark: 100 },
    { station: 'Lunges', percentile: 78, fullMark: 100 },
    { station: 'Wall Balls', percentile: 82, fullMark: 100 }
  ];

  // Percentile comparison data
  const percentileData = [
    { metric: 'Overall Time', percentile: 75, color: '#FFCC00' },
    { metric: 'SkiErg', percentile: 85, color: '#FF6B00' },
    { metric: 'Sled Push', percentile: 72, color: '#00D46A' },
    { metric: 'Sled Pull', percentile: 90, color: '#FFCC00' },
    { metric: 'Burpees', percentile: 68, color: '#FF4444' },
    { metric: 'Rowing', percentile: 88, color: '#FFCC00' },
    { metric: 'Farmers', percentile: 95, color: '#00D46A' },
    { metric: 'Lunges', percentile: 78, color: '#FF6B00' },
    { metric: 'Wall Balls', percentile: 82, color: '#FFCC00' },
    { metric: 'Run Time', percentile: 80, color: '#FFCC00' }
  ];

  // Run pace variation data
  const runPaceData = [
    { run: 'R1', pace: 4.45, average: 4.52 },
    { run: 'R2', pace: 4.52, average: 4.52 },
    { run: 'R3', pace: 4.48, average: 4.52 },
    { run: 'R4', pace: 4.55, average: 4.52 },
    { run: 'R5', pace: 4.49, average: 4.52 },
    { run: 'R6', pace: 4.58, average: 4.52 },
    { run: 'R7', pace: 5.02, average: 4.52 },
    { run: 'R8', pace: 5.05, average: 4.52 }
  ];

  const getPercentileColor = (percentile: number) => {
    if (percentile >= 90) return 'bg-hyrox-success';
    if (percentile >= 70) return 'bg-hyrox-yellow';
    if (percentile >= 50) return 'bg-hyrox-orange';
    return 'bg-hyrox-error';
  };

  return (
    <div className="min-h-screen">
      {/* Top App Bar */}
      <div className={`sticky top-0 border-b z-10 ${
        theme === 'dark' ? 'bg-hyrox-primary border-white/10' : 'bg-background border-border'
      }`}>
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <Button 
              onClick={onBack} 
              variant="ghost" 
              size="icon"
              className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
            >
              <ArrowLeft size={20} />
            </Button>
            <div>
              <h1 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{raceData.eventName}</h1>
              <p className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>{raceData.date}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
          >
            <Share size={20} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={`grid w-full grid-cols-4 text-xs ${
            theme === 'dark' ? 'bg-hyrox-secondary' : 'bg-hyrox-yellow'
          }`}>
            <TabsTrigger value="summary" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Summary
            </TabsTrigger>
            <TabsTrigger value="comparisons" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Compare
            </TabsTrigger>
            <TabsTrigger value="trends" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Trends
            </TabsTrigger>
            <TabsTrigger value="stations" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Stations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="summary" className="space-y-6">
            {/* Performance Overview */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Performance Overview</h3>
              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-hyrox-yellow">{raceData.totalTime}</div>
                  <div className="text-sm text-hyrox-secondary">Total Time</div>
                  {raceData.isPersonalBest && (
                    <Badge className="bg-hyrox-success text-white text-xs mt-1">Personal Best</Badge>
                  )}
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Overall:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{raceData.overallRank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Division:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{raceData.divisionRank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Age Group:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{raceData.ageGroupRank}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Spider Chart */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Performance vs Division Average</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={performanceData}>
                    <PolarGrid stroke={theme === 'dark' ? '#444' : '#e2e8f0'} />
                    <PolarAngleAxis dataKey="station" tick={{ fill: theme === 'dark' ? '#B0B0B0' : '#64748b', fontSize: 12 }} />
                    <PolarRadiusAxis 
                      angle={90} 
                      domain={[0, 100]} 
                      tick={{ fill: theme === 'dark' ? '#B0B0B0' : '#64748b', fontSize: 10 }} 
                    />
                    <Radar
                      name="Performance"
                      dataKey="percentile"
                      stroke="#FFCC00"
                      fill="#FFCC00"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="comparisons" className="space-y-6">
            {/* Percentile Bars */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Performance Percentiles</h3>
              <div className="space-y-3">
                {percentileData.map((item) => (
                  <div key={item.metric} className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>{item.metric}</span>
                      <span className="text-hyrox-yellow">{item.percentile}%</span>
                    </div>
                    <div className={`w-full rounded-full h-2 ${
                      theme === 'dark' ? 'bg-hyrox-primary' : 'bg-muted'
                    }`}>
                      <div
                        className={`h-2 rounded-full ${getPercentileColor(item.percentile)}`}
                        style={{ width: `${item.percentile}%` }}
                      ></div>
                    </div>
                    <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
                      Faster than {item.percentile}% of athletes
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            {/* Run Pace Variation */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Run Pace Variation</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={runPaceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#444' : '#e2e8f0'} />
                    <XAxis dataKey="run" stroke={theme === 'dark' ? '#B0B0B0' : '#64748b'} />
                    <YAxis stroke={theme === 'dark' ? '#B0B0B0' : '#64748b'} />
                    <Line 
                      type="monotone" 
                      dataKey="pace" 
                      stroke="#FFCC00" 
                      strokeWidth={2}
                      dot={{ fill: '#FFCC00' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="average" 
                      stroke={theme === 'dark' ? '#B0B0B0' : '#64748b'} 
                      strokeDasharray="5 5"
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-2 text-center">
                <Badge className={`text-white ${
                  theme === 'dark' ? 'bg-hyrox-primary' : 'bg-secondary text-secondary-foreground'
                }`}>
                  3.2% pace variation
                </Badge>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="stations" className="space-y-4">
            {performanceData.map((station) => (
              <Card key={station.station} className={`p-4 ${
                theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
              }`}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{station.station}</h4>
                    <Badge 
                      className={`${getPercentileColor(station.percentile)} text-white`}
                    >
                      {station.percentile}th percentile
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-3 gap-3 text-sm">
                    <div>
                      <div className="text-hyrox-yellow font-medium">3:12</div>
                      <div className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Time</div>
                    </div>
                    <div>
                      <div className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>#12</div>
                      <div className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Division Rank</div>
                    </div>
                    <div>
                      <div className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>-8 sec</div>
                      <div className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>vs Average</div>
                    </div>
                  </div>

                  <div className={`w-full rounded-full h-2 ${
                    theme === 'dark' ? 'bg-hyrox-primary' : 'bg-muted'
                  }`}>
                    <div
                      className={`h-2 rounded-full ${getPercentileColor(station.percentile)}`}
                      style={{ width: `${station.percentile}%` }}
                    ></div>
                  </div>
                  
                  <p className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
                    Faster than {station.percentile}% of athletes in your division
                  </p>
                </div>
              </Card>
            ))}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}