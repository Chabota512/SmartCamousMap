import { Button } from "@/components/ui/button";
import { ArrowLeft, Store, Image as ImageIcon, Layout, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";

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
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  placeholder="e.g. Copperbelt Cakes"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Logo URL</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.logo}
                  onChange={(e) => updateField("logo", e.target.value)}
                  placeholder="https://example.com/logo.png"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Cover Image URL (Optional)</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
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
                <label className="text-sm font-semibold">Short Description</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  placeholder="One sentence about your business"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Extended Description</label>
                <textarea 
                  className="min-h-[120px] w-full bg-background border rounded-lg p-4" 
                  value={formData.extendedDescription}
                  onChange={(e) => updateField("extendedDescription", e.target.value)}
                  placeholder="Detailed information about your services, history, etc."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Hours</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.hours}
                  onChange={(e) => updateField("hours", e.target.value)}
                  placeholder="e.g. Mon-Fri: 08:00 - 17:00"
                />
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Products & Services</h2>
              <p className="text-muted-foreground">Add what you are offering to students.</p>
            </div>
            <Button variant="outline" className="w-full border-dashed" onClick={() => {
              const newProduct = { id: Math.random().toString(), name: "", price: "", description: "" };
              updateField("products", [...formData.products, newProduct]);
            }}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product or Service
            </Button>
            <div className="space-y-4">
              {formData.products.map((p, i) => (
                <Card key={p.id} className="p-4 space-y-3">
                  <input 
                    className="h-10 w-full bg-background border rounded-lg px-3 text-sm font-bold" 
                    placeholder="Product Name"
                    value={p.name}
                    onChange={(e) => {
                      const newProducts = [...formData.products];
                      newProducts[i].name = e.target.value;
                      updateField("products", newProducts);
                    }}
                  />
                  <div className="flex gap-2">
                    <input 
                      className="h-10 flex-1 bg-background border rounded-lg px-3 text-sm" 
                      placeholder="Price (Optional)"
                      value={p.price}
                      onChange={(e) => {
                        const newProducts = [...formData.products];
                        newProducts[i].price = e.target.value;
                        updateField("products", newProducts);
                      }}
                    />
                  </div>
                </Card>
              ))}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">Contact & Location</h2>
              <p className="text-muted-foreground">How can students find and reach you?</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">WhatsApp Number</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.whatsapp}
                  onChange={(e) => updateField("whatsapp", e.target.value)}
                  placeholder="+260..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Phone Number</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  placeholder="+260..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Physical Location</label>
                <input 
                  className="h-12 w-full bg-background border rounded-lg px-4" 
                  value={formData.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  placeholder="e.g. Near Graduation Square, Riverside Campus"
                />
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Sidebar - Similar to FB Marketplace layout */}
      <aside className="w-full max-w-[360px] border-r bg-card flex flex-col shadow-sm z-10">
        <header className="p-4 border-b flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={onBack} className="rounded-full" data-testid="button-back">
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-xl font-bold font-serif">Create Listing</h1>
        </header>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div className="flex items-center gap-3 p-3 bg-primary/5 rounded-xl border border-primary/10">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Store className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-sm font-medium">Business Listing</p>
              <p className="text-xs text-muted-foreground">List a service or shop</p>
            </div>
          </div>

          <div className="space-y-4">
            <div 
              className={`flex items-center gap-3 text-sm font-medium cursor-pointer transition-opacity ${step === 1 ? 'opacity-100' : 'opacity-50'}`}
              onClick={() => setStep(1)}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs ${step === 1 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>1</div>
              <span>Identity & Branding</span>
            </div>
            <div 
              className={`flex items-center gap-3 text-sm font-medium cursor-pointer transition-opacity ${step === 2 ? 'opacity-100' : 'opacity-50'}`}
              onClick={() => setStep(2)}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs ${step === 2 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>2</div>
              <span>Business Info</span>
            </div>
            <div 
              className={`flex items-center gap-3 text-sm font-medium cursor-pointer transition-opacity ${step === 3 ? 'opacity-100' : 'opacity-50'}`}
              onClick={() => setStep(3)}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs ${step === 3 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>3</div>
              <span>Products & Services</span>
            </div>
            <div 
              className={`flex items-center gap-3 text-sm font-medium cursor-pointer transition-opacity ${step === 4 ? 'opacity-100' : 'opacity-50'}`}
              onClick={() => setStep(4)}
            >
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs ${step === 4 ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>4</div>
              <span>Contact & Location</span>
            </div>
          </div>

          <div className="pt-6 border-t">
            <p className="text-sm font-medium mb-3">Preview</p>
            <div className="p-4 bg-muted/30 rounded-xl border border-dashed border-muted flex flex-col items-center justify-center text-center">
              <Layout className="h-8 w-8 text-muted-foreground mb-2" />
              <p className="text-xs text-muted-foreground">Your listing will appear here as you add details</p>
            </div>
          </div>
        </div>

        <footer className="p-4 border-t bg-card mt-auto">
          <Button 
            className="w-full justify-between group" 
            onClick={() => setStep(s => Math.min(s + 1, 4))}
          >
            {step === 4 ? 'Publish Listing' : 'Next Step'}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </footer>
      </aside>
      
      {/* Main Content Area - Visual Preview */}
      <main className="flex-1 bg-muted/20 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Side */}
          <div className="space-y-6">
            {renderStep()}
          </div>

          {/* Real-time Preview Side */}
          <div className="hidden lg:block sticky top-0">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Live Preview</p>
              <Card className="overflow-hidden shadow-xl border-none ring-1 ring-black/5 bg-background">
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
                    <h3 className="text-2xl font-bold truncate">
                      {formData.name || "Business Name"}
                    </h3>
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

                  <div className="flex gap-2 flex-wrap">
                    {formData.products.length > 0 ? (
                      formData.products.slice(0, 3).map((p: any) => (
                        <div key={p.id} className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                          {p.name || "Product"}
                        </div>
                      ))
                    ) : (
                      <div className="h-6 w-24 bg-muted rounded-full animate-pulse"></div>
                    )}
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}


