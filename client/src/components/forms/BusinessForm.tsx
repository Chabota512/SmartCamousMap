import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertBusinessSchema, type InsertBusiness, type Business } from "@shared/schema";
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
import { Textarea } from "@/components/ui/textarea";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface BusinessFormProps {
  business?: Business;
  onSuccess?: () => void;
}

export function BusinessForm({ business, onSuccess }: BusinessFormProps) {
  const { toast } = useToast();

  const form = useForm<InsertBusiness>({
    resolver: zodResolver(insertBusinessSchema),
    defaultValues: business
      ? {
          name: business.name,
          category: business.category,
          hours: business.hours,
          description: business.description || "",
          distance: business.distance || "",
          logo: business.logo || "",
        }
      : {
          name: "",
          category: "",
          hours: "",
          description: "",
          distance: "",
          logo: "",
        },
  });

  const mutation = useMutation({
    mutationFn: async (data: InsertBusiness) => {
      if (business) {
        return await apiRequest(`/api/businesses/${business.id}`, {
          method: "PATCH",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        });
      } else {
        return await apiRequest("/api/businesses", {
          method: "POST",
          body: JSON.stringify(data),
          headers: { "Content-Type": "application/json" },
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/businesses"] });
      toast({
        title: "Success",
        description: business ? "Business updated successfully" : "Business created successfully",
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
        description: error.message || "Failed to save business",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: InsertBusiness) => {
    mutation.mutate(data);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Starbucks" 
                  {...field} 
                  data-testid="input-business-name"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="category"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Category</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Coffee Shop" 
                  {...field} 
                  data-testid="input-category"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hours"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Hours</FormLabel>
              <FormControl>
                <Input 
                  placeholder="Mon-Fri: 7am-9pm" 
                  {...field} 
                  data-testid="input-hours"
                />
              </FormControl>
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
                  placeholder="A cozy coffee shop with great atmosphere" 
                  {...field} 
                  data-testid="input-description"
                />
              </FormControl>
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
                  placeholder="2 min walk" 
                  {...field} 
                  data-testid="input-business-distance"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="logo"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Logo URL (optional)</FormLabel>
              <FormControl>
                <Input 
                  placeholder="https://example.com/logo.png" 
                  {...field} 
                  data-testid="input-logo"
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
            data-testid="button-submit-business"
          >
            {mutation.isPending ? "Saving..." : business ? "Update Business" : "Create Business"}
          </Button>
        </div>
      </form>
    </Form>
  );
}
