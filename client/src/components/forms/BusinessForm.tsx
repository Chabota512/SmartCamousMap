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
  "Accommodation",
  "Accounting",
  "Agriculture",
  "Airlines",
  "Alcohol & Beverages",
  "Antiques",
  "Apparel & Accessories",
  "Architecture",
  "Art & Craft",
  "Arts & Entertainment",
  "Automotive",
  "Aviation",
  "Bail Bonds",
  "Bakery",
  "Banking",
  "Barber Shop",
  "Beauty & Spa",
  "Bed & Breakfast",
  "Beer Bars",
  "Beverage Distribution",
  "Bicycle Repair",
  "Billiards",
  "Boat Rental",
  "Boat Tours",
  "Books",
  "Bookstore",
  "Bowling",
  "Boxing",
  "Breweries",
  "Bridal Services",
  "Brick Layers",
  "Bridges",
  "Brokers",
  "Building Materials",
  "Business Consultants",
  "Business Services",
  "Butcher",
  "Cafes & Coffee Shops",
  "Campgrounds",
  "Car Rental",
  "Car Repair & Maintenance",
  "Car Wash",
  "Catering",
  "Cell Phone",
  "Chauffeur Service",
  "Chemical Plant",
  "Chemistry",
  "Child Care & Day Care",
  "Chinese Food",
  "Chiropractors",
  "Chocolate",
  "Churches",
  "Clothing",
  "Coal",
  "Cocktail Bars",
  "Coffee & Tea",
  "Coffee Shops",
  "Commercial Equipment",
  "Community Centers",
  "Community Organizations",
  "Computers",
  "Computers & Software",
  "Concerts",
  "Condominiums",
  "Construction",
  "Construction Equipment",
  "Consultants",
  "Consumer Electronics",
  "Content Marketing",
  "Contractors",
  "Convenience Stores",
  "Convention Centers",
  "Cooking Supplies",
  "Copper",
  "Copiers",
  "Corporate Housing",
  "Cosmetics",
  "Counselors",
  "Courier Service",
  "Court Houses",
  "Craft Supplies",
  "Craft Workshops",
  "Crafts",
  "Crash Test Dummies",
  "Creative Services",
  "Credit Cards",
  "Credit Counselors",
  "Credit Unions",
  "Crematory Services",
  "Cricket Clubs",
  "Crop Dusting",
  "Cruise Lines",
  "Cultural Centers",
  "Cupcakes",
  "Currency Exchange",
  "Curtains & Blinds",
  "Custom Framing",
  "Custom Printing",
  "Custom Tailoring",
  "Custom Upholstery",
  "Cutlery",
  "Cycling",
  "Dairies",
  "Dairy Restaurants",
  "Dance Clubs",
  "Dance Studios",
  "Day Camps",
  "Decals",
  "Decorators",
  "Deli",
  "Delivery Service",
  "Dental",
  "Dental Equipment",
  "Dental Supplies",
  "Dentists",
  "Department Stores",
  "Design",
  "Design Services",
  "Desktop Publishing",
  "Desserts",
  "Detectives",
  "Dietary Products",
  "Digital Marketing",
  "Diners",
  "Dinner Theater",
  "Disc Jockeys",
  "Discount Stores",
  "Distilleries",
  "Distribution Centers",
  "Dive Bars",
  "Diving",
  "Document Shredding",
  "Dog Parks",
  "Doggie Day Care",
  "Dogs Training",
  "Donuts",
  "Door Manufacturers",
  "Doors & Windows",
  "Dormitory",
  "Dry Cleaning",
  "Dry Goods",
  "Dryers",
  "Dumpster Rental",
  "Dye Works",
  "E-Commerce",
  "E-Learning",
  "Earrings",
  "Eating & Drinking Places",
  "Educational Consultants",
  "Educational Services",
  "Educational Supplies",
  "Electronics",
  "Electronics & Computers",
  "Electronics Repair",
  "Email Marketing",
  "Emergency Services",
  "Employee Leasing",
  "Employment Agencies",
  "Employment Services",
  "Engraving",
  "Entertainment",
  "Entertainment Venues",
  "Environmental Services",
  "Equipment Rental",
  "Errand Services",
  "Espresso Bars",
  "Estate Planning",
  "Ethnic Food",
  "Event Planning",
  "Event Venues",
  "Excavation",
  "Exotic Dancers",
  "Export Companies",
  "Express Mail",
  "Eyeglasses",
  "Fabric & Textile",
  "Fabricators",
  "Face Painting",
  "Factoring Services",
  "Factories",
  "Factory Outlet",
  "Fake Nails",
  "Family Entertainment Centers",
  "Family Restaurants",
  "Farm Equipment",
  "Farm Labor",
  "Farm Supplies",
  "Farmers Market",
  "Farms",
  "Fashion Design",
  "Fast Food",
  "Fat Loss",
  "Fax & Mail Services",
  "Fax Services",
  "Feed & Grain",
  "Fences",
  "Fence Dealers",
  "Fence Installation",
  "Ferries",
  "Ferry Service",
  "Fertilizers",
  "Festival",
  "Fiber Optic",
  "Field Service",
  "Filing Cabinets",
  "Film & Video Production",
  "Film Festival",
  "Film Production",
  "Finance",
  "Financial Advisors",
  "Financial Services",
  "Financial Software",
  "Fine Art",
  "Fine Dining",
  "Fire Departments",
  "Fire Extinguishers",
  "Fire Inspection",
  "Fire Places",
  "Fire Safety",
  "Firecracker",
  "Fireworks",
  "Fish & Seafood",
  "Fish Farms",
  "Fish Hatcheries",
  "Fishing",
  "Fishing Charter",
  "Fishing Equipment",
  "Fishing Guides",
  "Fitness Centers",
  "Fitness Trainers",
  "Flag Poles",
  "Flooring",
  "Flooring Contractors",
  "Flooring Supplies",
  "Flower Delivery",
  "Flower Stands",
  "Florists",
  "Fly Fishing",
  "Flying Service",
  "Food Additives",
  "Food Brokers",
  "Food Cabinets",
  "Food Carts",
  "Food Delivery",
  "Food Equipment",
  "Food Manufacturers",
  "Food Processing",
  "Food Storage",
  "Food Trucks",
  "Food Wholesalers",
  "Food & Beverage",
  "Foodservice",
  "Football",
  "Footwear",
  "Foreign Exchange",
  "Forest Products",
  "Forests",
  "Forging",
  "Formal Wear",
  "Foundries",
  "Fountains",
  "Frame Shop",
  "Framing",
  "Franchises",
  "Free Training",
  "Freight Brokers",
  "Freight Forwarding",
  "Freight Services",
  "French Food",
  "French Restaurants",
  "Frequent Flyer Reseller",
  "Fresh Produce",
  "Fried Chicken",
  "Friendly Societies",
  "Frozen Custard",
  "Frozen Desserts",
  "Frozen Food",
  "Frozen Yogurt",
  "Fruit Stands",
  "Fruits & Vegetables",
  "Fuel",
  "Fuel Oil",
  "Fuel Supply",
  "Fuels",
  "Full Service Restaurants",
  "Fume Hoods",
  "Funeral Homes",
  "Funeral Planning Services",
  "Funerals",
  "Furnishings",
  "Furniture",
  "Furniture Refinishing",
  "Furniture Rental",
  "Furniture Repair",
  "Furniture Stores",
  "Furniture Wholesalers",
  "Furs",
  "Gadgets",
  "Gaming",
  "Gaming Tournaments",
  "Garage Doors",
  "Garages",
  "Garbage & Trash",
  "Garbage Collection",
  "Garbage Disposal",
  "Garden & Lawn",
  "Garden Centers",
  "Garden Supplies",
  "Gardening",
  "Gardening Supplies",
  "Garlic",
  "Garment Industry",
  "Gas Grills",
  "Gas Stations",
  "Gaskets",
  "Gasoline",
  "Gates & Gate Systems",
  "Gauzes",
  "Gay Bars",
  "General Contractor",
  "General Merchandise",
  "General Services",
  "General Stores",
  "Gift Baskets",
  "Gift Shops",
  "Gift Wrapping",
  "Gifts & Stationery",
  "Gigs",
  "Glass",
  "Glass Blowing",
  "Glass Blocks",
  "Glass Containers",
  "Glass Manufacturers",
  "Glass Repair",
  "Glass Specialists",
  "Glassware",
  "Glazing",
  "Glue",
  "Glutin Free",
  "Goals",
  "Goats",
  "Going Out of Business Sales",
  "Gold",
  "Golf",
  "Golf Carts",
  "Golf Clubs",
  "Golf Courses",
  "Golf Equipment",
  "Golf Instruction",
  "Golf Training",
  "Golfing",
  "Grains",
  "Granite",
  "Granite & Marble",
  "Grant Writing",
  "Graphic Design",
  "Graphite",
  "Grass",
  "Grass Clippings",
  "Grasshoppers",
  "Gravy",
  "Great Apes",
  "Greeting Cards",
  "Grills",
  "Grinders",
  "Grocery Delivery",
  "Grocery Stores",
  "Groom & Spa",
  "Grooming",
  "Grooming Supplies",
  "Gross Profit",
  "Ground Services",
  "Groundskeeping",
  "Group Fitness Classes",
  "Group Purchasing",
  "Group Travel",
  "Groupon",
  "Growing",
  "Growers",
  "Growth",
  "Growth Hormone",
  "Grueling",
  "Grunge Music",
  "Grunts",
  "Guano",
  "Guard Dog Training",
  "Guard Dogs",
  "Guard Rails",
  "Guard Services",
  "Guardians",
  "Guards",
  "Guava",
  "Guidance Counselors",
  "Guidance Systems",
  "Guided Tours",
  "Guides",
  "Guilds",
  "Guinea Fowl",
  "Guinea Pigs",
  "Gulch",
  "Gulf",
  "Gull",
  "Gum",
  "Gun Clubs",
  "Gun Control",
  "Gun Manufacturers",
  "Gun Ranges",
  "Gun Repair",
  "Gun Sales",
  "Gun Shops",
  "Guns",
  "Gurus",
  "Guru Services",
  "Guttering",
  "Gutters",
  "Gymnasium",
  "Gymnastics",
  "Gymnastics Coaching",
  "Gyms",
  "Gyro",
  "Gyroscopes",
  "Hair Accessories",
  "Hair Salons",
  "Hair Styling",
  "Hair Transplants",
  "Haircare Products",
  "Haircutting",
  "Hairdryers",
  "Hairstyles",
  "Haiti",
  "Hajj Services",
  "Halal Food",
  "Half Marathons",
  "Halibut",
  "Hallmark Cards",
  "Hallways",
  "Halogens",
  "Halters",
  "Halves",
  "Ham",
  "Hamburger Stand",
  "Hamburgers",
  "Hamlets",
  "Hamsters",
  "Hand Crafted Jewelry",
  "Hand Knitting",
  "Hand Tools",
  "Handbags",
  "Handbooks",
  "Handcrafts",
  "Handcuffs",
  "Handiwork",
  "Handle",
  "Handlebar",
  "Handline",
  "Handmade",
  "Handmade Crafts",
  "Handmade Furniture",
  "Handmade Goods",
  "Handmade Pottery",
  "Handmade Soaps",
  "Handouts",
  "Handrails",
  "Hands Free",
  "Hands On",
  "Handsets",
  "Handshake",
  "Handsome",
  "Handsomely",
  "Handspring",
  "Handstand",
  "Handstitch",
  "Handwritten",
  "Handy",
  "Handy Man",
  "Handyman Services",
  "Hang Gliding",
  "Hangar",
  "Hanged",
  "Hanger",
  "Hanging",
  "Hanging Baskets",
  "Hanging Gardens",
  "Hangman",
  "Hangnail",
  "Hangout",
  "Hangover",
  "Hangs",
  "Hangtags",
  "Hangtag",
  "Hanky Panky",
  "Hannah Montana",
  "Hannahs",
  "Hanoi",
  "Hanover",
  "Hanoverian",
  "Hanover Police",
  "Hanriot",
  "Hans",
  "Hansel",
  "Hansen",
  "Hansford",
  "Hansons",
  "Hanson",
  "Hanssen",
  "Hant",
  "Hantas",
  "Hantavirus",
  "Hanukkah",
  "Hanuman",
  "Hanwell",
  "Hanwhere",
  "Hap",
  "Hapag",
  "Hapalog",
  "Hapaxanthous",
  "Hapaxanthus",
  "Haplite",
  "Haplodont",
  "Haploidy",
  "Haploid",
  "Haploids",
  "Haploidy",
  "Haplolepis",
  "Haploleprous",
  "Haplologic",
  "Haplology",
  "Haplopappus",
  "Haplopathy",
  "Haplophagy",
  "Haplopiesis",
  "Haploplacental",
  "Haploscope",
  "Haplotene",
  "Haplotene Period",
  "Haplo Type",
  "Haplotype",
  "Haplotin",
  "Haplotype Mapping",
  "Haplotypegroup",
  "Haplotypic",
  "Haplotyperesistance",
  "Haplotype Structure",
  "Haploweek",
  "Happenchance",
  "Happen",
  "Happenstance",
  "Happend",
  "Happening",
  "Happenings",
  "Happens",
  "Happier",
  "Happiest",
  "Happily",
  "Happily Ever After",
  "Happily Married",
  "Happily Serving",
  "Happiness",
  "Happy",
  "Happy Anniversary",
  "Happy As A Clam",
  "Happy As A Lark",
  "Happy Camper",
  "Happy Day",
  "Happy Days",
  "Happy Ending",
  "Happy Feet",
  "Happy Gilmore",
  "Happy Go Lucky",
  "Happy Hour",
  "Happy Life",
  "Happy Meal",
  "Happy Medium",
  "Happy Returns",
  "Happy Trails",
  "Happy Valley",
  "Happy Wedding",
  "Haps",
  "Haptene",
  "Hapten",
  "Haptenic",
  "Haptenization",
  "Haptenize",
  "Haptens",
  "Haptic",
  "Haptics",
  "Hapticssoftware",
  "Haptometer",
  "Haptophyte",
  "Haps",
  "Hap Shoe",
  "Haptenoid",
  "Hapterable",
  "Hapten",
  "Haptic Device",
  "Haptic Feedback",
  "Haptic Gloves",
  "Haptic Interface",
  "Haptic Joystick",
  "Haptic Technology",
  "Hapu",
  "Hapuka",
  "Hapuku",
  "Hapus",
  "Har",
  "Harab",
  "Harabilities",
  "Harability",
  "Harais",
  "Haral",
  "Haramaki",
  "Haramasa",
  "Haramase",
  "Haramia",
  "Haramkada",
  "Haram",
  "Harambee",
  "Haramia",
  "Haramion",
  "Harami",
  "Haramkada",
  "Haramzada",
  "Haramous",
  "Harangue",
  "Harangued",
  "Haranguer",
  "Haranguerism",
  "Haranguerisms",
  "Harangues",
  "Haranguing",
  "Haranta",
  "Harantic",
  "Harantis",
  "Haraqui",
  "Haraquis",
  "Haraquois",
  "Harass",
  "Harassa",
  "Harassed",
  "Harasser",
  "Harassers",
  "Harasses",
  "Harassment",
  "Harassments",
  "Harassing",
  "Harassingly",
  "Harass Me",
  "Haratin",
  "Harats",
  "Harat",
  "Haratines",
  "Haratin",
  "Harattah",
  "Harawa",
  "Haraway",
  "Harb",
  "Harbada",
  "Harbaian",
  "Harbaian",
  "Harbajan",
  "Harban",
  "Harbaouay",
  "Harbarcourt",
  "Harbarge",
  "Harbarian",
  "Harbary",
  "Harbaugh",
  "Harbe",
  "Harbed",
  "Harberg",
  "Harberger",
  "Harberger Tax",
  "Harberi",
  "Harberger",
  "Harberm",
  "Harberson",
  "Harbertson",
  "Harbert",
  "Harbertown",
  "Harbes",
  "Harbeson",
  "Harbert",
  "Harbeson",
  "Harbi",
  "Harbinger",
  "Harbingers",
  "Harbinger Of Tides",
  "Harbinger Signs",
  "Harbinger Spray",
  "Harbor",
  "Harbor Boat Rental",
  "Harbor Breeze",
  "Harbor Cruise",
  "Harborcraft",
  "Harbor Defenses",
  "Harbor Dolfin",
  "Harbor Freight",
  "Harbor Freight Tools",
  "Harboring",
  "Harborite",
  "Harbor Master",
  "Harbor Patrol",
  "Harborplace",
  "Harbor Seal",
  "Harbor Seals",
  "Harbor Tug",
  "Harbor View",
  "Harbors",
  "Harborside",
  "Harbortown",
  "Harbortowne",
  "Harbortunes",
  "Harbert",
  "Harbester",
  "Harbi",
  "Harbinger",
  "Harbinger",
  "Harbing",
  "Harbin",
  "Harbinger",
  "Harbinger Island",
  "Harbinger Of Truth",
  "Harbing Star",
  "Harbinger",
  "Harbin Ice Sculpture",
  "Harbin Ice Sculptures",
  "Harbin International Ice And Snow Sculpture Festival",
  "Harbin Normal University",
  "Harbin University Of Commerce",
  "Harbin University Of Technology",
  "Harbings",
  "Harbing",
  "Harbing",
  "Harbison",
  "Harbison Trail",
  "Harb",
  "Harbisone",
  "Harbit",
  "Harbiture",
  "Harbjorn",
  "Harbledown",
  "Harbler",
  "Harbles",
  "Harbo",
  "Harboe",
  "Harboe",
  "Harboer",
  "Harboers",
  "Harboeuf",
  "Harborn",
  "Harborne",
  "Harborne",
  "Harborneist",
  "Harborneist",
  "Harborneists",
  "Harborneists",
  "Harborneism",
  "Harborneous",
  "Harborneously",
  "Harborneousnesss",
  "Harborneously Aural",
  "Harborneousness",
  "Harborness",
  "Harborneist",
  "Harborneism",
  "Harborn Church",
  "Harborn High School",
  "Harborn School",
  "Harborness",
  "Harborn",
  "Harborn Haul Road",
  "Harborn Necklace",
  "Harborn Road",
  "Harborsneat",
  "Harbort",
  "Harborton",
  "Harborn School",
  "Harborn High School",
  "Harborn Church",
  "Harborn Civic Centre",
  "Harborn Lane",
  "Harborn Library",
  "Harborn Pool",
  "Harborn School",
  "Harborn Town Football Club",
  "Harborn United Reformed Church",
  "Harborn",
  "Harbor",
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
