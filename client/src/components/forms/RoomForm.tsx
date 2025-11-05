import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertRoomSchema, type InsertRoom, type Room } from "@shared/schema";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface RoomFormProps {
  room?: Room;
  onSuccess?: () => void;
}

export function RoomForm({ room, onSuccess }: RoomFormProps) {
  const { toast } = useToast();

  const form = useForm<InsertRoom>({
    resolver: zodResolver(insertRoomSchema),
    defaultValues: room
      ? {
          roomNumber: room.roomNumber,
          building: room.building,
          status: room.status,
          distance: room.distance || "",
          quietness: room.quietness,
          groupFriendly: room.groupFriendly,
          lighting: room.lighting,
        }
      : {
          roomNumber: "",
          building: "",
          status: "unknown",
          distance: "",
          quietness: 5,
          groupFriendly: 5,
          lighting: 5,
        },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertRoom) => {
      if (room) {
        return await apiRequest(`/api/rooms/${room.id}`, {
          method: "PATCH",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        });
      } else {
        return await apiRequest("/api/rooms", {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/rooms"] });
      toast({
        title: "Success",
        description: room ? "Room updated successfully" : "Room created successfully",
      });
      if (onSuccess) {
        onSuccess();
      }
    },
    onError: (error: any) => {
      if (error.status === 401) {
        window.location.href = '/api/login';
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to save room",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertRoom) => {
    mutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="roomNumber"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Room Number</FormLabel>
              <FormControl>
                <Input 
                  placeholder="101" 
                  {...field} 
                  data-testid="input-room-number"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="building"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Building</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Engineering Building" 
                  {...field} 
                  data-testid="input-building"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="status"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Status</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger data-testid="select-status">
                    <SelectValue placeholder="Select status" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="unknown">Unknown</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="distance"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Distance (optional)</FormLabel>
              <FormControl>
                <Input 
                  placeholder="5 min walk" 
                  {...field} 
                  data-testid="input-distance"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="quietness"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Quietness: {field.value}</FormLabel>
              <FormControl>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  value={[field.value]}
                  onValueChange={(values) => field.onChange(values[0])}
                  data-testid="slider-quietness"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="groupFriendly"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Group Friendly: {field.value}</FormLabel>
              <FormControl>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  value={[field.value]}
                  onValueChange={(values) => field.onChange(values[0])}
                  data-testid="slider-group-friendly"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="lighting"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Lighting: {field.value}</FormLabel>
              <FormControl>
                <Slider
                  min={1}
                  max={10}
                  step={1}
                  value={[field.value]}
                  onValueChange={(values) => field.onChange(values[0])}
                  data-testid="slider-lighting"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="flex gap-2 pt-4">
          <Button 
            type="submit" 
            disabled={mutation.isPending}
            data-testid="button-submit-room"
          >
            {mutation.isPending ? "Saving..." : room ? "Update Room" : "Create Room"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
