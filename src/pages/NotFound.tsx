import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Home, Heart } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center">
      <div className="absolute inset-0 gradient-hero opacity-50" />
      <div className="container relative text-center">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-3xl bg-primary/10">
          <Heart className="h-12 w-12 text-primary" />
        </div>
        <h1 className="mb-4 font-heading text-6xl font-bold">404</h1>
        <p className="mb-2 text-2xl font-semibold">Page Not Found</p>
        <p className="mx-auto mb-8 max-w-md text-muted-foreground">
          The page you're looking for doesn't exist. Let's get you back on track.
        </p>
        <Link to="/">
          <Button variant="hero" size="lg">
            <Home className="h-4 w-4" />
            Go Home
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
