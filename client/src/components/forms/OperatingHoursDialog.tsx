import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Clock } from "lucide-react";

interface OperatingHoursDialogProps {
  value: string;
  onChange: (value: string) => void;
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export function OperatingHoursDialog({ value, onChange }: OperatingHoursDialogProps) {
  const [open, setOpen] = useState(false);
  const [hours, setHours] = useState<Record<string, { open: boolean; start: string; end: string }>>(() => {
    // Parse existing value
    const parsed: Record<string, { open: boolean; start: string; end: string }> = {};
    DAYS.forEach(day => {
      parsed[day] = { open: false, start: "09:00", end: "17:00" };
    });
    
    if (value) {
      const parts = value.split(", ");
      parts.forEach(part => {
        const match = part.match(/(\w+(?:\s+\w+)?):?\s*(.+)-(.+)/);
        if (match) {
          const dayName = match[1];
          const day = DAYS.find(d => d.toLowerCase().includes(dayName.toLowerCase()));
          if (day) {
            parsed[day] = {
              open: true,
              start: match[2].trim(),
              end: match[3].trim()
            };
          }
        }
      });
    }
    
    return parsed;
  });

  const handleDayToggle = (day: string) => {
    setHours(prev => ({
      ...prev,
      [day]: { ...prev[day], open: !prev[day].open }
    }));
  };

  const handleTimeChange = (day: string, field: "start" | "end", value: string) => {
    setHours(prev => ({
      ...prev,
      [day]: { ...prev[day], [field]: value }
    }));
  };

  const handleSave = () => {
    const result = DAYS
      .filter(day => hours[day].open)
      .map(day => `${day}: ${hours[day].start}-${hours[day].end}`)
      .join(", ");
    
    onChange(result || "");
    setOpen(false);
  };

  const isAnyDayOpen = DAYS.some(day => hours[day].open);

  return (
    <>
      <Button
        type="button"
        variant="outline"
        onClick={() => setOpen(true)}
        className="w-full justify-start text-left font-normal min-h-9"
        data-testid="button-operating-hours"
      >
        <Clock className="mr-2 h-4 w-4" />
        <span className="truncate">
          {value || "Set operating hours"}
        </span>
      </Button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-md" data-testid="dialog-operating-hours">
          <DialogHeader>
            <DialogTitle>Operating Hours</DialogTitle>
            <DialogDescription>
              Select which days you're open and set your opening and closing times
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 max-h-96 overflow-y-auto py-4">
            {DAYS.map(day => (
              <div key={day} className="flex items-center gap-3 p-2 rounded border">
                <Checkbox
                  checked={hours[day].open}
                  onCheckedChange={() => handleDayToggle(day)}
                  data-testid={`checkbox-${day.toLowerCase()}`}
                />
                <label className="min-w-24 font-medium text-sm">{day}</label>
                {hours[day].open && (
                  <div className="flex gap-2 ml-auto">
                    <Input
                      type="time"
                      value={hours[day].start}
                      onChange={(e) => handleTimeChange(day, "start", e.target.value)}
                      data-testid={`input-${day.toLowerCase()}-start`}
                      className="h-8 w-24 text-sm"
                    />
                    <span className="text-xs text-muted-foreground py-1">to</span>
                    <Input
                      type="time"
                      value={hours[day].end}
                      onChange={(e) => handleTimeChange(day, "end", e.target.value)}
                      data-testid={`input-${day.toLowerCase()}-end`}
                      className="h-8 w-24 text-sm"
                    />
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              data-testid="button-cancel-hours"
            >
              Cancel
            </Button>
            <Button
              type="button"
              onClick={handleSave}
              data-testid="button-save-hours"
            >
              Save Hours
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
