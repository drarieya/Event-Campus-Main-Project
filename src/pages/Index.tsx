import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Calendar, Users, Zap, ArrowRight } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="container relative mx-auto px-4 py-20 md:py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                  Discover Campus Events{" "}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    That Matter
                  </span>
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg">
                  EventPulse connects students with exciting campus events. Never miss out on what's happening at your university.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth">
                  <Button variant="hero" size="lg" className="w-full sm:w-auto">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    I'm an Organizer
                  </Button>
                </Link>
              </div>
            </div>
            <div className="relative animate-scale-in">
              <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-3xl opacity-20" />
              <img
                src={heroImage}
                alt="Campus events with students"
                className="relative rounded-2xl shadow-elevated w-full h-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Why EventPulse?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to stay connected with your campus community
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-6 shadow-glow">
                <Calendar className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Discover Events</h3>
              <p className="text-muted-foreground leading-relaxed">
                Browse all upcoming campus events in one place. From club meetings to major festivals, find what interests you.
              </p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-secondary to-secondary/80 flex items-center justify-center mb-6 shadow-glow">
                <Users className="h-7 w-7 text-secondary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Easy RSVP</h3>
              <p className="text-muted-foreground leading-relaxed">
                Mark yourself as attending or interested with a single click. Get automatic email reminders before events.
              </p>
            </div>
            <div className="bg-card rounded-xl p-8 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1">
              <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center mb-6 shadow-glow">
                <Zap className="h-7 w-7 text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Organize Effortlessly</h3>
              <p className="text-muted-foreground leading-relaxed">
                For clubs and departments: Create events, manage RSVPs, and track attendance all in one dashboard.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary-glow to-secondary opacity-5" />
        <div className="container relative mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Ready to Join Your Campus Community?
            </h2>
            <p className="text-xl text-muted-foreground">
              Sign up now and start discovering amazing events happening at your university.
            </p>
            <Link to="/auth">
              <Button variant="hero" size="lg" className="shadow-elevated">
                Get Started Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12 bg-card/50">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 EventPulse. Making campus life more connected.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
