import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Info, AlertTriangle, CheckCircle, ArrowLeft, Trash2 } from "lucide-react";

export default function NotificationsPage({ onBack }: { onBack: () => void }) {
  const notifications = [
    {
      id: 1,
      type: 'info',
      icon: Info,
      title: 'New Study Room Available',
      message: 'A new study room in the Jamba Library has been added to the map.',
      time: '2 hours ago',
      unread: true,
    },
    {
      id: 2,
      type: 'warning',
      icon: AlertTriangle,
      title: 'Event Update',
      message: 'The Campus Startup Pitch has been moved to Room 102.',
      time: '5 hours ago',
      unread: true,
    },
    {
      id: 3,
      type: 'success',
      icon: CheckCircle,
      title: 'Business Approved',
      message: 'Your business "Campus Coffee" has been approved and is now live.',
      time: '1 day ago',
      unread: false,
    }
  ];

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="p-4 border-b bg-background flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-serif font-bold">Notifications</h1>
        </div>
        <Button variant="ghost" size="sm" className="text-muted-foreground">
          Mark all as read
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {notifications.map((notif) => (
          <Card 
            key={notif.id} 
            className={`p-4 hover-elevate active-elevate-2 transition-colors ${notif.unread ? 'bg-primary/5 border-primary/20' : ''}`}
            data-testid={`card-notification-${notif.id}`}
          >
            <div className="flex gap-4">
              <div className={`h-10 w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                notif.type === 'info' ? 'bg-blue-100 text-blue-600' :
                notif.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
                'bg-green-100 text-green-600'
              }`}>
                <notif.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm truncate">{notif.title}</h3>
                  <span className="text-[10px] text-muted-foreground whitespace-nowrap">{notif.time}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{notif.message}</p>
              </div>
              {notif.unread && (
                <div className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
              )}
            </div>
          </Card>
        ))}

        {notifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
            <Bell className="h-12 w-12 mb-4 opacity-20" />
            <p>You're all caught up!</p>
          </div>
        )}
      </div>

      <div className="p-4 mt-auto">
        <Button variant="outline" className="w-full text-destructive hover:bg-destructive/5" data-testid="button-clear-all">
          <Trash2 className="h-4 w-4 mr-2" />
          Clear All Notifications
        </Button>
      </div>
    </div>
  );
}
