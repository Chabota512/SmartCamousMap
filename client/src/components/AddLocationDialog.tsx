import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertLocationSchema, type InsertLocation } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { MapPin, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import mapboxgl from 'mapbox-gl';

interface AddLocationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  coordinates: [number, number] | null;
}

export function AddLocationDialog({ open, onOpenChange, coordinates }: AddLocationDialogProps) {
  const { toast } = useToast();
  const [address, setAddress] = useState<string>("");
  const [isLoadingAddress, setIsLoadingAddress] = useState(false);

  const form = useForm<InsertLocation>({
    resolver: zodResolver(insertLocationSchema),
    defaultValues: {
      name: "",
      type: "building",
      latitude: "0",
      longitude: "0",
      status: undefined,
      description: "",
      details: "",
    },
  });

  // Fetch reverse geocoding when coordinates change
  useEffect(() => {
    if (coordinates && open) {
      const [lat, lng] = coordinates;
      
      // Update form coordinates
      form.setValue("latitude", lat.toString());
      form.setValue("longitude", lng.toString());

      // Fetch address from reverse geocoding
      const fetchAddress = async () => {
        setIsLoadingAddress(true);
        try {
          const token = mapboxgl.accessToken || import.meta.env.VITE_MAPBOX_TOKEN;
          
          // Check if token exists before making request
          if (!token) {
            console.error("Mapbox token not found");
            setAddress("Failed to fetch address - missing API key");
            setIsLoadingAddress(false);
            return;
          }
          
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?access_token=${token}`
          );
          
          // Handle HTTP errors and non-200 responses
          if (!response.ok) {
            console.error(`Geocoding API error: ${response.status} ${response.statusText}`);
            setAddress("Failed to fetch address");
            setIsLoadingAddress(false);
            return;
          }
          
          const data = await response.json();
          
          if (data.features && data.features.length > 0) {
            const place = data.features[0];
            setAddress(place.place_name);
            
            // Optionally pre-fill description with the address
            if (!form.getValues("description")) {
              form.setValue("description", place.place_name);
            }
          } else {
            setAddress("Address not found");
          }
        } catch (error) {
          console.error("Error fetching address:", error);
          setAddress("Failed to fetch address");
        } finally {
          setIsLoadingAddress(false);
        }
      };

      fetchAddress();
    }
  }, [coordinates, open]);

  const mutation = useMutation({
    mutationFn: async (data: InsertLocation) => {
      return await apiRequest("POST", "/api/locations", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/locations"] });
      toast({
        title: "Success",
        description: "Location created successfully",
      });
      onOpenChange(false);
      form.reset();
      setAddress("");
    },
    onError: (error: any) => {
      if (error.status === 401) {
        window.location.href = '/api/login';
        return;
      }
      toast({
        title: "Error",
        description: error.message || "Failed to create location",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertLocation) => {
    mutation.mutate(data);
  };

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      form.reset();
      setAddress("");
    }
    onOpenChange(newOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add New Location</DialogTitle>
          <DialogDescription>
            Create a new location by clicking on the map. The coordinates and address will be automatically filled.
          </DialogDescription>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="space-y-2">
              <FormLabel>Coordinates</FormLabel>
              <div className="flex gap-2">
                <FormField
                  control={form.control}
                  name="latitude"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input 
                          placeholder="Latitude" 
                          {...field} 
                          disabled
                          data-testid="input-latitude-readonly"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="longitude"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input 
                          placeholder="Longitude" 
                          {...field} 
                          disabled
                          data-testid="input-longitude-readonly"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="space-y-2">
              <FormLabel>Address</FormLabel>
              <div className="flex items-center gap-2 p-3 border rounded-md bg-muted/50">
                {isLoadingAddress ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">Loading address...</span>
                  </>
                ) : (
                  <>
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm" data-testid="text-address">{address || "Click on map to get address"}</span>
                  </>
                )}
              </div>
            </div>

            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input 
                      placeholder="Engineering Building" 
                      {...field} 
                      data-testid="input-location-name"
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Type</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger data-testid="select-location-type">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="building">Building</SelectItem>
                      <SelectItem value="room">Room</SelectItem>
                      <SelectItem value="business">Business</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description (optional)</FormLabel>
                  <FormControl>
                    <Textarea 
                      placeholder="A description of this location" 
                      {...field}
                      value={field.value || ""}
                      data-testid="input-location-description"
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
                data-testid="button-submit-location"
              >
                {mutation.isPending ? "Creating..." : "Create Location"}
              </Button>
              <Button 
                type="button" 
                variant="outline"
                onClick={() => handleOpenChange(false)}
                data-testid="button-cancel-location"
              >
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
