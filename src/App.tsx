import { useState, createContext, useContext } from 'react';
import { Search, Trophy } from 'lucide-react';
import { cn } from './components/ui/utils';
import BrowseSection from './components/BrowseSection';
import MyRacesSection from './components/MyRacesSection';
import SettingsSection from './components/SettingsSection';

type TabType = 'browse' | 'races';
type Theme = 'light' | 'dark';
type Language = 'en' | 'zh';

interface AppContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: Language;
  setLanguage: (language: Language) => void;
  showSettings: boolean;
  setShowSettings: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('browse');
  const [theme, setTheme] = useState<Theme>('dark');
  const [language, setLanguage] = useState<Language>('en');
  const [showSettings, setShowSettings] = useState(false);

  const tabs = [
    { id: 'browse' as TabType, label: 'Browse', icon: Search },
    { id: 'races' as TabType, label: 'My Races', icon: Trophy }
  ];

  const contextValue: AppContextType = {
    theme,
    setTheme,
    language,
    setLanguage,
    showSettings,
    setShowSettings
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className={cn("min-h-screen", theme === 'dark' ? 'dark bg-hyrox-primary text-white' : 'bg-white text-black')}>
        {/* Main Content */}
        <div className="pb-20">
          {showSettings ? (
            <SettingsSection />
          ) : (
            <>
              {activeTab === 'browse' && <BrowseSection />}
              {activeTab === 'races' && <MyRacesSection />}
            </>
          )}
        </div>

        {/* Bottom Navigation - Only show when not in settings */}
        {!showSettings && (
          <div className={cn(
            "fixed bottom-0 left-0 right-0 border-t",
            theme === 'dark' ? 'bg-hyrox-secondary border-white/10' : 'bg-card border-border'
          )}>
            <div className="flex items-center justify-around h-20 max-w-md mx-auto">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex flex-col items-center justify-center space-y-1 p-2 rounded-lg transition-colors",
                      isActive 
                        ? "text-hyrox-yellow" 
                        : theme === 'dark' 
                          ? "text-hyrox-secondary hover:text-white"
                          : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon size={24} />
                    <span className="text-xs">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AppContext.Provider>
  );
}