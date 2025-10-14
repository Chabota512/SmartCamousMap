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
      <section className="relative px-6 pt-20 pb-16 text-center bg-gradient-to-br from-primary/10 via-background to-secondary/5">
        <div className="relative z-10">
          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center shadow-lg">
              <MapPin className="h-12 w-12 text-primary-foreground" />
            </div>
          </div>
          <h1 className="text-4xl font-serif font-bold mb-4 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Smart CampusMap
          </h1>
          <p className="text-xl font-semibold text-foreground mb-3">
            Copperbelt University
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-md mx-auto">
            Your campus navigator. Find rooms, discover businesses, and connect with events - all in one place.
          </p>
          <Button 
            size="lg" 
            onClick={onGetStarted}
            className="rounded-full px-8 shadow-lg"
            data-testid="button-get-started"
          >
            Get Started
            <Navigation className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-12">
        <h2 className="text-2xl font-serif font-bold text-center mb-8">
          Everything You Need
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <MapPin className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Campus Navigation</h3>
            <p className="text-sm text-muted-foreground">
              Find any building, classroom, or office with turn-by-turn directions
            </p>
          </Card>

          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
              <Search className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Find Study Spaces</h3>
            <p className="text-sm text-muted-foreground">
              Discover available rooms with live status and community ratings
            </p>
          </Card>

          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-chart-3/10 flex items-center justify-center mb-4">
              <Store className="h-6 w-6 text-chart-3" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Campus Businesses</h3>
            <p className="text-sm text-muted-foreground">
              Explore cafes, shops, and services near you on campus
            </p>
          </Card>

          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-chart-4/10 flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-chart-4" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Campus Events</h3>
            <p className="text-sm text-muted-foreground">
              Stay updated with workshops, festivals, and campus activities
            </p>
          </Card>

          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Star className="h-6 w-6 text-primary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Rate & Review</h3>
            <p className="text-sm text-muted-foreground">
              Share your experience and help others find the best spaces
            </p>
          </Card>

          <Card className="p-6 shadow-sm hover-elevate active-elevate-2 transition-shadow shadow-hover-md shadow-active-lg">
            <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center mb-4">
              <Zap className="h-6 w-6 text-secondary" />
            </div>
            <h3 className="font-semibold text-lg mb-2">Real-time Updates</h3>
            <p className="text-sm text-muted-foreground">
              Get instant notifications about room availability and events
            </p>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-12 text-center bg-muted/30">
        <h2 className="text-2xl font-serif font-bold mb-4">
          Ready to Navigate Smarter?
        </h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          Join thousands of CBU students already using Smart CampusMap
        </p>
        <Button 
          size="lg" 
          onClick={onGetStarted}
          className="rounded-full px-8"
          data-testid="button-cta-start"
        >
          Start Exploring
        </Button>
      </section>
    </div>
  );
}
