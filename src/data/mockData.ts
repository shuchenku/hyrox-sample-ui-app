export interface Athlete {
  id: string;
  name: string;
  nationality: string;
  countryCode: string;
  age: number;
  gender: 'M' | 'F';
  division: string;
}

export interface StationResult {
  stationName: string;
  time: string;
  rank: number;
  percentile: number;
}

export interface RaceResult {
  id: string;
  athleteId: string;
  athlete: Athlete;
  eventId: string;
  bib: string;
  overallRank: number;
  divisionRank: number;
  ageGroupRank: number;
  ageGroup: string;
  totalTime: string;
  runTime: string;
  workoutTime: string;
  roxzoneTime: string;
  stations: StationResult[];
  runSplits: string[];
}

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  countryCode: string;
  season: string;
  participantCount: number;
}

export const mockAthletes: Athlete[] = [
  {
    id: '1',
    name: 'Hunter McIntyre',
    nationality: 'United States',
    countryCode: 'US',
    age: 31,
    gender: 'M',
    division: 'Pro'
  },
  {
    id: '2',
    name: 'Lauren Weeks',
    nationality: 'United States',
    countryCode: 'US',
    age: 29,
    gender: 'F',
    division: 'Pro'
  },
  {
    id: '3',
    name: 'James Kelly',
    nationality: 'United Kingdom',
    countryCode: 'GB',
    age: 28,
    gender: 'M',
    division: 'Open'
  },
  {
    id: '4',
    name: 'Emma Cary',
    nationality: 'Australia',
    countryCode: 'AU',
    age: 26,
    gender: 'F',
    division: 'Open'
  },
  {
    id: '5',
    name: 'Marco Weber',
    nationality: 'Germany',
    countryCode: 'DE',
    age: 33,
    gender: 'M',
    division: 'Open'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    name: 'S8 2024 Chicago Navy Pier',
    date: '2024-03-15',
    location: 'Chicago, IL',
    countryCode: 'US',
    season: 'Season 8',
    participantCount: 1250
  },
  {
    id: '2',
    name: 'S8 2024 London ExCeL',
    date: '2024-04-20',
    location: 'London',
    countryCode: 'GB',
    season: 'Season 8',
    participantCount: 1800
  },
  {
    id: '3',
    name: 'S8 2024 Hamburg',
    date: '2024-05-18',
    location: 'Hamburg',
    countryCode: 'DE',
    season: 'Season 8',
    participantCount: 1650
  },
  {
    id: '4',
    name: 'S7 2023 New York',
    date: '2023-11-12',
    location: 'New York, NY',
    countryCode: 'US',
    season: 'Season 7',
    participantCount: 2100
  }
];

export const mockStations = [
  'SkiErg',
  'Sled Push',
  'Sled Pull',
  'Burpee Broad Jump',
  'Rowing',
  'Farmers Carry',
  'Sandbag Lunges',
  'Wall Balls'
];

export const mockRaceResults: RaceResult[] = [
  {
    id: '1',
    athleteId: '1',
    athlete: mockAthletes[0],
    eventId: '1',
    bib: 'E001',
    overallRank: 1,
    divisionRank: 1,
    ageGroupRank: 1,
    ageGroup: '30-34',
    totalTime: '58:32',
    runTime: '35:12',
    workoutTime: '18:45',
    roxzoneTime: '4:35',
    stations: [
      { stationName: 'SkiErg', time: '2:45', rank: 1, percentile: 95 },
      { stationName: 'Sled Push', time: '2:12', rank: 2, percentile: 92 },
      { stationName: 'Sled Pull', time: '3:15', rank: 1, percentile: 96 },
      { stationName: 'Burpee Broad Jumps', time: '3:45', rank: 3, percentile: 89 },
      { stationName: 'Row', time: '2:58', rank: 1, percentile: 94 },
      { stationName: 'Farmers Carry', time: '1:35', rank: 1, percentile: 97 },
      { stationName: 'Sandbag Lunges', time: '1:48', rank: 2, percentile: 91 },
      { stationName: 'Wall Balls', time: '0:27', rank: 1, percentile: 98 }
    ],
    runSplits: ['4:15', '4:22', '4:18', '4:25', '4:19', '4:28', '4:31', '4:34']
  },
  {
    id: '2',
    athleteId: '2',
    athlete: mockAthletes[1],
    eventId: '1',
    bib: 'E002',
    overallRank: 1,
    divisionRank: 1,
    ageGroupRank: 1,
    ageGroup: '25-29',
    totalTime: '1:05:48',
    runTime: '39:22',
    workoutTime: '21:15',
    roxzoneTime: '5:11',
    stations: [
      { stationName: 'SkiErg', time: '3:12', rank: 1, percentile: 94 },
      { stationName: 'Sled Push', time: '2:58', rank: 1, percentile: 91 },
      { stationName: 'Sled Pull', time: '3:45', rank: 2, percentile: 88 },
      { stationName: 'Burpee Broad Jumps', time: '4:22', rank: 1, percentile: 93 },
      { stationName: 'Row', time: '3:15', rank: 1, percentile: 95 },
      { stationName: 'Farmers Carry', time: '1:52', rank: 1, percentile: 96 },
      { stationName: 'Sandbag Lunges', time: '2:18', rank: 1, percentile: 92 },
      { stationName: 'Wall Balls', time: '0:33', rank: 1, percentile: 97 }
    ],
    runSplits: ['4:45', '4:52', '4:48', '4:55', '4:49', '4:58', '5:02', '5:05']
  }
];

export const seasons = ['Season 8', 'Season 7', 'Season 6', 'Season 5'];

// Official Hyrox Divisions
export const divisions = [
  'Pro',
  'Open', 
  'Pro Doubles',
  'Open Doubles',
  'Pro Relay',
  'Open Relay'
];

// Age Groups for Individual Competition
export const individualAgeGroups = [
  '16-24',
  '25-29', 
  '30-34',
  '35-39',
  '40-44',
  '45-49',
  '50-54',
  '55-59',
  '60-64',
  '65-69',
  '70+'
];

// Age Groups for Doubles Competition  
export const doublesAgeGroups = [
  '16-29',
  '30-39',
  '40-49', 
  '50-59',
  '60-70+'
];

// Workout stations for filtering
export const workoutStations = [
  'Total',
  'Total Run',
  'SkiErg',
  'Sled Push', 
  'Sled Pull',
  'Burpee Broad Jumps',
  'Row',
  'Farmers Carry',
  'Sandbag Lunges',
  'Wall Balls'
];

export const getCountryFlag = (countryCode: string): string => {
  const flags: { [key: string]: string } = {
    'US': '🇺🇸',
    'GB': '🇬🇧',
    'DE': '🇩🇪',
    'AU': '🇦🇺',
    'FR': '🇫🇷',
    'CA': '🇨🇦',
    'ES': '🇪🇸',
    'IT': '🇮🇹',
    'NL': '🇳🇱',
    'SE': '🇸🇪'
  };
  return flags[countryCode] || '🏁';
};