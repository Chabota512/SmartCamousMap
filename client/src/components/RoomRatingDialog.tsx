import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Volume2, Users, Lightbulb } from "lucide-react";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/useAuth";
import { isUnauthorizedError } from "@/lib/authUtils";
import { useAuthModal } from "@/contexts/AuthContext";

interface RoomRatingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomId: string;
  roomNumber: string;
  building: string;
}

export function RoomRatingDialog({ open, onOpenChange, roomId, roomNumber, building }: RoomRatingDialogProps) {
  const [quietness, setQuietness] = useState([7]);
  const [groupFriendly, setGroupFriendly] = useState([6]);
  const [lighting, setLighting] = useState([8]);
  const { toast } = useToast();
  const { isAuthenticated, isLoading: authLoading } = useAuth();
  const { openAuthModal } = useAuthModal();

  const submitRatingMutation = useMutation({
    mutationFn: async (data: { quietness: number; groupFriendly: number; lighting: number }) => {
      return await apiRequest("POST", `/api/rooms/${roomId}/ratings`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/rooms'] });
      queryClient.invalidateQueries({ queryKey: ['/api/rooms', roomId] });
      toast({
        title: "Rating submitted",
        description: `Thank you for rating ${roomNumber}!`,
      });
      onOpenChange(false);
      setQuietness([7]);
      setGroupFriendly([6]);
      setLighting([8]);
    },
    onError: (error: Error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Login required to submit ratings",
          description: "Create an account or sign in to share your room experience",
        });
        openAuthModal();
      } else {
        toast({
          title: "Error",
          description: error.message || "Failed to submit rating",
          variant: "destructive",
        });
      }
    },
  });

  const handleSubmit = () => {
    if (!isAuthenticated) {
      toast({
        title: "Login required to submit ratings",
        description: "Create an account or sign in to share your room experience",
      });
      openAuthModal();
      return;
    }

    submitRatingMutation.mutate({
      quietness: quietness[0],
      groupFriendly: groupFriendly[0],
      lighting: lighting[0],
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg" data-testid="dialog-room-rating">
        <DialogHeader>
          <DialogTitle>Rate Room {roomNumber}</DialogTitle>
          <DialogDescription>{building}</DialogDescription>
        </DialogHeader>
        
        <div className="space-y-6 py-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Volume2 className="h-4 w-4" />
                Quietness
              </Label>
              <span className="text-sm font-medium">{quietness[0]}/10</span>
            </div>
            <Slider
              value={quietness}
              onValueChange={setQuietness}
              max={10}
              min={1}
              step={1}
              data-testid="slider-quietness"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Users className="h-4 w-4" />
                Group Friendly
              </Label>
              <span className="text-sm font-medium">{groupFriendly[0]}/10</span>
            </div>
            <Slider
              value={groupFriendly}
              onValueChange={setGroupFriendly}
              max={10}
              min={1}
              step={1}
              data-testid="slider-group-friendly"
            />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="flex items-center gap-2">
                <Lightbulb className="h-4 w-4" />
                Lighting Quality
              </Label>
              <span className="text-sm font-medium">{lighting[0]}/10</span>
            </div>
            <Slider
              value={lighting}
              onValueChange={setLighting}
              max={10}
              min={1}
              step={1}
              data-testid="slider-lighting"
            />
          </div>

        </div>

        {!authLoading && !isAuthenticated && (
          <div className="bg-muted p-3 rounded-md text-sm text-muted-foreground" data-testid="text-auth-required">
            Please log in to submit ratings
          </div>
        )}

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-rating">
            Cancel
          </Button>
          <Button 
            onClick={handleSubmit} 
            disabled={!isAuthenticated || submitRatingMutation.isPending || authLoading}
            data-testid="button-submit-rating"
          >
            {submitRatingMutation.isPending ? "Submitting..." : "Submit Rating"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
