import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Settings, CheckCircle2, XCircle, Ban, BarChart3 } from "lucide-react";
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
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

function RoomStatsDialog({ room, open, onOpenChange }: { room: Room | null; open: boolean; onOpenChange: (open: boolean) => void }) {
  if (!room) return null;

  // Mock data for availability statistics
  const data = [
    { hour: '08:00', availability: 85 },
    { hour: '10:00', availability: 40 },
    { hour: '12:00', availability: 65 },
    { hour: '14:00', availability: 30 },
    { hour: '16:00', availability: 90 },
    { hour: '18:00', availability: 95 },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Usage Statistics: Room {room.roomNumber}</DialogTitle>
          <DialogDescription>
            Historical availability percentage by time of day for {room.building}.
          </DialogDescription>
        </DialogHeader>
        <div className="h-[300px] w-full mt-4">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="hour" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
              <Tooltip 
                cursor={{ fill: 'transparent' }}
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-background border rounded-lg p-2 shadow-sm text-xs">
                        <p className="font-semibold">{payload[0].payload.hour}</p>
                        <p className="text-primary">{payload[0].value}% Availability</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="availability" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="grid grid-cols-3 gap-4 mt-4">
          <Card className="p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase font-bold">Peak Usage</p>
            <p className="text-xl font-bold">14:00</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase font-bold">Best Study Time</p>
            <p className="text-xl font-bold">18:00</p>
          </Card>
          <Card className="p-3 text-center">
            <p className="text-xs text-muted-foreground uppercase font-bold">Avg. Quietness</p>
            <p className="text-xl font-bold">{room.quietness}/10</p>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState("rooms");
  const [approvalFilter, setApprovalFilter] = useState<'pending' | 'live' | 'rejected' | 'banned'>('pending');
  const [roomFilter, setRoomFilter] = useState<'free' | 'occupied' | 'unknown' | 'all'>('all');
  const [businessFilter, setBusinessFilter] = useState<'active' | 'dormant' | 'closed' | 'burned' | 'all'>('all');
  const [eventFilter, setEventFilter] = useState<'active' | 'coming_soon' | 'passed' | 'canceled' | 'all'>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [statsDialogOpen, setStatsDialogOpen] = useState(false);
  const [statsRoom, setStatsRoom] = useState<Room | null>(null);
  const [editingItem, setEditingItem] = useState<any>(null);
  const { toast } = useToast();

  const approveBusinessMutation = useMutation({
    mutationFn: async (businessId: string) => {
      await apiRequest("PATCH", `/api/businesses/${businessId}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/businesses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pending-businesses'] });
      toast({ title: "Business approved successfully" });
    },
  });

  const rejectBusinessMutation = useMutation({
    mutationFn: async (businessId: string) => {
      await apiRequest("PATCH", `/api/businesses/${businessId}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/businesses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pending-businesses'] });
      toast({ title: "Business rejected" });
    },
  });

  const approveEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      await apiRequest("PATCH", `/api/events/${eventId}/approve`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pending-events'] });
      toast({ title: "Event approved successfully" });
    },
  });

  const rejectEventMutation = useMutation({
    mutationFn: async (eventId: string) => {
      await apiRequest("PATCH", `/api/events/${eventId}/reject`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/events'] });
      queryClient.invalidateQueries({ queryKey: ['/api/admin/pending-events'] });
      toast({ title: "Event rejected" });
    },
  });

  const handleApproveBusiness = (id: string) => approveBusinessMutation.mutate(id);
  const handleRejectBusiness = (id: string) => rejectBusinessMutation.mutate(id);
  const handleApproveEvent = (id: string) => approveEventMutation.mutate(id);
  const handleRejectEvent = (id: string) => rejectEventMutation.mutate(id);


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

  // Removed individual approve/reject/ban mutations as they are replaced by status mutations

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
              <div className="flex gap-2 mb-4">
                <Button 
                  variant={approvalFilter === 'pending' ? 'default' : 'outline'} 
                  size="sm" 
                  className="rounded-full"
                  onClick={() => setApprovalFilter('pending')}
                >
                  Pending
                </Button>
                <Button 
                  variant={approvalFilter === 'live' ? 'default' : 'outline'} 
                  size="sm" 
                  className="rounded-full"
                  onClick={() => setApprovalFilter('live')}
                >
                  Approved
                </Button>
                <Button 
                  variant={approvalFilter === 'rejected' ? 'default' : 'outline'} 
                  size="sm" 
                  className="rounded-full"
                  onClick={() => setApprovalFilter('rejected')}
                >
                  Rejected
                </Button>
                <Button 
                  variant={approvalFilter === 'banned' ? 'default' : 'outline'} 
                  size="sm" 
                  className="rounded-full"
                  onClick={() => setApprovalFilter('banned')}
                >
                  Banned
                </Button>
              </div>

              <Card className="p-3">
                <div className="mb-3">
                  <h2 className="text-base font-semibold">Businesses ({approvalFilter})</h2>
                  <p className="text-xs text-muted-foreground">
                    {businesses.filter(b => b.status === approvalFilter).length} businesses in this category
                  </p>
                </div>

                {loadingPendingBusinesses ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Loading...</p>
                ) : businesses.filter(b => b.status === approvalFilter).length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4" data-testid="text-no-pending-businesses">
                    No {approvalFilter} businesses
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
                        {businesses.filter(b => b.status === approvalFilter).map((business) => (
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
                              <Badge 
                                className={
                                  business.status === 'pending' ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-500" :
                                  business.status === 'live' ? "bg-green-500/10 text-green-700" :
                                  business.status === 'rejected' ? "bg-red-500/10 text-red-700" :
                                  "bg-gray-500/10 text-gray-700"
                                } 
                                data-testid={`badge-status-${business.id}`}
                              >
                                {business.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                {business.status !== 'live' && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleApproveBusiness(business.id)}
                                    disabled={approveBusinessMutation.isPending}
                                    data-testid={`button-approve-business-${business.id}`}
                                  >
                                    <CheckCircle2 className="h-4 w-4 mr-1" />
                                    Approve
                                  </Button>
                                )}
                                {business.status !== 'rejected' && (
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => handleRejectBusiness(business.id)}
                                    disabled={rejectBusinessMutation.isPending}
                                    data-testid={`button-reject-business-${business.id}`}
                                  >
                                    <XCircle className="h-4 w-4 mr-1" />
                                    Reject
                                  </Button>
                                )}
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
                  <h2 className="text-base font-semibold">Events ({approvalFilter})</h2>
                  <p className="text-xs text-muted-foreground">
                    {events.filter(e => e.status === approvalFilter).length} events in this category
                  </p>
                </div>

                {loadingPendingEvents ? (
                  <p className="text-sm text-muted-foreground text-center py-4">Loading...</p>
                ) : events.filter(e => e.status === approvalFilter).length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-4" data-testid="text-no-pending-events">
                    No {approvalFilter} events
                  </p>
                ) : (
                  <div className="space-y-2">
                    {events.filter(e => e.status === approvalFilter).map((event) => (
                      <div key={event.id} className="border rounded-lg p-3 flex items-center justify-between">
                        <div>
                          <h3 className="font-medium">{event.title}</h3>
                          <p className="text-xs text-muted-foreground">{event.organizer} • {event.date}</p>
                          <Badge 
                            className={
                              event.status === 'pending' ? "bg-yellow-500/10 text-yellow-700 dark:text-yellow-500" :
                              event.status === 'live' ? "bg-green-500/10 text-green-700" :
                              event.status === 'rejected' ? "bg-red-500/10 text-red-700" :
                              "bg-gray-500/10 text-gray-700"
                            }
                          >
                            {event.status}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          {event.status !== 'live' && (
                            <Button
                              size="sm"
                              variant="default"
                              onClick={() => handleApproveEvent(event.id)}
                              data-testid={`button-approve-event-${event.id}`}
                            >
                              Approve
                            </Button>
                          )}
                          {event.status !== 'rejected' && (
                            <Button
                              size="sm"
                              variant="destructive"
                              onClick={() => handleRejectEvent(event.id)}
                              data-testid={`button-reject-event-${event.id}`}
                            >
                              Reject
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="rooms">
            <Card className="p-3">
              <div className="flex flex-col gap-4 mb-3">
                <div className="flex items-center justify-between">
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

                <div className="flex gap-2">
                  <Button 
                    variant={roomFilter === 'all' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setRoomFilter('all')}
                  >
                    All
                  </Button>
                  <Button 
                    variant={roomFilter === 'free' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setRoomFilter('free')}
                  >
                    Free
                  </Button>
                  <Button 
                    variant={roomFilter === 'occupied' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setRoomFilter('occupied')}
                  >
                    Occupied
                  </Button>
                  <Button 
                    variant={roomFilter === 'unknown' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setRoomFilter('unknown')}
                  >
                    Unknown
                  </Button>
                </div>
              </div>

              <div className="border rounded-lg overflow-hidden">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Room Number</TableHead>
                      <TableHead>Building</TableHead>
                      <TableHead>Statistics</TableHead>
                      <TableHead>Ratings</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rooms.filter(r => roomFilter === 'all' || r.status === roomFilter).map((room) => (
                      <TableRow key={room.id}>
                        <TableCell className="font-mono font-medium">
                          {room.roomNumber}
                        </TableCell>
                        <TableCell>{room.building}</TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="text-primary hover:text-primary/80"
                            onClick={() => {
                              setStatsRoom(room);
                              setStatsDialogOpen(true);
                            }}
                          >
                            <BarChart3 className="h-4 w-4 mr-1" />
                            View Stats
                          </Button>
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
              <div className="flex flex-col gap-4 mb-3">
                <div className="flex items-center justify-between">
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

                <div className="flex gap-2">
                  <Button 
                    variant={businessFilter === 'all' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setBusinessFilter('all')}
                  >
                    All
                  </Button>
                  <Button 
                    variant={businessFilter === 'active' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setBusinessFilter('active')}
                  >
                    Active
                  </Button>
                  <Button 
                    variant={businessFilter === 'dormant' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setBusinessFilter('dormant')}
                  >
                    Dormant
                  </Button>
                  <Button 
                    variant={businessFilter === 'closed' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setBusinessFilter('closed')}
                  >
                    Closed
                  </Button>
                  <Button 
                    variant={businessFilter === 'burned' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setBusinessFilter('burned')}
                  >
                    Burned
                  </Button>
                </div>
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
                    {businesses.filter(b => businessFilter === 'all' || (b.status as string) === businessFilter).map((business) => (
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
              <div className="flex flex-col gap-4 mb-3">
                <div className="flex items-center justify-between">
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

                <div className="flex gap-2">
                  <Button 
                    variant={eventFilter === 'all' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setEventFilter('all')}
                  >
                    All
                  </Button>
                  <Button 
                    variant={eventFilter === 'active' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setEventFilter('active')}
                  >
                    Active
                  </Button>
                  <Button 
                    variant={eventFilter === 'coming_soon' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setEventFilter('coming_soon')}
                  >
                    Coming Soon
                  </Button>
                  <Button 
                    variant={eventFilter === 'passed' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setEventFilter('passed')}
                  >
                    Passed
                  </Button>
                  <Button 
                    variant={eventFilter === 'canceled' ? 'default' : 'outline'} 
                    size="sm" 
                    className="rounded-full"
                    onClick={() => setEventFilter('canceled')}
                  >
                    Canceled
                  </Button>
                </div>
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
                    {events.filter(e => {
                      if (eventFilter === 'all') return true;
                      if (eventFilter === 'active') return e.status === 'live';
                      if (eventFilter === 'canceled') return e.status === 'cancelled' || e.status === 'rejected';
                      if (eventFilter === 'coming_soon') {
                        const eventDate = new Date(e.date);
                        const today = new Date();
                        const diffTime = eventDate.getTime() - today.getTime();
                        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
                        return diffDays >= 0 && diffDays <= 3;
                      }
                      if (eventFilter === 'passed') {
                        const eventDate = new Date(e.date);
                        const today = new Date();
                        return eventDate < today;
                      }
                      return (e.status as string) === eventFilter;
                    }).map((event) => (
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

      <RoomStatsDialog 
        room={statsRoom}
        open={statsDialogOpen}
        onOpenChange={setStatsDialogOpen}
      />
    </div>
  );
}