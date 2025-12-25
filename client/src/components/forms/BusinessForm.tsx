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
import { OperatingHoursDialog } from "./OperatingHoursDialog";
import { useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Check, ChevronsUpDown } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useState } from "react";

const BUSINESS_CATEGORIES = [
  "Food & Drink",
  "Shopping & Retail",
  "Services",
  "Education & Learning",
  "Health & Beauty",
  "Entertainment & Leisure",
  "Technology & Electronics",
  "Professional Services",
  "Automotive",
  "Travel & Tourism",
  "Home & Garden",
  "Sports & Fitness",
  "Arts & Culture",
  "Community & Non-profit",
  "Finance & Legal",
  "Real Estate",
  "Other"
];


interface BusinessFormProps {
  business?: Business;
  onSuccess?: () => void;
}

export function BusinessForm({ business, onSuccess }: BusinessFormProps) {
  const { toast } = useToast();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");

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
            <FormItem className="flex flex-col">
              <FormLabel>Category</FormLabel>
              <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant="outline"
                      role="combobox"
                      aria-expanded={open}
                      className={cn(
                        "w-full justify-between",
                        !field.value && "text-muted-foreground"
                      )}
                      data-testid="button-category-select"
                    >
                      {field.value
                        ? BUSINESS_CATEGORIES.find(
                            (category) => category === field.value
                          ) || field.value
                        : "Select a business category"}
                      <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-[--radix-popover-trigger-width] p-0">
                  <Command>
                    <CommandInput 
                      placeholder="Search category..." 
                      onValueChange={setSearch}
                      data-testid="input-category-search"
                    />
                    <CommandList>
                      <CommandEmpty className="py-2 px-4">
                        <Button
                          variant="ghost"
                          className="w-full justify-start text-sm"
                          onClick={() => {
                            field.onChange(search);
                            setOpen(false);
                          }}
                          data-testid="button-add-custom-category"
                        >
                          Add "{search}" as new category
                        </Button>
                      </CommandEmpty>
                      <CommandGroup>
                        {BUSINESS_CATEGORIES.map((category) => (
                          <CommandItem
                            key={category}
                            value={category}
                            onSelect={() => {
                              field.onChange(category);
                              setOpen(false);
                            }}
                            data-testid={`option-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
                          >
                            <Check
                              className={cn(
                                "mr-2 h-4 w-4",
                                category === field.value
                                  ? "opacity-100"
                                  : "opacity-0"
                              )}
                            />
                            {category}
                          </CommandItem>
                        ))}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="hours"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Operating Hours</FormLabel>
              <FormControl>
                <OperatingHoursDialog 
                  value={field.value}
                  onChange={field.onChange}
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
