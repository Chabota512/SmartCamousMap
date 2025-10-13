import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Star, Volume2, Users, Lightbulb, Wifi } from "lucide-react";
import { useState } from "react";

interface RoomRatingDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  roomNumber: string;
  building: string;
  onSubmit?: (ratings: any) => void;
}

export function RoomRatingDialog({ open, onOpenChange, roomNumber, building, onSubmit }: RoomRatingDialogProps) {
  const [quietness, setQuietness] = useState([7]);
  const [groupFriendly, setGroupFriendly] = useState([6]);
  const [lighting, setLighting] = useState([8]);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const tags = ["Quiet", "Good WiFi", "Power Outlets", "Air Conditioned", "Spacious", "Clean"];

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    );
  };

  const handleSubmit = () => {
    onSubmit?.({
      quietness: quietness[0],
      groupFriendly: groupFriendly[0],
      lighting: lighting[0],
      tags: selectedTags
    });
    onOpenChange(false);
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

          <div className="space-y-3">
            <Label>Tags (Optional)</Label>
            <div className="flex flex-wrap gap-2">
              {tags.map(tag => (
                <Badge
                  key={tag}
                  variant={selectedTags.includes(tag) ? "default" : "outline"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => toggleTag(tag)}
                  data-testid={`badge-tag-${tag.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-rating">
            Cancel
          </Button>
          <Button onClick={handleSubmit} data-testid="button-submit-rating">
            Submit Rating
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
