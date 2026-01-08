import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Star, Filter, Clock, DollarSign } from "lucide-react";

const allTherapists = [
  {
    id: 1,
    name: "Dr. Sarah Chen",
    specialization: "Anxiety & Depression",
    experience: "12 years",
    rating: 4.9,
    reviews: 127,
    sessionFee: 120,
    avatar: "SC",
    bio: "Specialized in cognitive behavioral therapy with a focus on anxiety disorders.",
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
    bio: "Helping couples strengthen their bonds and navigate relationship challenges.",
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
    bio: "Expert in trauma-focused therapy and EMDR treatment.",
    available: true,
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialization: "Addiction Recovery",
    experience: "10 years",
    rating: 4.7,
    reviews: 156,
    sessionFee: 130,
    avatar: "JW",
    bio: "Dedicated to helping individuals overcome addiction and build lasting recovery.",
    available: true,
  },
  {
    id: 5,
    name: "Dr. Lisa Park",
    specialization: "Child & Adolescent",
    experience: "9 years",
    rating: 4.9,
    reviews: 98,
    sessionFee: 125,
    avatar: "LP",
    bio: "Specializing in therapy for children and teenagers with behavioral challenges.",
    available: false,
  },
  {
    id: 6,
    name: "Dr. David Brown",
    specialization: "Stress Management",
    experience: "7 years",
    rating: 4.6,
    reviews: 72,
    sessionFee: 110,
    avatar: "DB",
    bio: "Helping professionals manage stress and prevent burnout.",
    available: true,
  },
];

const specializations = [
  "All",
  "Anxiety & Depression",
  "Couples Therapy",
  "Trauma & PTSD",
  "Addiction Recovery",
  "Child & Adolescent",
  "Stress Management",
];

const Therapists = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedSpec, setSelectedSpec] = useState("All");

  const filteredTherapists = allTherapists.filter((therapist) => {
    const matchesSearch =
      therapist.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      therapist.specialization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpec =
      selectedSpec === "All" || therapist.specialization === selectedSpec;
    return matchesSearch && matchesSpec;
  });

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="container">
          {/* Page Header */}
          <div className="mb-12 text-center">
            <h1 className="mb-4 font-heading text-4xl font-bold md:text-5xl">
              Find Your <span className="text-gradient">Therapist</span>
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Browse our network of licensed professionals and find the perfect match
              for your mental health journey.
            </p>
          </div>

          {/* Search & Filter */}
          <div className="mb-10 rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              {/* Search */}
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search by name or specialization..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="h-12 rounded-xl pl-12"
                />
              </div>

              {/* Filter Pills */}
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-muted-foreground" />
                <div className="flex flex-wrap gap-2">
                  {specializations.slice(0, 4).map((spec) => (
                    <button
                      key={spec}
                      onClick={() => setSelectedSpec(spec)}
                      className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                        selectedSpec === spec
                          ? "bg-primary text-primary-foreground shadow-pink"
                          : "bg-muted text-muted-foreground hover:bg-muted/80"
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="mb-6 text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredTherapists.length}</span> therapists
          </p>

          {/* Therapist Grid */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTherapists.map((therapist) => (
              <div
                key={therapist.id}
                className="group rounded-2xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/30 hover:shadow-medium card-hover"
              >
                {/* Header */}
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
                <p className="mb-3 text-sm font-medium text-primary">
                  {therapist.specialization}
                </p>
                <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                  {therapist.bio}
                </p>

                {/* Meta */}
                <div className="mb-6 flex items-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {therapist.experience}
                  </span>
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    ${therapist.sessionFee}/session
                  </span>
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
      </main>
      <Footer />
    </div>
  );
};

export default Therapists;
