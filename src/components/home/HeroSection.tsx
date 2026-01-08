import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, Heart, Clock } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden py-20 lg:py-32">
      {/* Background decorations */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute -top-40 -right-40 h-80 w-80 rounded-full bg-primary/20 blur-3xl animate-float" />
      <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/20 blur-3xl animate-float-delayed" />

      <div className="container relative">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 animate-fade-in">
            <Heart className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-primary-foreground">
              Your Mental Wellness Matters
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="mb-6 font-heading text-4xl font-bold leading-tight tracking-tight md:text-5xl lg:text-6xl animate-slide-up">
            Find Your Path to{" "}
            <span className="text-gradient">Inner Peace</span>
          </h1>

          {/* Subheading */}
          <p className="mx-auto mb-10 max-w-2xl text-lg text-muted-foreground md:text-xl animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Connect with licensed therapists who understand your journey. 
            Book sessions that fit your schedule and start your healing today.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/therapists">
              <Button variant="hero" size="xl">
                Find a Therapist
                <ArrowRight className="h-5 w-5" />
              </Button>
            </Link>
            <Link to="/signup?role=therapist">
              <Button variant="outlineSecondary" size="xl">
                Join as Therapist
              </Button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-3 animate-slide-up" style={{ animationDelay: "0.3s" }}>
            {[
              { icon: Shield, label: "100% Confidential", desc: "Private & Secure" },
              { icon: Heart, label: "Licensed Therapists", desc: "Verified Professionals" },
              { icon: Clock, label: "Flexible Scheduling", desc: "Book Anytime" },
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col items-center gap-3 rounded-2xl bg-card/80 p-6 shadow-soft backdrop-blur-sm card-hover"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                  <item.icon className="h-6 w-6 text-primary" />
                </div>
                <div className="text-center">
                  <p className="font-heading font-semibold text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
