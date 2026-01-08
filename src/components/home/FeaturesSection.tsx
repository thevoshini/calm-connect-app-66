import { Calendar, Video, MessageCircle, CreditCard, Users, Star } from "lucide-react";

const features = [
  {
    icon: Users,
    title: "Diverse Specialists",
    description: "From anxiety to relationships, find therapists specialized in what matters to you.",
    color: "primary",
  },
  {
    icon: Calendar,
    title: "Easy Scheduling",
    description: "Book appointments that fit your life. Reschedule with just a few clicks.",
    color: "secondary",
  },
  {
    icon: Video,
    title: "Virtual Sessions",
    description: "Connect from anywhere with secure video calls. Therapy on your terms.",
    color: "accent",
  },
  {
    icon: MessageCircle,
    title: "Ongoing Support",
    description: "Message your therapist between sessions for continuous care.",
    color: "primary",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Safe and easy payment processing. Insurance-friendly options available.",
    color: "secondary",
  },
  {
    icon: Star,
    title: "Verified Reviews",
    description: "Read authentic reviews to find the perfect therapist match.",
    color: "accent",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <h2 className="mb-4 font-heading text-3xl font-bold md:text-4xl">
            Why Choose <span className="text-gradient">MindfulCare</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            We've designed every aspect of our platform to make your therapy journey 
            as smooth and supportive as possible.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group rounded-2xl border border-border bg-card p-8 transition-all duration-300 hover:border-primary/30 hover:shadow-medium card-hover"
            >
              <div
                className={`mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl ${
                  feature.color === "primary"
                    ? "bg-primary/10"
                    : feature.color === "secondary"
                    ? "bg-secondary/10"
                    : "bg-accent/50"
                } transition-transform group-hover:scale-110`}
              >
                <feature.icon
                  className={`h-7 w-7 ${
                    feature.color === "primary"
                      ? "text-primary"
                      : feature.color === "secondary"
                      ? "text-secondary-foreground"
                      : "text-accent-foreground"
                  }`}
                />
              </div>
              <h3 className="mb-3 font-heading text-xl font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
