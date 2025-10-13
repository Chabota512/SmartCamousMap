import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, MapPin, Heart, Star, Settings, Bell, HelpCircle, LogOut } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="flex flex-col h-full pb-20 lg:pb-4">
      <div className="p-4 border-b bg-background">
        <h1 className="text-2xl font-serif font-bold">Profile</h1>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-4 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="h-20 w-20">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                  JD
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-semibold" data-testid="text-username">John Doe</h2>
                <p className="text-sm text-muted-foreground">Student</p>
                <Badge variant="secondary" className="mt-2">Engineering</Badge>
              </div>
            </div>
          </Card>

          <Card className="p-4">
            <h3 className="font-semibold mb-4">Quick Stats</h3>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-primary">12</div>
                <div className="text-xs text-muted-foreground">Places Rated</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">5</div>
                <div className="text-xs text-muted-foreground">Favorites</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-primary">8</div>
                <div className="text-xs text-muted-foreground">Events</div>
              </div>
            </div>
          </Card>

          <div className="space-y-2">
            <h3 className="font-semibold px-2">Account</h3>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-edit-profile"
            >
              <User className="h-4 w-4 mr-3" />
              Edit Profile
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-saved-places"
            >
              <Heart className="h-4 w-4 mr-3" />
              Saved Places
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-my-ratings"
            >
              <Star className="h-4 w-4 mr-3" />
              My Ratings
            </Button>
          </div>

          <div className="space-y-2">
            <h3 className="font-semibold px-2">Settings</h3>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-notifications"
            >
              <Bell className="h-4 w-4 mr-3" />
              Notifications
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-preferences"
            >
              <Settings className="h-4 w-4 mr-3" />
              Preferences
            </Button>
            <Button
              variant="ghost"
              className="w-full justify-start"
              data-testid="button-help"
            >
              <HelpCircle className="h-4 w-4 mr-3" />
              Help & Support
            </Button>
          </div>

          <Button
            variant="outline"
            className="w-full justify-start text-destructive hover:text-destructive"
            data-testid="button-logout"
          >
            <LogOut className="h-4 w-4 mr-3" />
            Logout
          </Button>
        </div>
      </div>
    </div>
  );
}
