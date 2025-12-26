import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Info, AlertTriangle, CheckCircle, ArrowLeft, Trash2, Check } from "lucide-react";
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
      time: '10:30 AM',
      date: 'Dec 26, 2025',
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
      time: '08:45 AM',
      date: 'Dec 26, 2025',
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
      time: 'Yesterday',
      date: 'Dec 25, 2025',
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
    alert("In a real app, this would delete all your notifications.");
  };

  const handleMarkAsRead = (id: number) => {
    setReadNotifications(prev => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const sortedNotifications = useMemo(() => {
    return [...filteredNotifications].sort((a, b) => {
      const aUnread = !readNotifications.has(a.id);
      const bUnread = !readNotifications.has(b.id);
      
      if (aUnread && !bUnread) return -1;
      if (!aUnread && bUnread) return 1;
      
      // Both have same read status, sort by simulated time/id 
      // (assuming higher id is more recent in this mock)
      return b.id - a.id;
    });
  }, [filteredNotifications, readNotifications]);

  return (
    <div className="flex flex-col h-full bg-background pb-20 overflow-hidden">
      <div className="flex flex-col border-b bg-background/95 backdrop-blur-sm sticky top-0 z-20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={onBack} className="h-8 w-8" data-testid="button-back">
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <h1 className="text-lg font-bold">Notifications</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-[11px] font-medium transition-colors px-3"
              onClick={handleMarkAllAsRead}
            >
              <Check className="h-3 w-3 mr-1.5" />
              Mark all as read
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="h-8 text-[11px] text-destructive border-destructive/20 hover:bg-destructive/5 px-3 font-medium"
              onClick={handleClearAll}
              data-testid="button-clear-all-header"
            >
              <Trash2 className="h-3 w-3 mr-1.5" />
              Clear all
            </Button>
          </div>
        </div>

        <div className="px-4 pb-3">
          <div className="flex gap-1.5 overflow-x-auto scrollbar-hide">
            {(['all', 'info', 'warning', 'success'] as const).map((type) => (
              <Button
                key={type}
                variant={filter === type ? "default" : "secondary"}
                size="sm"
                onClick={() => setFilter(type)}
                className={`h-5 px-2 text-[9px] capitalize rounded-full ${filter === type ? 'shadow-sm' : 'bg-background/50'}`}
                data-testid={`button-filter-${type}`}
              >
                {type}
              </Button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="divide-y divide-border/50">
          {sortedNotifications.map((notif) => {
            const isUnread = !readNotifications.has(notif.id);
            return (
              <div 
                key={notif.id} 
                className={`group px-4 py-3 flex gap-3 transition-colors hover:bg-muted/30 relative ${isUnread ? 'bg-primary/5' : ''}`}
                data-testid={`card-notification-${notif.id}`}
              >
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                  notif.type === 'info' ? 'bg-blue-50 text-blue-500 border-blue-100' :
                  notif.type === 'warning' ? 'bg-amber-50 text-amber-500 border-amber-100' :
                  'bg-emerald-50 text-emerald-500 border-emerald-100'
                }`}>
                  <notif.icon className="h-4.5 w-4.5" />
                </div>
                
                <div className="flex-1 min-w-0 flex flex-col justify-center">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <h3 className={`text-xs font-semibold leading-tight truncate ${isUnread ? 'text-primary' : 'text-foreground'}`}>
                      {notif.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <div className="flex flex-col items-end">
                        <span className="text-[10px] text-muted-foreground whitespace-nowrap font-medium">
                          {notif.time}
                        </span>
                        <span className="text-[9px] text-muted-foreground/60 whitespace-nowrap">
                          {notif.date}
                        </span>
                      </div>
                      {isUnread && (
                        <Button
                          variant="outline"
                          size="sm"
                          className="h-7 text-[10px] px-2 py-0 border-primary/20 hover:border-primary/40 hover:bg-primary/5 text-primary rounded-md flex items-center gap-1 font-medium transition-colors"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkAsRead(notif.id);
                          }}
                          data-testid={`button-read-notif-${notif.id}`}
                        >
                          <Check className="h-3 w-3" />
                          Mark as read
                        </Button>
                      )}
                    </div>
                  </div>
                  
                  <p className="text-[11px] text-muted-foreground line-clamp-1 leading-relaxed mb-2">
                    {notif.message}
                  </p>

                  {notif.action && (
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="h-6 w-fit text-[10px] px-2 py-0 border-primary/20 hover:border-primary/40 hover:bg-primary/5 text-primary rounded-md"
                      onClick={(e) => {
                        e.stopPropagation();
                        notif.action?.onClick();
                      }}
                      data-testid={`button-action-notif-${notif.id}`}
                    >
                      {notif.action.label}
                    </Button>
                  )}
                </div>

                {isUnread && (
                  <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-primary opacity-50" />
                )}
              </div>
            );
          })}

          {filteredNotifications.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center text-muted-foreground/60">
              <Bell className="h-10 w-10 mb-2 opacity-10" />
              <p className="text-xs">No {filter === 'all' ? '' : filter} notifications</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
