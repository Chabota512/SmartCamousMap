import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Store, Edit, Plus, AlertCircle, CheckCircle, Clock, XCircle, Ban } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { BusinessForm } from "@/components/forms/BusinessForm";
import { EmptyState } from "@/components/EmptyState";
import { useState } from "react";
import type { Business } from "@shared/schema";

export default function MyBusinessPage() {
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [isCreating, setIsCreating] = useState(false);

  const { data: business, isLoading } = useQuery<Business>({
    queryKey: ['/api/my-business'],
    retry: false,
  });

  const handleCreateClick = () => {
    setIsCreating(true);
    setFormDialogOpen(true);
  };

  const handleEditClick = () => {
    setIsCreating(false);
    setFormDialogOpen(true);
  };

  const handleFormSuccess = () => {
    setFormDialogOpen(false);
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
      case 'banned':
        return (
          <Badge variant="destructive" className="gap-1" data-testid="badge-status-banned">
            <Ban className="h-3 w-3" />
            Banned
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
          description: "Your business listing has been submitted and is awaiting approval from an administrator. You can still edit your listing while it's pending.",
          variant: "default" as const,
        };
      case 'live':
        return {
          icon: CheckCircle,
          title: "Your Business is Live",
          description: "Your business listing is now visible to all users on the platform. You can update your listing details at any time.",
          variant: "default" as const,
        };
      case 'rejected':
        return {
          icon: XCircle,
          title: "Listing Rejected",
          description: "Your business listing was rejected by an administrator. Please contact support for more information. You cannot edit a rejected listing.",
          variant: "destructive" as const,
        };
      case 'banned':
        return {
          icon: Ban,
          title: "Listing Banned",
          description: "Your business listing has been banned by an administrator. Please contact support for more information. You cannot edit a banned listing.",
          variant: "destructive" as const,
        };
      default:
        return null;
    }
  };

  const canEdit = business && business.status !== 'rejected' && business.status !== 'banned';

  if (isLoading) {
    return (
      <div className="flex flex-col h-full overflow-y-auto pb-20">
        <div className="p-4 border-b bg-background">
          <h1 className="text-2xl font-serif font-bold">My Business</h1>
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

  if (!business) {
    return (
      <div className="flex flex-col h-full overflow-y-auto pb-20">
        <div className="p-4 border-b bg-background">
          <h1 className="text-2xl font-serif font-bold">My Business</h1>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          <EmptyState
            icon={Store}
            title="No Business Listing Yet"
            description="Create a business listing to showcase your business on the campus map and connect with students."
            action={{
              label: "Create Business",
              onClick: handleCreateClick
            }}
          />
        </div>

        <Dialog open={formDialogOpen} onOpenChange={setFormDialogOpen}>
          <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Create Business Listing</DialogTitle>
            </DialogHeader>
            <BusinessForm onSuccess={handleFormSuccess} />
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  const statusMessage = getStatusMessage(business.status);

  return (
    <div className="flex flex-col h-full overflow-y-auto pb-20">
      <div className="p-4 border-b bg-background">
        <h1 className="text-2xl font-serif font-bold">My Business</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {statusMessage && (
          <Alert variant={statusMessage.variant} data-testid="alert-status">
            <statusMessage.icon className="h-4 w-4" />
            <AlertDescription>
              <div className="font-semibold">{statusMessage.title}</div>
              <div className="text-sm mt-1">{statusMessage.description}</div>
            </AlertDescription>
          </Alert>
        )}

        <Card className="p-6" data-testid="card-business">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Store className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold" data-testid="text-business-name">{business.name}</h2>
                <p className="text-sm text-muted-foreground" data-testid="text-business-category">{business.category}</p>
              </div>
            </div>
            {getStatusBadge(business.status)}
          </div>

          <div className="space-y-3">
            <div>
              <div className="text-sm font-medium text-muted-foreground">Hours</div>
              <div className="text-sm" data-testid="text-business-hours">{business.hours}</div>
            </div>

            {business.description && (
              <div>
                <div className="text-sm font-medium text-muted-foreground">Description</div>
                <div className="text-sm" data-testid="text-business-description">{business.description}</div>
              </div>
            )}

            {business.distance && (
              <div>
                <div className="text-sm font-medium text-muted-foreground">Distance</div>
                <div className="text-sm" data-testid="text-business-distance">{business.distance}</div>
              </div>
            )}

            {business.logo && (
              <div>
                <div className="text-sm font-medium text-muted-foreground">Logo URL</div>
                <div className="text-sm break-all" data-testid="text-business-logo">{business.logo}</div>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-6 pt-4 border-t">
            {canEdit ? (
              <Button
                onClick={handleEditClick}
                data-testid="button-edit-business"
              >
                <Edit className="h-4 w-4 mr-2" />
                Edit Business
              </Button>
            ) : (
              <Button
                disabled
                variant="outline"
                data-testid="button-edit-business-disabled"
              >
                <Edit className="h-4 w-4 mr-2" />
                Cannot Edit
              </Button>
            )}
          </div>
        </Card>
      </div>

      <Dialog open={formDialogOpen} onOpenChange={setFormDialogOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>
              {isCreating ? "Create Business Listing" : "Edit Business Listing"}
            </DialogTitle>
          </DialogHeader>
          <BusinessForm
            business={isCreating ? undefined : business}
            onSuccess={handleFormSuccess}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
