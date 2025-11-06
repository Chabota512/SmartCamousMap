
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Calendar, Edit, Plus, AlertCircle, CheckCircle, Clock, XCircle, Ban } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { EventForm } from "@/components/forms/EventForm";
import { EmptyState } from "@/components/EmptyState";
import { useState } from "react";
import type { Event } from "@shared/schema";

export default function MyEventsPage() {
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);

  const { data: userEvents = [], isLoading } = useQuery<Event[]>({
    queryKey: ['/api/my-events'],
    retry: false,
  });

  const handleCreateClick = () => {
    setEditingEvent(null);
    setFormDialogOpen(true);
  };

  const handleEditClick = (event: Event) => {
    setEditingEvent(event);
    setFormDialogOpen(true);
  };

  const handleFormSuccess = () => {
    setFormDialogOpen(false);
    setEditingEvent(null);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return (
          <Badge variant="secondary" className="gap-1" data-testid="badge-status-pending">
            <Clock className="h-3 w-3" />
            Pending
          </Badge>
        );
      case 'live':
        return (
          <Badge variant="default" className="gap-1 bg-green-600 hover:bg-green-700" data-testid="badge-status-live">
            <CheckCircle className="h-3 w-3" />
            Live
          </Badge>
        );
      case 'rejected':
        return (
          <Badge variant="destructive" className="gap-1" data-testid="badge-status-rejected">
            <XCircle className="h-3 w-3" />
            Rejected
          </Badge>
        );
      case 'cancelled':
        return (
          <Badge variant="destructive" className="gap-1" data-testid="badge-status-cancelled">
            <Ban className="h-3 w-3" />
            Cancelled
          </Badge>
        );
      default:
        return <Badge variant="outline" data-testid="badge-status-draft">Draft</Badge>;
    }
  };

  const getStatusMessage = (status: string) => {
    switch (status) {
      case 'pending':
        return {
          icon: Clock,
          title: "Awaiting Admin Approval",
          description: "Your event has been submitted and is awaiting approval from an administrator. You can still edit your event while it's pending.",
          variant: "default" as const,
        };
      case 'live':
        return {
          icon: CheckCircle,
          title: "Your Event is Live",
          description: "Your event is now visible to all users on the platform. You can update your event details at any time.",
          variant: "default" as const,
        };
      case 'rejected':
        return {
          icon: XCircle,
          title: "Event Rejected",
          description: "Your event was rejected by an administrator. Please contact support for more information. You cannot edit a rejected event.",
          variant: "destructive" as const,
        };
      case 'cancelled':
        return {
          icon: Ban,
          title: "Event Cancelled",
          description: "Your event has been cancelled by an administrator. Please contact support for more information. You cannot edit a cancelled event.",
          variant: "destructive" as const,
        };
      default:
        return null;
    }
  };

  const canEdit = (event: Event) => event.status !== 'rejected' && event.status !== 'cancelled';

  if (isLoading) {
    return (
      <div className="flex flex-col h-full overflow-y-auto pb-20">
        <div className="p-4 border-b bg-background">
          <h1 className="text-2xl font-serif font-bold">My Events</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <div className="animate-pulse space-y-4">
            <div className="h-32 bg-muted rounded-lg"></div>
            <div className="h-24 bg-muted rounded-lg"></div>
          </div>
        </div>
      </div>
    );
  }

  if (userEvents.length === 0) {
    return (
      <div className="flex flex-col h-full overflow-y-auto pb-20">
        <div className="p-4 border-b bg-background">
          <h1 className="text-2xl font-serif font-bold">My Events</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <EmptyState
            icon={Calendar}
            title="No Events Yet"
            description="Create your first event to showcase it on the campus platform and connect with students."
            action={{
              label: "Create Event",
              onClick: handleCreateClick
            }}
          />
        </div>

        <Dialog open={formDialogOpen} onOpenChange={setFormDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Event</DialogTitle>
            </DialogHeader>
            <EventForm onSuccess={handleFormSuccess} />
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="p-4 border-b bg-background flex items-center justify-between">
        <h1 className="text-2xl font-serif font-bold">My Events</h1>
        <Button onClick={handleCreateClick} data-testid="button-create-event">
          <Plus className="h-4 w-4 mr-2" />
          Create Event
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {userEvents.map((event) => {
          const statusMessage = getStatusMessage(event.status);
          
          return (
            <Card key={event.id} className="p-6" data-testid={`card-event-${event.id}`}>
              {statusMessage && (
                <Alert variant={statusMessage.variant} className="mb-4" data-testid="alert-status">
                  <statusMessage.icon className="h-4 w-4" />
                  <AlertDescription>
                    <div className="font-semibold">{statusMessage.title}</div>
                    <div className="text-sm mt-1">{statusMessage.description}</div>
                  </AlertDescription>
                </Alert>
              )}

              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                    <Calendar className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h2 className="text-xl font-semibold" data-testid={`text-event-title-${event.id}`}>{event.title}</h2>
                    <p className="text-sm text-muted-foreground" data-testid={`text-event-category-${event.id}`}>{event.category}</p>
                  </div>
                </div>
                {getStatusBadge(event.status)}
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-sm font-medium text-muted-foreground">Organizer</div>
                  <div className="text-sm" data-testid={`text-event-organizer-${event.id}`}>{event.organizer}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-muted-foreground">Date & Time</div>
                  <div className="text-sm" data-testid={`text-event-datetime-${event.id}`}>
                    {event.date} at {event.time}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-muted-foreground">Location</div>
                  <div className="text-sm" data-testid={`text-event-location-${event.id}`}>{event.location}</div>
                </div>

                <div>
                  <div className="text-sm font-medium text-muted-foreground">Attendees</div>
                  <div className="text-sm" data-testid={`text-event-attendees-${event.id}`}>{event.attendees}</div>
                </div>

                {event.image && (
                  <div>
                    <div className="text-sm font-medium text-muted-foreground">Image URL</div>
                    <div className="text-sm break-all" data-testid={`text-event-image-${event.id}`}>{event.image}</div>
                  </div>
                )}
              </div>

              <div className="flex gap-2 mt-6 pt-4 border-t">
                {canEdit(event) ? (
                  <Button
                    onClick={() => handleEditClick(event)}
                    data-testid={`button-edit-event-${event.id}`}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Edit Event
                  </Button>
                ) : (
                  <Button
                    disabled
                    variant="outline"
                    data-testid={`button-edit-event-disabled-${event.id}`}
                  >
                    <Edit className="h-4 w-4 mr-2" />
                    Cannot Edit
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      <Dialog open={formDialogOpen} onOpenChange={setFormDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingEvent ? "Edit Event" : "Create Event"}
            </DialogTitle>
          </DialogHeader>
          <EventForm
            event={editingEvent || undefined}
            onSuccess={handleFormSuccess}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
