import { useState } from 'react';
import { ArrowLeft, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockEvents, mockRaceResults, divisions, individualAgeGroups, doublesAgeGroups, workoutStations, getCountryFlag } from '../data/mockData';
import AthleteDetailScreen from './AthleteDetailScreen';
import { useApp } from '../App';

interface EventResultsScreenProps {
  eventId: string;
  onBack: () => void;
}

type ViewType = 'results' | 'athleteDetail';

export default function EventResultsScreen({ eventId, onBack }: EventResultsScreenProps) {
  const [currentView, setCurrentView] = useState<ViewType>('results');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [selectedAgeGroup, setSelectedAgeGroup] = useState<string>('All');
  const [selectedWorkout, setSelectedWorkout] = useState<string>('Total');
  const { theme } = useApp();

  const event = mockEvents.find(e => e.id === eventId);
  const results = mockRaceResults.filter(result => result.eventId === eventId);

  // Get appropriate age groups based on selected division
  const getAgeGroups = () => {
    if (selectedDivision.includes('Doubles')) {
      return doublesAgeGroups;
    }
    return individualAgeGroups;
  };

  if (currentView === 'athleteDetail') {
    return (
      <AthleteDetailScreen 
        athleteId={selectedAthleteId}
        onBack={() => setCurrentView('results')}
      />
    );
  }

  if (!event) {
    return (
      <div className="p-4">
        <Button onClick={onBack} variant="ghost" className="text-white">
          <ArrowLeft size={20} className="mr-2" />
          Back
        </Button>
        <p className="text-center mt-8">Event not found</p>
      </div>
    );
  }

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
              <h1 className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{event.name}</h1>
              <p className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>{event.date}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filter Bar */}
      <div className={`sticky top-16 border-b p-4 z-10 ${
        theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
      }`}>
        <div className="space-y-3">
          <div className="flex space-x-2 overflow-x-auto pb-2">
            <Select value={selectedDivision} onValueChange={setSelectedDivision}>
              <SelectTrigger className={`w-40 ${
                theme === 'dark' ? 'bg-hyrox-primary border-white/20' : 'bg-background border-border'
              }`}>
                <SelectValue placeholder="Division" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Divisions</SelectItem>
                {divisions.map(division => (
                  <SelectItem key={division} value={division}>{division}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedAgeGroup} onValueChange={setSelectedAgeGroup}>
              <SelectTrigger className={`w-32 ${
                theme === 'dark' ? 'bg-hyrox-primary border-white/20' : 'bg-background border-border'
              }`}>
                <SelectValue placeholder="Age Group" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Ages</SelectItem>
                {getAgeGroups().map(ageGroup => (
                  <SelectItem key={ageGroup} value={ageGroup}>{ageGroup}</SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedWorkout} onValueChange={setSelectedWorkout}>
              <SelectTrigger className={`w-36 ${
                theme === 'dark' ? 'bg-hyrox-primary border-white/20' : 'bg-background border-border'
              }`}>
                <SelectValue placeholder="Workout" />
              </SelectTrigger>
              <SelectContent>
                {workoutStations.map(workout => (
                  <SelectItem key={workout} value={workout}>{workout}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          
          <Button 
            variant="ghost" 
            size="sm"
            className={theme === 'dark' ? 'text-hyrox-secondary hover:text-white' : 'text-muted-foreground hover:text-foreground'}
          >
            Clear filters
          </Button>
        </div>
      </div>

      {/* Results Table */}
      <div className="p-4">
        <div className="space-y-2">
          {/* Header */}
          <div className={`grid grid-cols-7 gap-2 p-3 rounded-lg text-xs font-medium ${
            theme === 'dark' ? 'bg-hyrox-secondary text-hyrox-secondary' : 'bg-card text-muted-foreground'
          }`}>
            <div>Rank</div>
            <div className="col-span-2">Name</div>
            <div>Bib</div>
            <div>Division</div>
            <div>Age Group</div>
            <div>Time</div>
          </div>

          {/* Results */}
          {results.map((result, index) => (
            <Card
              key={result.id}
              className={`p-3 cursor-pointer transition-colors ${
                theme === 'dark' 
                  ? `border-white/10 ${index % 2 === 0 ? 'bg-hyrox-primary' : 'bg-hyrox-secondary'} hover:bg-hyrox-yellow/10`
                  : `border-border ${index % 2 === 0 ? 'bg-background' : 'bg-card'} hover:bg-accent/50`
              }`}
              onClick={() => {
                setSelectedAthleteId(result.athleteId);
                setCurrentView('athleteDetail');
              }}
            >
              <div className="grid grid-cols-7 gap-2 items-center text-sm">
                <div className="font-medium text-hyrox-yellow">#{result.overallRank}</div>
                <div className="col-span-2">
                  <div className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{result.athlete.name}</div>
                  <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>
                    {getCountryFlag(result.athlete.countryCode)} {result.athlete.nationality}
                  </div>
                </div>
                <div className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>{result.bib}</div>
                <div className={`text-xs ${theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}`}>{result.athlete.division}</div>
                <div className={theme === 'dark' ? 'text-hyrox-secondary' : 'text-muted-foreground'}>{result.ageGroup}</div>
                <div className={`font-medium ${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{result.totalTime}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}