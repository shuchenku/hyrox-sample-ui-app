import { useState } from 'react';
import { Trophy, TrendingUp, MoreVertical, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import RaceAnalysisScreen from './RaceAnalysisScreen';
import { useApp } from '../App';

type ViewType = 'main' | 'analysis';

export default function MyRacesSection() {
  const [currentView, setCurrentView] = useState<ViewType>('main');
  const [selectedRaceId, setSelectedRaceId] = useState<string>('');
  const { theme, setShowSettings } = useApp();
  const [savedRaces] = useState([
    {
      id: '1',
      eventName: 'S8 2024 Chicago Navy Pier',
      date: '2024-03-15',
      time: '1:05:48',
      rank: 156,
      division: 'Elite Women',
      ageGroup: '25-29',
      isPersonalBest: true
    },
    {
      id: '2',
      eventName: 'S7 2023 New York',
      date: '2023-11-12',
      time: '1:08:22',
      rank: 189,
      division: 'Elite Women',
      ageGroup: '25-29',
      isPersonalBest: false
    }
  ]);

  if (currentView === 'analysis') {
    return (
      <RaceAnalysisScreen 
        raceId={selectedRaceId}
        onBack={() => setCurrentView('main')}
      />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Top App Bar */}
      <div className={`sticky top-0 border-b z-10 ${
        theme === 'dark' ? 'bg-background border-white/10' : 'bg-background border-border'
      }`}>
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-medium">My Races</h1>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
            >
              <MoreVertical size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(true)}
              className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
            >
              <Settings size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {savedRaces.length === 0 ? (
          // Empty State
          <div className="flex flex-col items-center justify-center py-16 space-y-4">
            <div className={`w-24 h-24 rounded-full flex items-center justify-center ${
              theme === 'dark' ? 'bg-hyrox-secondary' : 'bg-secondary'
            }`}>
              <Trophy size={40} className="text-hyrox-yellow" />
            </div>
            <div className="text-center space-y-2">
              <h2 className="text-xl font-medium">No races saved yet</h2>
              <p className={theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'}>Browse races to save your race results</p>
            </div>
            <Button className="bg-hyrox-yellow text-black hover:bg-hyrox-yellow/90">
              Browse Races
            </Button>
          </div>
        ) : (
          // Saved Races List
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-medium">Saved Races ({savedRaces.length})</h2>
              <Button
                variant="ghost"
                size="sm"
                className={theme === 'dark' ? 'text-hyrox-secondary hover:text-white' : 'text-muted-foreground hover:text-foreground'}
              >
                Sort by Date
              </Button>
            </div>

            <div className="space-y-3">
              {savedRaces.map((race) => (
                <Card
                  key={race.id}
                  className={`p-4 ${
                    theme === 'dark' 
                      ? 'bg-hyrox-secondary border-white/10' 
                      : 'bg-card border-border'
                  }`}
                >
                  <div className="space-y-4">
                    {/* Header */}
                    <div className="flex items-start justify-between">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2">
                          <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{race.eventName}</h3>
                          {race.isPersonalBest && (
                            <Badge className="bg-hyrox-success text-white text-xs">PB</Badge>
                          )}
                        </div>
                        <p className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>{race.date}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className={theme === 'dark' ? 'text-hyrox-secondary hover:text-white' : 'text-muted-foreground hover:text-foreground'}
                      >
                        <MoreVertical size={16} />
                      </Button>
                    </div>

                    {/* Performance Summary */}
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-lg font-bold text-hyrox-yellow">{race.time}</div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Total Time</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-lg font-bold ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>#{race.rank}</div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Overall Rank</div>
                      </div>
                      <div className="text-center">
                        <div className={`text-sm ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{race.division}</div>
                        <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>{race.ageGroup}</div>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex space-x-2">
                      <Button
                        onClick={() => {
                          setSelectedRaceId(race.id);
                          setCurrentView('analysis');
                        }}
                        className="flex-1 bg-hyrox-yellow text-black hover:bg-hyrox-yellow/90"
                      >
                        <TrendingUp size={16} className="mr-2" />
                        View Analysis
                      </Button>
                      <Button
                        variant="outline"
                        className={`px-4 ${
                          theme === 'dark' 
                            ? 'border-white/20 text-white hover:bg-white/10'
                            : 'border-border text-foreground hover:bg-accent'
                        }`}
                      >
                        Share
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {/* Performance Trends Button */}
            <Card className={`p-4 ${
              theme === 'dark' 
                ? 'bg-hyrox-secondary border-white/10' 
                : 'bg-card border-border'
            }`}>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>Performance Trends</h3>
                  <p className={`text-sm ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>Compare your races over time</p>
                </div>
                <Button
                  variant="outline"
                  className="border-hyrox-yellow text-hyrox-yellow hover:bg-hyrox-yellow hover:text-black"
                >
                  View Trends
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
}