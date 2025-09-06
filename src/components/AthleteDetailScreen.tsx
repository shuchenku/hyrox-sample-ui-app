import { useState } from 'react';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { useApp } from '../App';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { mockAthletes, mockRaceResults, getCountryFlag } from '../data/mockData';

interface AthleteDetailScreenProps {
  athleteId: string;
  onBack: () => void;
}

export default function AthleteDetailScreen({ athleteId, onBack }: AthleteDetailScreenProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const { theme } = useApp();
  
  const athlete = mockAthletes.find(a => a.id === athleteId);
  const result = mockRaceResults.find(r => r.athleteId === athleteId);

  if (!athlete || !result) {
    return (
      <div className="p-4">
        <Button onClick={onBack} variant="ghost" className={theme === 'dark' ? 'text-white' : 'text-foreground'}>
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Button>
        <p className="text-center mt-8">Athlete not found</p>
      </div>
    );
  }

  // Prepare chart data
  const timeBreakdownData = [
    { name: 'Running', value: 35.2, color: '#FFCC00' },
    { name: 'Workouts', value: 18.8, color: '#FF6B00' },
    { name: 'Roxzone', value: 4.6, color: '#B0B0B0' }
  ];

  const stationData = result.stations.map(station => ({
    name: station.stationName.replace(' ', '\n'),
    time: parseFloat(station.time.replace(':', '.')),
    percentile: station.percentile
  }));

  const runSplitData = result.runSplits.map((time, index) => ({
    run: `R${index + 1}`,
    time: parseFloat(time.replace(':', '.'))
  }));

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
            <h1 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{athlete.name}</h1>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
          >
            <Bookmark size={20} />
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Athlete Header */}
        <Card className={`p-4 ${
          theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
        }`}>
          <div className="space-y-3">
            <div>
              <h2 className={`text-xl font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{athlete.name}</h2>
              <p className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>
                {getCountryFlag(athlete.countryCode)} {athlete.nationality}
              </p>
            </div>
            <div className="flex space-x-2">
              <Badge className="bg-hyrox-yellow text-black">{athlete.division}</Badge>
              <Badge className={`text-white ${
                theme === 'dark' ? 'bg-hyrox-primary' : 'bg-secondary text-secondary-foreground'
              }`}>Age {athlete.age}</Badge>
              <Badge className={`text-white ${
                theme === 'dark' ? 'bg-hyrox-primary' : 'bg-secondary text-secondary-foreground'
              }`}>{athlete.gender}</Badge>
            </div>
          </div>
        </Card>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className={`grid w-full grid-cols-3 ${
            theme === 'dark' ? 'bg-hyrox-secondary' : 'bg-hyrox-yellow'
          }`}>
            <TabsTrigger value="overview" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Overview
            </TabsTrigger>
            <TabsTrigger value="stations" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Stations
            </TabsTrigger>
            <TabsTrigger value="running" className="data-[state=active]:bg-hyrox-yellow data-[state=active]:text-black">
              Running
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Race Summary */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Race Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-hyrox-yellow">{result.totalTime}</div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Total Time</div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Overall Rank:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{result.overallRank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Division Rank:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{result.divisionRank}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>Age Group Rank:</span>
                    <span className={theme === 'dark' ? 'text-white' : 'text-foreground'}>#{result.ageGroupRank}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Time Breakdown Chart */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Time Breakdown</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={timeBreakdownData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}min`}
                    >
                      {timeBreakdownData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="stations" className="space-y-4">
            {result.stations.map((station) => (
              <Card key={station.stationName} className={`p-4 ${
                theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{station.stationName}</h4>
                    <p className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Time: {station.time}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-hyrox-yellow font-medium">Rank #{station.rank}</div>
                    <Badge 
                      className={`${
                        station.percentile >= 90 ? 'bg-hyrox-success' : 
                        station.percentile >= 70 ? 'bg-hyrox-yellow text-black' : 
                        'bg-hyrox-orange'
                      } text-white`}
                    >
                      {station.percentile}th percentile
                    </Badge>
                  </div>
                </div>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="running" className="space-y-6">
            {/* Run Splits Chart */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Run Splits</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={runSplitData}>
                    <CartesianGrid strokeDasharray="3 3" stroke={theme === 'dark' ? '#444' : '#e2e8f0'} />
                    <XAxis dataKey="run" stroke={theme === 'dark' ? '#B0B0B0' : '#64748b'} />
                    <YAxis stroke={theme === 'dark' ? '#B0B0B0' : '#64748b'} />
                    <Bar dataKey="time" fill="#FFCC00" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>

            {/* Run Summary */}
            <Card className={`p-4 ${
              theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
            }`}>
              <h3 className={`font-medium mb-4 ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Running Summary</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-lg font-bold text-hyrox-yellow">{result.runTime}</div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Total Run Time</div>
                </div>
                <div>
                  <div className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>4:24</div>
                  <div className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Average Pace/km</div>
                </div>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}