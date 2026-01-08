import { useParams, Link } from "react-router-dom";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import {
  Star,
  Clock,
  DollarSign,
  Award,
  MapPin,
  Calendar,
  Video,
  MessageCircle,
  CheckCircle,
} from "lucide-react";

const therapistData: Record<number, {
  id: number;
  name: string;
  specialization: string;
  experience: string;
  rating: number;
  reviews: number;
  sessionFee: number;
  avatar: string;
  bio: string;
  fullBio: string;
  education: string[];
  specialties: string[];
  languages: string[];
  available: boolean;
  availability: { day: string; slots: string[] }[];
}> = {
  1: {
    id: 1,
    name: "Dr. Sarah Chen",
    specialization: "Anxiety & Depression",
    experience: "12 years",
    rating: 4.9,
    reviews: 127,
    sessionFee: 120,
    avatar: "SC",
    bio: "Specialized in cognitive behavioral therapy with a focus on anxiety disorders.",
    fullBio: "Dr. Sarah Chen is a licensed clinical psychologist with over 12 years of experience helping individuals overcome anxiety, depression, and related mental health challenges. She uses evidence-based approaches including Cognitive Behavioral Therapy (CBT), mindfulness techniques, and person-centered therapy to help her clients achieve lasting change.",
    education: ["Ph.D. Clinical Psychology, Stanford University", "M.A. Psychology, UC Berkeley"],
    specialties: ["Anxiety Disorders", "Depression", "Panic Attacks", "OCD", "Stress Management"],
    languages: ["English", "Mandarin"],
    available: true,
    availability: [
      { day: "Monday", slots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
      { day: "Wednesday", slots: ["10:00 AM", "1:00 PM", "3:00 PM"] },
      { day: "Friday", slots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
    ],
  },
  2: {
    id: 2,
    name: "Dr. Michael Roberts",
    specialization: "Couples Therapy",
    experience: "8 years",
    rating: 4.8,
    reviews: 89,
    sessionFee: 140,
    avatar: "MR",
    bio: "Helping couples strengthen their bonds and navigate relationship challenges.",
    fullBio: "Dr. Michael Roberts specializes in helping couples build stronger, healthier relationships. With 8 years of experience in couples therapy, he uses the Gottman Method and Emotionally Focused Therapy (EFT) to help partners improve communication, rebuild trust, and deepen their connection.",
    education: ["Psy.D. Clinical Psychology, Columbia University", "Certified Gottman Therapist"],
    specialties: ["Couples Therapy", "Marriage Counseling", "Communication Issues", "Infidelity Recovery"],
    languages: ["English", "Spanish"],
    available: true,
    availability: [
      { day: "Tuesday", slots: ["10:00 AM", "2:00 PM", "5:00 PM"] },
      { day: "Thursday", slots: ["9:00 AM", "12:00 PM", "3:00 PM"] },
      { day: "Saturday", slots: ["10:00 AM", "1:00 PM"] },
    ],
  },
  3: {
    id: 3,
    name: "Dr. Emily Watson",
    specialization: "Trauma & PTSD",
    experience: "15 years",
    rating: 4.9,
    reviews: 203,
    sessionFee: 150,
    avatar: "EW",
    bio: "Expert in trauma-focused therapy and EMDR treatment.",
    fullBio: "Dr. Emily Watson is a trauma specialist with 15 years of experience helping individuals heal from traumatic experiences. She is certified in EMDR (Eye Movement Desensitization and Reprocessing) and uses trauma-focused cognitive behavioral therapy to help clients process difficult experiences and reclaim their lives.",
    education: ["Ph.D. Psychology, Yale University", "EMDR Certified Therapist"],
    specialties: ["PTSD", "Trauma Recovery", "EMDR", "Complex Trauma", "Grief Counseling"],
    languages: ["English"],
    available: true,
    availability: [
      { day: "Monday", slots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
      { day: "Wednesday", slots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
      { day: "Thursday", slots: ["10:00 AM", "3:00 PM"] },
    ],
  },
};

const TherapistProfile = () => {
  const { id } = useParams();
  const therapist = therapistData[Number(id)] || therapistData[1];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12">
        <div className="container">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Profile Header Card */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <div className="flex flex-col gap-6 md:flex-row md:items-start">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="flex h-28 w-28 items-center justify-center rounded-3xl bg-gradient-to-br from-primary to-secondary text-3xl font-bold text-card">
                      {therapist.avatar}
                    </div>
                    {therapist.available && (
                      <span className="absolute -bottom-1 -right-1 h-6 w-6 rounded-full border-3 border-card bg-success" />
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1">
                    <div className="mb-2 flex items-center gap-3">
                      <h1 className="font-heading text-2xl font-bold md:text-3xl">
                        {therapist.name}
                      </h1>
                      <div className="flex items-center gap-1 rounded-full bg-warning/10 px-3 py-1">
                        <Star className="h-4 w-4 fill-warning text-warning" />
                        <span className="text-sm font-semibold">{therapist.rating}</span>
                        <span className="text-xs text-muted-foreground">
                          ({therapist.reviews} reviews)
                        </span>
                      </div>
                    </div>
                    <p className="mb-4 text-lg font-medium text-primary">
                      {therapist.specialization}
                    </p>

                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-4 w-4" />
                        {therapist.experience} experience
                      </span>
                      <span className="flex items-center gap-1.5">
                        <DollarSign className="h-4 w-4" />
                        ${therapist.sessionFee}/session
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-4 w-4" />
                        Remote & In-Person
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* About */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-4 font-heading text-xl font-semibold">About</h2>
                <p className="leading-relaxed text-muted-foreground">
                  {therapist.fullBio}
                </p>
              </div>

              {/* Education */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-4 font-heading text-xl font-semibold flex items-center gap-2">
                  <Award className="h-5 w-5 text-primary" />
                  Education & Credentials
                </h2>
                <ul className="space-y-3">
                  {therapist.education.map((edu, index) => (
                    <li key={index} className="flex items-start gap-2 text-muted-foreground">
                      <CheckCircle className="mt-0.5 h-4 w-4 text-success" />
                      {edu}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Specialties */}
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <h2 className="mb-4 font-heading text-xl font-semibold">Specialties</h2>
                <div className="flex flex-wrap gap-2">
                  {therapist.specialties.map((specialty, index) => (
                    <span
                      key={index}
                      className="rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary"
                    >
                      {specialty}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-medium">
                <h3 className="mb-4 font-heading text-lg font-semibold">Book a Session</h3>
                
                <div className="mb-6 rounded-xl bg-muted/50 p-4">
                  <p className="mb-2 text-sm text-muted-foreground">Session Fee</p>
                  <p className="text-3xl font-bold text-foreground">
                    ${therapist.sessionFee}
                    <span className="text-base font-normal text-muted-foreground">/session</span>
                  </p>
                </div>

                {/* Session Types */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                    <Video className="h-5 w-5 text-secondary-foreground" />
                    <div>
                      <p className="font-medium">Video Call</p>
                      <p className="text-sm text-muted-foreground">50 min session</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-border p-3">
                    <MessageCircle className="h-5 w-5 text-primary" />
                    <div>
                      <p className="font-medium">Messaging</p>
                      <p className="text-sm text-muted-foreground">Async support</p>
                    </div>
                  </div>
                </div>

                <Link to={`/book/${therapist.id}`}>
                  <Button variant="hero" size="lg" className="w-full">
                    <Calendar className="h-5 w-5" />
                    Book Appointment
                  </Button>
                </Link>

                <p className="mt-4 text-center text-xs text-muted-foreground">
                  Free cancellation up to 24h before
                </p>
              </div>

              {/* Availability Preview */}
              <div className="rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h3 className="mb-4 font-heading text-lg font-semibold">Availability</h3>
                <div className="space-y-3">
                  {therapist.availability.slice(0, 3).map((day, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="font-medium">{day.day}</span>
                      <span className="text-muted-foreground">
                        {day.slots.length} slots available
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default TherapistProfile;
