import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart, ArrowRight } from "lucide-react";

const CTASection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl gradient-hero p-8 md:p-16">
          {/* Decorative elements */}
          <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-primary/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />

          <div className="relative mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center justify-center gap-2 rounded-full bg-card/80 px-4 py-2 backdrop-blur-sm">
              <Heart className="h-5 w-5 text-primary" />
              <span className="font-medium text-foreground">Start Your Journey Today</span>
            </div>

            <h2 className="mb-6 font-heading text-3xl font-bold md:text-4xl lg:text-5xl">
              Take the First Step Towards{" "}
              <span className="text-gradient">Better Mental Health</span>
            </h2>

            <p className="mx-auto mb-10 max-w-xl text-lg text-muted-foreground">
              You deserve support. Our compassionate therapists are here to help you 
              navigate life's challenges and discover your inner strength.
            </p>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link to="/signup">
                <Button variant="hero" size="xl">
                  Create Free Account
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/therapists">
                <Button variant="outline" size="xl">
                  Browse Therapists
                </Button>
              </Link>
            </div>

            <p className="mt-8 text-sm text-muted-foreground">
              ✓ Free consultation available &nbsp;&nbsp; ✓ Cancel anytime &nbsp;&nbsp; ✓ 100% confidential
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
