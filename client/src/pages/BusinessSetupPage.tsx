import { Button } from "@/components/ui/button";
import { ArrowLeft, Store, Image as ImageIcon, Layout, ArrowRight, Clock, Plus } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";

import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation } from "wouter";

export default function BusinessSetupPage({ onBack }: { onBack: () => void }) {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    logo: "",
    coverImage: "",
    description: "",
    extendedDescription: "",
    hours: "",
    isOpen: true,
    whatsapp: "",
    phone: "",
    location: "",
    products: [] as any[],
  });

  const updateField = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Identity & Branding</h2>
              <p className="text-muted-foreground">Set up how your business looks on campus.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Name</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Copperbelt Cakes"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Logo URL</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.logo}
                  onChange={(e) => updateField("logo", e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Cover Image URL (Optional)</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.coverImage}
                  onChange={(e) => updateField("coverImage", e.target.value)}
                  placeholder="https://example.com/cover.png"
                />
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Business Information</h2>
              <p className="text-muted-foreground">Tell students what your business is about.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Short Tagline</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="One sentence about your business"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Extended Description</label>
                <textarea 
                  className="min-h-[120px] w-full bg-background border rounded-lg p-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none" 
                  value={formData.extendedDescription}
                  onChange={(e) => updateField("extendedDescription", e.target.value)}
                  placeholder="Detailed information about your services, history, etc."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Hours</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.hours}
                  onChange={(e) => updateField("hours", e.target.value)}
                  placeholder="e.g. Mon-Fri: 08:00 - 17:00"
                />
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                <div className="space-y-0.5">
                  <p className="text-sm font-semibold">Currently Open</p>
                  <p className="text-xs text-muted-foreground">Toggle your business status</p>
                </div>
                <Button 
                  variant={formData.isOpen ? "default" : "outline"}
                  size="sm"
                  onClick={() => updateField("isOpen", !formData.isOpen)}
                >
                  {formData.isOpen ? "Open" : "Closed"}
                </Button>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Products & Services</h2>
              <p className="text-muted-foreground">Add multiple products or services you offer.</p>
            </div>
            
            <div className="space-y-4">
              {formData.products.map((p, i) => (
                <Card key={p.id} className="p-4 space-y-4 relative group">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="absolute top-2 right-2 h-8 w-8 text-destructive"
                    onClick={() => {
                      const newProducts = formData.products.filter((_, idx) => idx !== i);
                      updateField("products", newProducts);
                    }}
                  >
                    <Plus className="h-4 w-4 rotate-45" />
                  </Button>
                  
                  <div className="grid gap-3">
                    <input 
                      className="h-10 w-full bg-background border rounded-lg px-3 text-sm font-bold focus:ring-2 focus:ring-primary/20 outline-none" 
                      placeholder="Product/Service Name"
                      value={p.name}
                      onChange={(e) => {
                        const newProducts = [...formData.products];
                        newProducts[i].name = e.target.value;
                        updateField("products", newProducts);
                      }}
                    />
                    <div className="flex gap-2">
                      <input 
                        className="h-10 flex-1 bg-background border rounded-lg px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                        placeholder="Price (Optional)"
                        value={p.price}
                        onChange={(e) => {
                          const newProducts = [...formData.products];
                          newProducts[i].price = e.target.value;
                          updateField("products", newProducts);
                        }}
                      />
                      <input 
                        className="h-10 flex-1 bg-background border rounded-lg px-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none" 
                        placeholder="Category"
                        value={p.category}
                        onChange={(e) => {
                          const newProducts = [...formData.products];
                          newProducts[i].category = e.target.value;
                          updateField("products", newProducts);
                        }}
                      />
                    </div>
                    <textarea 
                      className="min-h-[80px] w-full bg-background border rounded-lg p-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none resize-none" 
                      placeholder="Brief description"
                      value={p.description}
                      onChange={(e) => {
                        const newProducts = [...formData.products];
                        newProducts[i].description = e.target.value;
                        updateField("products", newProducts);
                      }}
                    />
                  </div>
                </Card>
              ))}

              <Button variant="outline" className="w-full border-dashed h-12" onClick={() => {
                const newProduct = { id: Math.random().toString(), name: "", price: "", description: "", category: "" };
                updateField("products", [...formData.products, newProduct]);
              }}>
                <Plus className="h-4 w-4 mr-2" />
                Add Product or Service
              </Button>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Contact & Location</h2>
              <p className="text-muted-foreground">Help students reach you and find your spot.</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">WhatsApp Number</label>
                <div className="flex gap-2">
                  <div className="h-12 w-12 bg-muted rounded-lg flex items-center justify-center">
                    <span className="text-xs font-bold">+260</span>
                  </div>
                  <input 
                    className="h-12 flex-1 bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                    value={formData.whatsapp}
                    onChange={(e) => updateField("whatsapp", e.target.value)}
                    placeholder="97..."
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Phone Number</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="e.g. 097..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Physical Location</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4 focus:ring-2 focus:ring-primary/20 outline-none transition-all" 
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  placeholder="e.g. Near Graduation Square, Riverside Campus"
                />
              </div>
              
              <div className="pt-4 space-y-4">
                <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Visibility & Platform Control</p>
                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold">Public Visibility</p>
                    <p className="text-xs text-muted-foreground">Is this listing published?</p>
                  </div>
                  <Button variant="outline" size="sm">Published</Button>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const handlePublish = async () => {
    setIsSubmitting(true);
    try {
      // Basic validation
      if (!formData.name) {
        toast({ title: "Name required", description: "Please enter a business name", variant: "destructive" });
        setStep(1);
        return;
      }

      await apiRequest("POST", "/api/businesses", {
        ...formData,
        category: "General", // Default for now
        status: "live",
      });

      toast({ title: "Success!", description: "Your business is now live on campus." });
      queryClient.invalidateQueries({ queryKey: ["/api/businesses"] });
      queryClient.invalidateQueries({ queryKey: ["/api/my-business"] });
      setLocation("/profile"); // Redirect to profile where "My Business" is
    } catch (error: any) {
      toast({ 
        title: "Publication failed", 
        description: error.message || "There was an error publishing your business.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden relative">
      <div className="w-16 hover:w-80 group/sidebar transition-all duration-500 ease-in-out border-r bg-muted/30 flex flex-col shrink-0 relative z-50 overflow-hidden">
        <div className="p-4 flex flex-col h-full">
          <div className="pb-4 mb-8 border-b opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full h-8 w-8 shrink-0" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div className="flex items-center justify-center shrink-0">
                  <Store className="h-4 w-4 text-primary" />
                </div>
                <div className="truncate">
                  <p className="text-xs font-bold truncate">Set Up Your Business</p>
                  <p className="text-[10px] text-muted-foreground truncate">Join the campus marketplace</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-1 flex-1">
            {[
              { id: 1, label: "Identity & Branding" },
              { id: 2, label: "Business Info" },
              { id: 3, label: "Products & Services" },
              { id: 4, label: "Contact & Location" }
            ].map((s) => (
              <div 
                key={s.id}
                className={`flex items-center gap-3 p-2 text-[11px] font-bold cursor-pointer transition-all duration-300 rounded-lg border overflow-hidden ${
                  step === s.id 
                    ? 'border-primary/20 bg-primary/10 text-primary' 
                    : 'border-transparent opacity-60 hover:bg-muted/80 hover:opacity-100'
                }`}
                onClick={() => setStep(s.id)}
              >
                <div className={`h-8 w-8 shrink-0 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${step === s.id ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                  {s.id}
                </div>
                <span className="whitespace-nowrap opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-auto pt-4 opacity-0 group-hover/sidebar:opacity-100 transition-opacity duration-300">
            <Button 
              className="w-full justify-between group h-10 px-3" 
              disabled={isSubmitting}
              onClick={() => {
                if (step === 4) {
                  handlePublish();
                } else {
                  setStep(s => Math.min(s + 1, 4));
                }
              }}
            >
              <span className="text-xs truncate">{isSubmitting ? 'Publishing...' : step === 4 ? 'Publish Listing' : 'Next Step'}</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1" />
            </Button>
          </div>
        </div>
      </div>
      
      <main className="flex-1 bg-background overflow-y-auto">
        <div className="flex items-start justify-center p-8 pt-12 min-h-screen">
          <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12">
            <div className="space-y-8">
              {renderStep()}

              <div className="space-y-4 pt-8 border-t">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground">Preview</p>
                <div className="p-8 bg-muted/20 rounded-2xl border border-dashed border-muted flex flex-col items-center justify-center text-center">
                  <Layout className="h-8 w-8 text-muted-foreground/40 mb-3" />
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">Your listing will appear here as you add details. This helps you visualize how students will see your business.</p>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-8 space-y-4">
                <p className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">Live Preview</p>
                <Card className="overflow-hidden shadow-2xl border-none ring-1 ring-black/5 bg-background scale-[0.95] origin-top">
                  <div className="relative aspect-video bg-muted flex items-center justify-center group overflow-hidden">
                    {formData.coverImage ? (
                      <img src={formData.coverImage} className="w-full h-full object-cover" alt="Cover" />
                    ) : (
                      <ImageIcon className="h-12 w-12 text-muted-foreground/30" />
                    )}
                    {formData.logo && (
                      <div className="absolute bottom-4 left-4 h-16 w-16 rounded-xl border-4 border-background bg-background shadow-lg overflow-hidden">
                        <img src={formData.logo} className="w-full h-full object-cover" alt="Logo" />
                      </div>
                    )}
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-bold truncate">
                          {formData.name || "Business Name"}
                        </h3>
                        {formData.isOpen ? (
                          <div className="px-2 py-0.5 bg-green-500/10 text-green-600 text-[10px] font-bold rounded uppercase tracking-wider">Open</div>
                        ) : (
                          <div className="px-2 py-0.5 bg-red-500/10 text-red-600 text-[10px] font-bold rounded uppercase tracking-wider">Closed</div>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {formData.description || "Business description will appear here..."}
                      </p>
                    </div>
                    
                    {formData.hours && (
                      <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-primary" />
                        <span>{formData.hours}</span>
                      </div>
                    )}

                    <div className="space-y-3 pt-2">
                      <p className="text-xs font-bold uppercase text-muted-foreground tracking-widest">Featured Products</p>
                      <div className="grid grid-cols-2 gap-2">
                        {formData.products.length > 0 ? (
                          formData.products.slice(0, 2).map((p: any) => (
                            <div key={p.id} className="p-2 bg-muted/50 rounded-lg border border-primary/5">
                              <p className="text-[11px] font-bold truncate">{p.name || "Product Name"}</p>
                              <p className="text-[10px] text-primary font-medium">{p.price ? `K${p.price}` : "Free/Ask"}</p>
                            </div>
                          ))
                        ) : (
                          <>
                            <div className="h-12 bg-muted rounded-lg animate-pulse"></div>
                            <div className="h-12 bg-muted rounded-lg animate-pulse"></div>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t flex items-center justify-between">
                      <div className="flex gap-3">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                          <Store className="h-4 w-4" />
                        </div>
                        <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                          <ImageIcon className="h-4 w-4" />
                        </div>
                      </div>
                      <div className="px-3 py-1 bg-muted rounded-full text-[10px] font-medium">Just updated</div>
                    </div>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
