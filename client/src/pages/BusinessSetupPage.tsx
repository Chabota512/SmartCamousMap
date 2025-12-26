import { Button } from "@/components/ui/button";
import { ArrowLeft, Store, Image as ImageIcon, Layout, CheckCircle, ArrowRight } from "lucide-react";
import { useState } from "react";
import { Card } from "@/components/ui/card";

export default function BusinessSetupPage({ onBack }: { onBack: () => void }) {
  const [step, setStep] = useState(1);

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
            <div className="flex items-center gap-3 text-sm font-medium opacity-50">
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">1</div>
              <span>Photos & Details</span>
            </div>
            <div className="flex items-center gap-3 text-sm font-medium opacity-50">
              <div className="h-8 w-8 rounded-full bg-muted flex items-center justify-center text-xs">2</div>
              <span>Location & Hours</span>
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
          <Button className="w-full justify-between group" disabled>
            Next Step
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </footer>
      </aside>
      
      {/* Main Content Area - Visual Preview */}
      <main className="flex-1 bg-muted/20 flex items-center justify-center p-8 overflow-y-auto">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Form Side */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="text-2xl font-bold">What are you listing?</h2>
              <p className="text-muted-foreground">Photos are the first thing people see. Add up to 10 photos.</p>
            </div>

            <Card className="p-8 border-2 border-dashed border-primary/20 hover:border-primary/40 transition-colors cursor-pointer flex flex-col items-center justify-center gap-4 group">
              <div className="h-16 w-16 rounded-full bg-primary/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                <ImageIcon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-center">
                <p className="font-bold">Add Photos</p>
                <p className="text-sm text-muted-foreground">or drag and drop</p>
              </div>
            </Card>

            <div className="grid gap-4">
              <div className="space-y-2">
                <label className="text-sm font-semibold">Business Name</label>
                <div className="h-12 w-full bg-background border rounded-lg px-4 flex items-center text-muted-foreground">
                  e.g. Copperbelt Cakes
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold">Category</label>
                <div className="h-12 w-full bg-background border rounded-lg px-4 flex items-center text-muted-foreground">
                  Select a category
                </div>
              </div>
            </div>
          </div>

          {/* Real-time Preview Side */}
          <div className="hidden lg:block sticky top-0">
            <div className="space-y-4">
              <p className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Live Preview</p>
              <Card className="overflow-hidden shadow-xl border-none ring-1 ring-black/5">
                <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                  <ImageIcon className="h-12 w-12 text-muted-foreground/30" />
                </div>
                <div className="p-5 space-y-3">
                  <div className="space-y-1">
                    <div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div>
                    <div className="h-4 w-1/2 bg-muted/60 rounded animate-pulse"></div>
                  </div>
                  <div className="flex gap-2">
                    <div className="h-6 w-20 bg-primary/10 rounded-full animate-pulse"></div>
                    <div className="h-6 w-24 bg-muted rounded-full animate-pulse"></div>
                  </div>
                  <div className="pt-3 border-t flex justify-between">
                    <div className="h-4 w-24 bg-muted rounded animate-pulse"></div>
                    <div className="h-4 w-16 bg-muted rounded animate-pulse"></div>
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

