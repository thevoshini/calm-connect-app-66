import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Star, ArrowRight } from "lucide-react";

const therapists = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialization: "Anxiety & Depression",
    experience: "12 years",
    rating: 4.9,
    reviews: 127,
    sessionFee: 120,
    avatar: "SC",
    available: true,
  },
  {
    id: 2,
    name: "Dr. Michael Roberts",
    specialization: "Couples Therapy",
    experience: "8 years",
    rating: 4.8,
    reviews: 89,
    sessionFee: 140,
    avatar: "MR",
    available: true,
  },
  {
    id: 3,
    name: "Dr. Emily Watson",
    specialization: "Trauma & PTSD",
    experience: "15 years",
    rating: 4.9,
    reviews: 203,
    sessionFee: 150,
    avatar: "EW",
    available: false,
  },
];

const TherapistPreview = () => {
  return (
    <section className="bg-muted/30 py-20 lg:py-28">
      <div className="container">
        {/* Section Header */}
        <div className="mb-12 flex flex-col items-center justify-between gap-4 md:flex-row">
          <div>
            <h2 className="mb-2 font-heading text-3xl font-bold md:text-4xl">
              Meet Our <span className="text-gradient">Therapists</span>
            </h2>
            <p className="text-lg text-muted-foreground">
              Licensed professionals ready to support your journey
            </p>
          </div>
          <Link to="/therapists">
            <Button variant="outline">
              View All Therapists
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Therapist Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {therapists.map((therapist) => (
            <div
              key={therapist.id}
              className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-medium card-hover"
            >
              {/* Avatar & Status */}
              <div className="mb-4 flex items-start justify-between">
                <div className="relative">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-xl font-bold text-card">
                    {therapist.avatar}
                  </div>
                  {therapist.available && (
                    <span className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-card bg-success" />
                  )}
                </div>
                <div className="flex items-center gap-1 rounded-full bg-warning/10 px-3 py-1">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span className="text-sm font-semibold text-warning-foreground">
                    {therapist.rating}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({therapist.reviews})
                  </span>
                </div>
              </div>

              {/* Info */}
              <h3 className="mb-1 font-heading text-lg font-semibold text-foreground">
                {therapist.name}
              </h3>
              <p className="mb-4 text-sm text-primary font-medium">
                {therapist.specialization}
              </p>

              <div className="mb-6 flex items-center gap-4 text-sm text-muted-foreground">
                <span>{therapist.experience} experience</span>
                <span className="h-1 w-1 rounded-full bg-border" />
                <span>${therapist.sessionFee}/session</span>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Link to={`/therapist/${therapist.id}`} className="flex-1">
                  <Button variant="outline" className="w-full" size="sm">
                    View Profile
                  </Button>
                </Link>
                <Link to={`/book/${therapist.id}`} className="flex-1">
                  <Button variant="default" className="w-full" size="sm">
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TherapistPreview;
