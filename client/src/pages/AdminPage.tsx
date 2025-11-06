import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Settings, CheckCircle2, XCircle, Ban } from "lucide-react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { RoomForm } from "@/components/forms/RoomForm";
import { BusinessForm } from "@/components/forms/BusinessForm";
import { EventForm } from "@/components/forms/EventForm";
import { LocationForm } from "@/components/forms/LocationForm";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Room, Business, Event, Location } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("rooms");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);
  const { toast } = useToast();

  const { data: rooms = [] } = useQuery<Room[]>({
    queryKey: ["/api/rooms"],
  });

  const { data: businesses = [] } = useQuery<Business[]>({
    queryKey: ["/api/businesses"],
  });

  const { data: events = [] } = useQuery<Event[]>({
    queryKey: ["/api/events"],
  });

  const { data: locations = [] } = useQuery<Location[]>({
    queryKey: ["/api/locations"],
  });

  const { data: pendingBusinesses = [], isLoading: loadingPendingBusinesses } = useQuery<Business[]>({
    queryKey: ["/api/admin/pending-businesses"],
  });

  const { data: pendingEvents = [], isLoading: loadingPendingEvents } = useQuery<Event[]>({
    queryKey: ["/api/admin/pending-events"],
  });

  const approveBusiness = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/businesses/${id}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-businesses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/businesses"] });
      toast({
        title: "Business approved",
        description: "The business has been approved and is now live.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to approve business. Please try again.",
        variant: "destructive",
      });
    },
  });

  const rejectBusiness = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/businesses/${id}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-businesses"] });
      toast({
        title: "Business rejected",
        description: "The business has been rejected.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to reject business. Please try again.",
        variant: "destructive",
      });
    },
  });

  const banBusiness = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/businesses/${id}/ban`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-businesses"] });
      toast({
        title: "Business banned",
        description: "The business has been banned.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to ban business. Please try again.",
        variant: "destructive",
      });
    },
  });

  const approveEvent = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/events/${id}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-events"] });
      queryClient.invalidateQueries({ queryKey: ["/api/events"] });
      toast({
        title: "Event approved",
        description: "The event has been approved and is now live.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to approve event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const rejectEvent = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/events/${id}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-events"] });
      toast({
        title: "Event rejected",
        description: "The event has been rejected.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to reject event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const cancelEvent = useMutation({
    mutationFn: async (id: string) => {
      await apiRequest("PATCH", `/api/events/${id}/cancel`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/admin/pending-events"] });
      toast({
        title: "Event cancelled",
        description: "The event has been cancelled.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to cancel event. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleAdd = () => {
    setEditingItem(null);
    setDialogOpen(true);
  };

  const handleEdit = (item: any) => {
    setEditingItem(item);
    setDialogOpen(true);
  };

  const handleSuccess = () => {
    setDialogOpen(false);
    setEditingItem(null);
  };

  return (
    <div className="flex flex-col h-full pb-16 lg:pb-4">
      <div className="p-3 border-b bg-background">
        <div className="flex items-center gap-2 mb-1">
          <Settings className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-serif font-bold">Admin Dashboard</h1>
        </div>
        <p className="text-xs text-muted-foreground">
          Manage rooms, businesses, events, and locations
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-3">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-5 mb-3">
            <TabsTrigger value="approval-queue" data-testid="tab-approval-queue">
              Approval Queue
            </TabsTrigger>
            <TabsTrigger value="rooms" data-testid="tab-rooms">
              Rooms
            </TabsTrigger>
            <TabsTrigger value="businesses" data-testid="tab-businesses">
              Businesses
            </TabsTrigger>
            <TabsTrigger value="events" data-testid="tab-events">
              Events
            </TabsTrigger>
            <TabsTrigger value="locations" data-testid="tab-locations">
              Locations
            </TabsTrigger>
          </TabsList>

          <TabsContent value="approval-queue">
            <div className="space-y-4">
              <Card className="p-3">
                <div className="mb-3">
                  <h2 className="text-base font-semibold">Pending Businesses</h2>
                  <p className="text-xs text-muted-foreground">
                    {pendingBusinesses.length} businesses awaiting approval
                  </p>
                </div>

                {loadingPendingBusinesses ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Loading...</p>
                ) : pendingBusinesses.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4" data-testid="text-no-pending-businesses">
                    No pending businesses
                  </p>
                ) : (
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Hours</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pendingBusinesses.map((business) => (
                          <TableRow key={business.id} data-testid={`row-pending-business-${business.id}`}>
                            <TableCell className="font-medium" data-testid={`text-business-name-${business.id}`}>
                              {business.name}
                            </TableCell>
                            <TableCell data-testid={`text-business-category-${business.id}`}>
                              <Badge variant="secondary">{business.category}</Badge>
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground" data-testid={`text-business-hours-${business.id}`}>
                              {business.hours}
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-500" data-testid={`badge-status-${business.id}`}>
                                pending
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => approveBusiness.mutate(business.id)}
                                  disabled={approveBusiness.isPending}
                                  data-testid={`button-approve-business-${business.id}`}
                                >
                                  <CheckCircle2 className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => rejectBusiness.mutate(business.id)}
                                  disabled={rejectBusiness.isPending}
                                  data-testid={`button-reject-business-${business.id}`}
                                >
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Reject
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => banBusiness.mutate(business.id)}
                                  disabled={banBusiness.isPending}
                                  data-testid={`button-ban-business-${business.id}`}
                                >
                                  <Ban className="h-4 w-4 mr-1" />
                                  Ban
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>

              <Card className="p-3">
                <div className="mb-3">
                  <h2 className="text-base font-semibold">Pending Events</h2>
                  <p className="text-xs text-muted-foreground">
                    {pendingEvents.length} events awaiting approval
                  </p>
                </div>

                {loadingPendingEvents ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Loading...</p>
                ) : pendingEvents.length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4" data-testid="text-no-pending-events">
                    No pending events
                  </p>
                ) : (
                  <div className="border rounded-lg overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Title</TableHead>
                          <TableHead>Organizer</TableHead>
                          <TableHead>Date & Time</TableHead>
                          <TableHead>Location</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {pendingEvents.map((event) => (
                          <TableRow key={event.id} data-testid={`row-pending-event-${event.id}`}>
                            <TableCell className="font-medium" data-testid={`text-event-title-${event.id}`}>
                              {event.title}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground" data-testid={`text-event-organizer-${event.id}`}>
                              {event.organizer}
                            </TableCell>
                            <TableCell className="text-sm" data-testid={`text-event-datetime-${event.id}`}>
                              {event.date} at {event.time}
                            </TableCell>
                            <TableCell className="text-sm text-muted-foreground" data-testid={`text-event-location-${event.id}`}>
                              {event.location}
                            </TableCell>
                            <TableCell>
                              <Badge className="bg-yellow-500/10 text-yellow-700 dark:text-yellow-500" data-testid={`badge-status-${event.id}`}>
                                pending
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => approveEvent.mutate(event.id)}
                                  disabled={approveEvent.isPending}
                                  data-testid={`button-approve-event-${event.id}`}
                                >
                                  <CheckCircle2 className="h-4 w-4 mr-1" />
                                  Approve
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => rejectEvent.mutate(event.id)}
                                  disabled={rejectEvent.isPending}
                                  data-testid={`button-reject-event-${event.id}`}
                                >
                                  <XCircle className="h-4 w-4 mr-1" />
                                  Reject
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => cancelEvent.mutate(event.id)}
                                  disabled={cancelEvent.isPending}
                                  data-testid={`button-cancel-event-${event.id}`}
                                >
                                  <Ban className="h-4 w-4 mr-1" />
                                  Cancel
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rooms">
            <Card className="p-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold">Rooms</h2>
                  <p className="text-xs text-muted-foreground">
                    {rooms.length} total rooms
                  </p>
                </div>
                <Button onClick={handleAdd} data-testid="button-add-room">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Room
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room Number</TableHead>
                      <TableHead>Building</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Ratings</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rooms.map((room) => (
                      <TableRow key={room.id}>
                        <TableCell className="font-mono font-medium">
                          {room.roomNumber}
                        </TableCell>
                        <TableCell>{room.building}</TableCell>
                        <TableCell>
                          <Badge
                            className={
                              room.status === "free"
                                ? "bg-primary/10 text-primary"
                                : room.status === "occupied"
                                  ? "bg-destructive/10 text-destructive"
                                  : "bg-muted text-muted-foreground"
                            }
                          >
                            {room.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-xs text-muted-foreground">
                          Q: {room.quietness} | G: {room.groupFriendly} | L:{" "}
                          {room.lighting}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(room)}
                            data-testid={`button-edit-room-${room.id}`}
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="businesses">
            <Card className="p-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold">Businesses</h2>
                  <p className="text-xs text-muted-foreground">
                    {businesses.length} total businesses
                  </p>
                </div>
                <Button onClick={handleAdd} data-testid="button-add-business">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Business
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Hours</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {businesses.map((business) => (
                      <TableRow key={business.id}>
                        <TableCell className="font-medium">
                          {business.name}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{business.category}</Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {business.hours}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(business)}
                            data-testid={`button-edit-business-${business.id}`}
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="events">
            <Card className="p-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold">Events</h2>
                  <p className="text-xs text-muted-foreground">
                    {events.length} total events
                  </p>
                </div>
                <Button onClick={handleAdd} data-testid="button-add-event">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Event
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Organizer</TableHead>
                      <TableHead>Date & Time</TableHead>
                      <TableHead>Location</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {events.map((event) => (
                      <TableRow key={event.id}>
                        <TableCell className="font-medium">
                          {event.title}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {event.organizer}
                        </TableCell>
                        <TableCell className="text-sm">
                          {event.date} at {event.time}
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {event.location}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(event)}
                            data-testid={`button-edit-event-${event.id}`}
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>

          <TabsContent value="locations">
            <Card className="p-3">
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h2 className="text-base font-semibold">Locations</h2>
                  <p className="text-xs text-muted-foreground">
                    {locations.length} total locations
                  </p>
                </div>
                <Button onClick={handleAdd} data-testid="button-add-location">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Location
                </Button>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Coordinates</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {locations.map((location) => (
                      <TableRow key={location.id}>
                        <TableCell className="font-medium">
                          {location.name}
                        </TableCell>
                        <TableCell>
                          <Badge variant="secondary">{location.type}</Badge>
                        </TableCell>
                        <TableCell className="text-xs font-mono text-muted-foreground">
                          {location.latitude}, {location.longitude}
                        </TableCell>
                        <TableCell>
                          {location.status && (
                            <Badge
                              className={
                                location.status === "free"
                                  ? "bg-primary/10 text-primary"
                                  : "bg-muted text-muted-foreground"
                              }
                            >
                              {location.status}
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEdit(location)}
                            data-testid={`button-edit-location-${location.id}`}
                          >
                            Edit
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {editingItem ? "Edit" : "Add"}{" "}
              {activeTab.slice(0, -1).charAt(0).toUpperCase() +
                activeTab.slice(1, -1)}
            </DialogTitle>
            <DialogDescription>
              {editingItem
                ? "Update the information below"
                : "Fill in the details to create a new entry"}
            </DialogDescription>
          </DialogHeader>

          {activeTab === "rooms" && (
            <RoomForm room={editingItem} onSuccess={handleSuccess} />
          )}
          {activeTab === "businesses" && (
            <BusinessForm business={editingItem} onSuccess={handleSuccess} />
          )}
          {activeTab === "events" && (
            <EventForm event={editingItem} onSuccess={handleSuccess} />
          )}
          {activeTab === "locations" && (
            <LocationForm location={editingItem} onSuccess={handleSuccess} />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}