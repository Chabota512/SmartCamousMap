import { queryClient, apiRequest } from "./lib/queryClient";
import { QueryClientProvider, useMutation } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { BottomNav } from "@/components/BottomNav";
import { useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { AuthModal } from "@/components/AuthModal";
import { useToast } from "@/hooks/use-toast";
import { LogOut, User } from "lucide-react";
import DashboardPage from "@/pages/DashboardPage";
import MapPage from "@/pages/MapPage";
import RoomsPage from "@/pages/RoomsPage";
import BusinessesPage from "@/pages/BusinessesPage";
import EventsPage from "@/pages/EventsPage";
import ProfilePage from "@/pages/ProfilePage";
import AdminPage from "@/pages/AdminPage";

function Router() {
  const { user, isAuthenticated } = useAuth();
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'map' | 'rooms' | 'businesses' | 'events' | 'profile' | 'admin'>('dashboard');
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { toast } = useToast();

  const logoutMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/auth/logout", {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({ title: "Logged out successfully" });
      setCurrentPage('dashboard');
    },
  });

  const handleTabChange = (tab: string) => {
    if (tab === 'map') setCurrentPage('map');
    else if (tab === 'rooms') setCurrentPage('rooms');
    else if (tab === 'businesses') setCurrentPage('businesses');
    else if (tab === 'events') setCurrentPage('events');
    else if (tab === 'profile') setCurrentPage('profile');
    else if (tab === 'admin') setCurrentPage('admin');
    else setCurrentPage('dashboard');
  };

  const renderPage = () => {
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
      case 'admin':
        return <AdminPage />;
      default:
        return <DashboardPage
          onNavigateToMap={() => setCurrentPage('map')}
          onNavigateToRooms={() => setCurrentPage('rooms')}
          onNavigateToBusinesses={() => setCurrentPage('businesses')}
          onNavigateToEvents={() => setCurrentPage('events')}
        />;
    }
  };

  const activeTab = currentPage;

  return (
    <>
      <div className="flex flex-col h-screen bg-background">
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
            <div className="flex items-center gap-2">
              {isAuthenticated && user ? (
                <>
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted text-sm" data-testid="user-info">
                    <User className="h-4 w-4" />
                    <span data-testid="text-username">{user.firstName || user.email}</span>
                    {user.role === 'admin' && (
                      <span className="px-1.5 py-0.5 text-xs rounded bg-primary text-primary-foreground" data-testid="badge-admin">
                        Admin
                      </span>
                    )}
                    {user.role === 'business_owner' && (
                      <span className="px-1.5 py-0.5 text-xs rounded bg-secondary text-secondary-foreground" data-testid="badge-business">
                        Business
                      </span>
                    )}
                  </div>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => logoutMutation.mutate()}
                    disabled={logoutMutation.isPending}
                    data-testid="button-logout"
                  >
                    <LogOut className="h-4 w-4" />
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setAuthModalOpen(true)}
                  data-testid="button-login"
                >
                  Login
                </Button>
              )}
              <ThemeToggle />
            </div>
        </header>

        <main className="flex-1 overflow-hidden">
          {renderPage()}
        </main>

        <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
      </div>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>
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