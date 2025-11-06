import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { MapPin, Search, Store, Calendar, Navigation, Star, Zap } from "lucide-react";
import { useState } from "react";

interface LandingPageProps {
  onGetStarted: () => void;
}

export default function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="flex flex-col h-full overflow-y-auto">
      {/* Hero Section */}
      <section className="relative px-4 pt-12 pb-8 text-center bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="relative z-10">
          <div className="flex justify-center mb-4">
            <div className="h-16 w-16 rounded-xl bg-primary flex items-center justify-center">
              <MapPin className="h-9 w-9 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-3xl font-serif font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Smart CampusMap
          </h1>
          <p className="text-lg font-semibold text-foreground mb-2">
            Copperbelt University
          </p>
          <p className="text-sm text-muted-foreground mb-6 max-w-md mx-auto">
            Your campus navigator. Find rooms, discover businesses, and connect with events - all in one place.
          </p>
          <Button 
            size="default"
            onClick={onGetStarted}
            className="rounded-full px-6"
            data-testid="button-get-started"
          >
            Get Started
            <Navigation className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-4 py-6">
        <h2 className="text-xl font-serif font-bold text-center mb-4">
          Everything You Need
        </h2>
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <MapPin className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Campus Navigation</h3>
            <p className="text-xs text-muted-foreground">
              Find any building, classroom, or office with turn-by-turn directions
            </p>
          </Card>

          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center mb-2">
              <Search className="h-5 w-5 text-secondary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Find Study Spaces</h3>
            <p className="text-xs text-muted-foreground">
              Discover available rooms with live status and community ratings
            </p>
          </Card>

          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-chart-3/10 flex items-center justify-center mb-2">
              <Store className="h-5 w-5 text-chart-3" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Campus Businesses</h3>
            <p className="text-xs text-muted-foreground">
              Explore cafes, shops, and services near you on campus
            </p>
          </Card>

          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-chart-4/10 flex items-center justify-center mb-2">
              <Calendar className="h-5 w-5 text-chart-4" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Campus Events</h3>
            <p className="text-xs text-muted-foreground">
              Stay updated with workshops, festivals, and campus activities
            </p>
          </Card>

          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center mb-2">
              <Star className="h-5 w-5 text-primary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Rate & Review</h3>
            <p className="text-xs text-muted-foreground">
              Share your experience and help others find the best spaces
            </p>
          </Card>

          <Card className="p-3 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-10 w-10 rounded-full bg-secondary/10 flex items-center justify-center mb-2">
              <Zap className="h-5 w-5 text-secondary" />
            </div>
            <h3 className="font-semibold text-sm mb-1">Real-time Updates</h3>
            <p className="text-xs text-muted-foreground">
              Get instant notifications about room availability and events
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-6 text-center bg-muted/30">
        <h2 className="text-xl font-serif font-bold mb-2">
          Ready to Navigate Smarter?
        </h2>
        <p className="text-sm text-muted-foreground mb-4 max-w-md mx-auto">
          Join thousands of CBU students already using Smart CampusMap
        </p>
        <Button 
          size="default"
          onClick={onGetStarted}
          className="rounded-full px-6"
          data-testid="button-cta-start"
        >
          Start Exploring
        </Button>
      </section>
    </div>
  );
}
