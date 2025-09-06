import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card } from './ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { mockAthletes, mockRaceResults, mockEvents, divisions, getCountryFlag } from '../data/mockData';
import AthleteDetailScreen from './AthleteDetailScreen';
import { useApp } from '../App';

interface SearchScreenProps {
  onBack: () => void;
}

type ViewType = 'search' | 'athleteDetail';

export default function SearchScreen({ onBack }: SearchScreenProps) {
  const [currentView, setCurrentView] = useState<ViewType>('search');
  const [selectedAthleteId, setSelectedAthleteId] = useState<string>('');
  const [searchForm, setSearchForm] = useState({
    race: '',
    division: '',
    lastName: '',
    firstName: '',
    bibNumber: ''
  });
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const { theme } = useApp();

  if (currentView === 'athleteDetail') {
    return (
      <AthleteDetailScreen 
        athleteId={selectedAthleteId}
        onBack={() => setCurrentView('search')}
      />
    );
  }

  const handleInputChange = (field: string, value: string) => {
    setSearchForm(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSearch = () => {
    // Mock search logic - filter athletes based on form inputs
    let filteredAthletes = mockAthletes;

    if (searchForm.lastName) {
      filteredAthletes = filteredAthletes.filter(athlete => 
        athlete.name.toLowerCase().includes(searchForm.lastName.toLowerCase())
      );
    }

    if (searchForm.firstName) {
      filteredAthletes = filteredAthletes.filter(athlete => 
        athlete.name.toLowerCase().includes(searchForm.firstName.toLowerCase())
      );
    }

    if (searchForm.division && searchForm.division !== 'All') {
      filteredAthletes = filteredAthletes.filter(athlete => 
        athlete.division === searchForm.division
      );
    }

    if (searchForm.bibNumber) {
      const result = mockRaceResults.find(r => 
        r.bib.toLowerCase().includes(searchForm.bibNumber.toLowerCase())
      );
      if (result) {
        filteredAthletes = filteredAthletes.filter(athlete => athlete.id === result.athleteId);
      } else {
        filteredAthletes = [];
      }
    }

    setSearchResults(filteredAthletes);
    setHasSearched(true);
  };

  const clearForm = () => {
    setSearchForm({
      race: '',
      division: '',
      lastName: '',
      firstName: '',
      bibNumber: ''
    });
    setSearchResults([]);
    setHasSearched(false);
  };

  return (
    <div className="min-h-screen">
      {/* Top App Bar */}
      <div className={`sticky top-0 border-b z-10 ${
        theme === 'dark' ? 'bg-hyrox-primary border-white/10' : 'bg-background border-border'
      }`}>
        <div className="flex items-center space-x-3 p-4">
          <Button 
            onClick={onBack} 
            variant="ghost" 
            size="icon"
            className={theme === 'dark' ? 'text-white hover:bg-white/10' : 'text-foreground hover:bg-accent'}
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-xl font-medium">Search Athletes</h1>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Compact Search Form - Max 30% screen height */}
        <div className="space-y-3 mb-6" style={{ maxHeight: '30vh' }}>
          {/* Race Dropdown */}
          <div>
            <Select value={searchForm.race} onValueChange={(value) => handleInputChange('race', value)}>
              <SelectTrigger className={`h-11 ${theme === 'dark' ? 'bg-card border-white/20 text-white' : 'bg-input-background border-border'}`}>
                <SelectValue placeholder="Select race" className={theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Races</SelectItem>
                {mockEvents.map(event => (
                  <SelectItem key={event.id} value={event.id}>{event.name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Division Dropdown */}
          <div>
            <Select value={searchForm.division} onValueChange={(value) => handleInputChange('division', value)}>
              <SelectTrigger className={`h-11 ${theme === 'dark' ? 'bg-card border-white/20 text-white' : 'bg-input-background border-border'}`}>
                <SelectValue placeholder="Select division" className={theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Divisions</SelectItem>
                {divisions.map(division => (
                  <SelectItem key={division} value={division}>{division}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* First Name and Last Name - Side by side */}
          <div className="grid grid-cols-2 gap-3">
            <Input
              placeholder="First name"
              value={searchForm.firstName}
              onChange={(e) => handleInputChange('firstName', e.target.value)}
              className={`h-11 ${theme === 'dark' ? 'bg-card border-white/20 text-white placeholder:text-muted-foreground' : 'bg-input-background border-border placeholder:text-muted-foreground'}`}
            />
            <Input
              placeholder="Last name"
              value={searchForm.lastName}
              onChange={(e) => handleInputChange('lastName', e.target.value)}
              className={`h-11 ${theme === 'dark' ? 'bg-card border-white/20 text-white placeholder:text-muted-foreground' : 'bg-input-background border-border placeholder:text-muted-foreground'}`}
            />
          </div>

          {/* Bib Number */}
          <div>
            <Input
              placeholder="Bib number"
              value={searchForm.bibNumber}
              onChange={(e) => handleInputChange('bibNumber', e.target.value)}
              className={`h-11 ${theme === 'dark' ? 'bg-card border-white/20 text-white placeholder:text-muted-foreground' : 'bg-input-background border-border placeholder:text-muted-foreground'}`}
            />
          </div>

          {/* Search Buttons */}
          <div className="flex space-x-2 pt-4">
            <Button
              onClick={handleSearch}
              className={`flex-1 h-12 ${theme === 'dark' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}
            >
              Search
            </Button>
            <Button
              onClick={clearForm}
              variant="outline"
              className={`h-12 ${theme === 'dark' ? 'border-white/20 text-white hover:bg-white/10' : 'border-border text-accent hover:bg-accent/10'}`}
            >
              Clear
            </Button>
          </div>
        </div>

        {/* Search Results */}
        {hasSearched && (
          <div className="space-y-4">
            <h3 className="font-medium">Search Results ({searchResults.length})</h3>
            
            {searchResults.length === 0 ? (
              <Card className={`p-8 text-center ${
                theme === 'dark' ? 'bg-card border-white/10' : 'bg-card border-border'
              }`}>
                <p className={theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'}>
                  No athletes found matching your search criteria.
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {searchResults.map((athlete) => {
                  const recentResult = mockRaceResults.find(r => r.athleteId === athlete.id);
                  
                  return (
                    <Card
                      key={athlete.id}
                      className={`p-4 cursor-pointer transition-colors min-h-[56px] ${
                        theme === 'dark' 
                          ? 'bg-card border-white/10 hover:bg-white/5' 
                          : 'bg-card border-border hover:bg-accent/50'
                      }`}
                      onClick={() => {
                        setSelectedAthleteId(athlete.id);
                        setCurrentView('athleteDetail');
                      }}
                    >
                      <div className="space-y-3">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 pr-4">
                            <h4 className={`${theme === 'dark' ? 'text-white' : 'text-foreground'}`}>{athlete.name}</h4>
                            <p className={`text-sm ${theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                              {getCountryFlag(athlete.countryCode)} {athlete.nationality}
                            </p>
                          </div>
                          <Button
                            size="sm"
                            className={`${theme === 'dark' ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-accent text-accent-foreground hover:bg-accent/90'}`}
                          >
                            View Details
                          </Button>
                        </div>
                        
                        {recentResult && (
                          <div className="space-y-2">
                            <p className={`text-sm ${theme === 'dark' ? 'text-muted-foreground' : 'text-muted-foreground'}`}>
                              Recent race: S8 2024 Chicago Navy Pier (Mar 15, 2024)
                            </p>
                            <div className="flex gap-2 flex-wrap">
                              <span className={`text-xs px-2 py-1 rounded ${
                                theme === 'dark' ? 'bg-background text-white' : 'bg-secondary text-secondary-foreground'
                              }`}>
                                {athlete.division}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded ${
                                theme === 'dark' ? 'bg-background text-white' : 'bg-secondary text-secondary-foreground'
                              }`}>
                                {recentResult.ageGroup}
                              </span>
                              <span className={`text-xs px-2 py-1 rounded ${
                                theme === 'dark' ? 'bg-background text-white' : 'bg-secondary text-secondary-foreground'
                              }`}>
                                {athlete.gender}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </Card>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}