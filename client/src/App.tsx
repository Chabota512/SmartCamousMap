import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BottomNav } from "@/components/BottomNav";
import { useState, useEffect } from "react";
import LandingPage from "@/pages/LandingPage";
import DashboardPage from "@/pages/DashboardPage";
import MapPage from "@/pages/MapPage";
import RoomsPage from "@/pages/RoomsPage";
import BusinessesPage from "@/pages/BusinessesPage";
import EventsPage from "@/pages/EventsPage";
import ProfilePage from "@/pages/ProfilePage";

function Router() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'dashboard' | 'map' | 'rooms' | 'businesses' | 'events' | 'profile'>('landing');
  const [hasSeenLanding, setHasSeenLanding] = useState(false);

  useEffect(() => {
    const seen = localStorage.getItem('hasSeenLanding');
    if (seen === 'true') {
      setHasSeenLanding(true);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleGetStarted = () => {
    localStorage.setItem('hasSeenLanding', 'true');
    setHasSeenLanding(true);
    setCurrentPage('dashboard');
  };

  const handleTabChange = (tab: string) => {
    if (tab === 'map') setCurrentPage('map');
    else if (tab === 'rooms') setCurrentPage('rooms');
    else if (tab === 'businesses') setCurrentPage('businesses');
    else if (tab === 'events') setCurrentPage('events');
    else if (tab === 'profile') setCurrentPage('profile');
    else setCurrentPage('dashboard');
  };

  const renderPage = () => {
    if (currentPage === 'landing') {
      return <LandingPage onGetStarted={handleGetStarted} />;
    }

    switch (currentPage) {
      case 'dashboard':
        return (
          <DashboardPage
            onNavigateToMap={() => setCurrentPage('map')}
            onNavigateToRooms={() => setCurrentPage('rooms')}
            onNavigateToBusinesses={() => setCurrentPage('businesses')}
            onNavigateToEvents={() => setCurrentPage('events')}
          />
        );
      case 'map':
        return <MapPage />;
      case 'rooms':
        return <RoomsPage />;
      case 'businesses':
        return <BusinessesPage />;
      case 'events':
        return <EventsPage />;
      case 'profile':
        return <ProfilePage />;
      default:
        return <DashboardPage
          onNavigateToMap={() => setCurrentPage('map')}
          onNavigateToRooms={() => setCurrentPage('rooms')}
          onNavigateToBusinesses={() => setCurrentPage('businesses')}
          onNavigateToEvents={() => setCurrentPage('events')}
        />;
    }
  };

  const showHeader = currentPage !== 'landing';
  const showBottomNav = currentPage !== 'landing';
  const activeTab = currentPage === 'dashboard' ? 'map' : currentPage;

  return (
    <div className="flex flex-col h-screen bg-background">
      {showHeader && (
        <header className="flex items-center justify-between p-4 border-b bg-background/95 backdrop-blur-sm z-10 sticky top-0">
          <div 
            className="flex items-center gap-3 cursor-pointer hover-elevate active-elevate-2 p-2 -m-2 rounded-lg"
            onClick={() => setCurrentPage('dashboard')}
            data-testid="button-home"
          >
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-md">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-white">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div>
              <h1 className="text-lg font-serif font-bold leading-none">CampusMap</h1>
              <p className="text-xs text-muted-foreground">CBU Navigator</p>
            </div>
          </div>
          <ThemeToggle />
        </header>
      )}

      <main className="flex-1 overflow-hidden">
        {renderPage()}
      </main>

      {showBottomNav && (
        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      )}
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
