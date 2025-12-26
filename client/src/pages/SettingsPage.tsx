import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Bell, Shield, Smartphone, Globe, ArrowLeft } from "lucide-react";

export default function SettingsPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="p-4 border-b bg-background flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-2xl font-serif font-bold">Settings</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Notifications</h2>
          <Card className="divide-y">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Push Notifications</p>
                  <p className="text-sm text-muted-foreground">Receive alerts about campus events</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-muted-foreground">Get updates in your inbox</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">Privacy & Security</h2>
          <Card className="divide-y">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Public Profile</p>
                  <p className="text-sm text-muted-foreground">Allow others to see your activities</p>
                </div>
              </div>
              <Switch />
            </div>
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Smartphone className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Device Tracking</p>
                  <p className="text-sm text-muted-foreground">Improve location accuracy on campus</p>
                </div>
              </div>
              <Switch defaultChecked />
            </div>
          </Card>
        </section>

        <section>
          <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">App Settings</h2>
          <Card className="divide-y">
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center gap-3">
                <Globe className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Language</p>
                  <p className="text-sm text-muted-foreground">English (Zambia)</p>
                </div>
              </div>
              <Button variant="ghost" size="sm">Change</Button>
            </div>
          </Card>
        </section>

        <div className="pt-4">
          <p className="text-center text-xs text-muted-foreground">
            Smart CampusMap v1.0.0
          </p>
        </div>
      </div>
    </div>
  );
}
