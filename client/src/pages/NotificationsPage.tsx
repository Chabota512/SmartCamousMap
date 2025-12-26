import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Bell, Info, AlertTriangle, CheckCircle, ArrowLeft, Trash2, Filter } from "lucide-react";
import { useState, useMemo } from "react";

type NotificationType = 'all' | 'info' | 'warning' | 'success';

export default function NotificationsPage({ onBack, onNavigate }: { onBack: () => void, onNavigate?: (page: any) => void }) {
  const [filter, setFilter] = useState<NotificationType>('all');
  const [readNotifications, setReadNotifications] = useState<Set<number>>(new Set([3]));

  const notifications = [
    {
      id: 1,
      type: 'info' as const,
      icon: Info,
      title: 'New Study Room Available',
      message: 'A new study room in the Jamba Library has been added to the map.',
      time: '2 hours ago',
      action: {
        label: 'View Rooms',
        onClick: () => onNavigate?.('rooms'),
      }
    },
    {
      id: 2,
      type: 'warning' as const,
      icon: AlertTriangle,
      title: 'Event Update',
      message: 'The Campus Startup Pitch has been moved to Room 102.',
      time: '5 hours ago',
      action: {
        label: 'View Events',
        onClick: () => onNavigate?.('events'),
      }
    },
    {
      id: 3,
      type: 'success' as const,
      icon: CheckCircle,
      title: 'Business Approved',
      message: 'Your business "Campus Coffee" has been approved and is now live.',
      time: '1 day ago',
      action: {
        label: 'View My Business',
        onClick: () => onNavigate?.('my-business'),
      }
    }
  ];

  const filteredNotifications = useMemo(() => {
    if (filter === 'all') return notifications;
    return notifications.filter(n => n.type === filter);
  }, [filter, notifications]);

  const handleMarkAllAsRead = () => {
    setReadNotifications(new Set(notifications.map(n => n.id)));
  };

  const handleClearAll = () => {
    // In a real app, this would be a mutation
    alert("In a real app, this would delete all your notifications.");
  };

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="p-4 border-b bg-background sticky top-0 z-10">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-serif font-bold">Notifications</h1>
          </div>
          <Button 
            variant="ghost" 
            size="sm" 
            className="text-muted-foreground"
            onClick={handleMarkAllAsRead}
          >
            Mark all as read
          </Button>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-hide">
          {(['all', 'info', 'warning', 'success'] as const).map((type) => (
            <Button
              key={type}
              variant={filter === type ? "default" : "outline"}
              size="sm"
              onClick={() => setFilter(type)}
              className="capitalize whitespace-nowrap"
              data-testid={`button-filter-${type}`}
            >
              {type}
            </Button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {filteredNotifications.map((notif) => {
          const isUnread = !readNotifications.has(notif.id);
          return (
            <Card 
              key={notif.id} 
              className={`p-4 hover-elevate active-elevate-2 transition-colors ${isUnread ? 'bg-primary/5 border-primary/20' : ''}`}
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
                  {notif.action && (
                    <div className="mt-3">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="h-8 text-xs px-3"
                        onClick={(e) => {
                          e.stopPropagation();
                          notif.action?.onClick();
                        }}
                        data-testid={`button-action-notif-${notif.id}`}
                      >
                        {notif.action.label}
                      </Button>
                    </div>
                  )}
                </div>
                {isUnread && (
                  <div className="h-2 w-2 rounded-full bg-primary mt-1.5 flex-shrink-0" />
                )}
              </div>
            </Card>
          );
        })}

        {filteredNotifications.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground">
            <Bell className="h-12 w-12 mb-4 opacity-20" />
            <p>No {filter === 'all' ? '' : filter} notifications found</p>
          </div>
        )}
      </div>

      <div className="p-4 mt-auto">
        <Button 
          variant="outline" 
          className="w-full text-destructive hover:bg-destructive/5" 
          onClick={handleClearAll}
          data-testid="button-clear-all"
        >
          <Trash2 className="h-4 w-4 mr-2" />
          Clear All Notifications
        </Button>
      </div>
    </div>
  );
}
