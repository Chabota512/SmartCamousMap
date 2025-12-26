import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

export default function BusinessSetupPage({ onBack }: { onBack: () => void }) {
  return (
    <div className="flex flex-col h-full bg-background">
      <header className="p-4 border-b flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} data-testid="button-back">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-serif font-bold">Set Up Your Business</h1>
      </header>
      
      <main className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="max-w-md space-y-4">
          <h2 className="text-2xl font-bold">New Business Listing</h2>
          <p className="text-muted-foreground">
            We're building a new, more visual experience for campus businesses. 
            Stay tuned as we populate this space with powerful tools to showcase your services.
          </p>
        </div>
      </main>
    </div>
  );
}
