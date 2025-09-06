import { useState } from "react";
import { Search, MapPin, Users, Settings } from "lucide-react";
import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import {
  mockEvents,
  seasons,
  getCountryFlag,
} from "../data/mockData";
import EventResultsScreen from "./EventResultsScreen";
import SearchScreen from "./SearchScreen";
import { useApp } from "../App";

type ViewType = "main" | "eventResults" | "search";

export default function BrowseSection() {
  const [selectedSeason, setSelectedSeason] =
    useState("Season 8");
  const [currentView, setCurrentView] =
    useState<ViewType>("main");
  const [selectedEventId, setSelectedEventId] =
    useState<string>("");
  const [searchTerm, setSearchTerm] = useState("");
  const { theme, setShowSettings } = useApp();

  const filteredEvents = mockEvents
    .filter((event) => event.season === selectedSeason)
    .filter((event) => {
      if (!searchTerm) return true;
      const searchLower = searchTerm.toLowerCase();
      return (
        event.name.toLowerCase().includes(searchLower) ||
        event.location.toLowerCase().includes(searchLower)
      );
    });

  if (currentView === "eventResults") {
    return (
      <EventResultsScreen
        eventId={selectedEventId}
        onBack={() => setCurrentView("main")}
      />
    );
  }

  if (currentView === "search") {
    return (
      <SearchScreen onBack={() => setCurrentView("main")} />
    );
  }

  return (
    <div className="min-h-screen">
      {/* Top App Bar */}
      <div
        className={`sticky top-0 border-b z-10 ${
          theme === "dark"
            ? "bg-background border-white/10"
            : "bg-background border-border"
        }`}
      >
        <div className="flex items-center justify-between p-4">
          <h1 className="text-xl font-medium">Browse Races</h1>
          <div className="flex space-x-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setCurrentView("search")}
              className={
                theme === "dark"
                  ? "text-white hover:bg-white/10"
                  : "text-foreground hover:bg-accent"
              }
            >
              <Search size={20} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSettings(true)}
              className={
                theme === "dark"
                  ? "text-white hover:bg-white/10"
                  : "text-foreground hover:bg-accent"
              }
            >
              <Settings size={20} />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Season Selector */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium">Select Season</h2>
          <div className="flex space-x-2 overflow-x-auto pb-2">
            {seasons.map((season) => (
              <Badge
                key={season}
                variant={
                  selectedSeason === season
                    ? "default"
                    : "secondary"
                }
                className={`cursor-pointer whitespace-nowrap px-4 py-2 ${
                  selectedSeason === season
                    ? theme === "dark"
                      ? "bg-primary text-primary-foreground hover:bg-primary/90"
                      : "bg-accent text-accent-foreground hover:bg-accent/90"
                    : theme === "dark"
                      ? "bg-card text-white hover:bg-white/10"
                      : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
                onClick={() => setSelectedSeason(season)}
              >
                {season}
              </Badge>
            ))}
          </div>
        </div>

        {/* Search Bar */}
        <div className="space-y-3">
          <div className="relative">
            <Search
              className={`absolute left-3 top-1/2 transform -translate-y-1/2 ${
                theme === "dark"
                  ? "text-muted-foreground"
                  : "text-muted-foreground"
              }`}
              size={16}
            />
            <Input
              type="text"
              placeholder="Search races by name or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`pl-10 ${
                theme === "dark"
                  ? "bg-card border-white/10 text-white placeholder:text-muted-foreground focus:border-primary"
                  : "bg-input border-border text-foreground placeholder:text-muted-foreground focus:border-primary"
              }`}
            />
          </div>
        </div>

        {/* Races List */}
        <div className="space-y-3">
          <h2 className="text-lg font-medium">Races</h2>
          <div className="space-y-3">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                className={`p-4 cursor-pointer transition-colors min-h-[56px] ${
                  theme === "dark"
                    ? "bg-card border-white/10 hover:bg-white/5"
                    : "bg-card border-border hover:bg-accent/50"
                }`}
                onClick={() => {
                  setSelectedEventId(event.id);
                  setCurrentView("eventResults");
                }}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3
                        className={`font-medium ${theme === "dark" ? "text-white" : "text-foreground"}`}
                      >
                        {event.name}
                      </h3>
                      <p
                        className={`text-sm ${theme === "dark" ? "text-muted-foreground" : "text-muted-foreground"}`}
                      >
                        {event.date}
                      </p>
                    </div>
                    <Badge
                      className={
                        theme === "dark"
                          ? "bg-primary text-primary-foreground"
                          : "bg-accent text-accent-foreground"
                      }
                    >
                      {event.season}
                    </Badge>
                  </div>

                  <div className="flex items-center justify-between">
                    <div
                      className={`flex items-center space-x-2 ${theme === "dark" ? "text-muted-foreground" : "text-muted-foreground"}`}
                    >
                      <MapPin size={16} />
                      <span className="text-sm">
                        {getCountryFlag(event.countryCode)}{" "}
                        {event.location}
                      </span>
                    </div>

                    <div
                      className={`flex items-center space-x-1 ${theme === "dark" ? "text-muted-foreground" : "text-muted-foreground"}`}
                    >
                      <Users size={16} />
                      <span className="text-sm">
                        {event.participantCount} athletes
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}