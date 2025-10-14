import { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center" data-testid="empty-state">
      <div className="rounded-full bg-muted/50 p-6 mb-6">
        <Icon className="h-12 w-12 text-muted-foreground" data-testid="empty-state-icon" />
      </div>
      <h3 className="text-xl font-semibold mb-2" data-testid="empty-state-title">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-md" data-testid="empty-state-description">
        {description}
      </p>
      {action && (
        <Button
          variant="outline"
          onClick={action.onClick}
          data-testid="empty-state-action"
        >
          {action.label}
        </Button>
      )}
    </div>
  );
}
