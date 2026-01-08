import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Heart, Users, Shield, Award } from "lucide-react";

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        {/* Hero */}
        <section className="relative overflow-hidden py-20 lg:py-28">
          <div className="absolute inset-0 gradient-hero" />
          <div className="container relative">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="mb-6 font-heading text-4xl font-bold md:text-5xl">
                About <span className="text-gradient">MindfulCare</span>
              </h1>
              <p className="text-lg text-muted-foreground md:text-xl">
                We believe everyone deserves access to quality mental health care. 
                Our platform connects you with licensed therapists who truly understand.
              </p>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container">
            <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="mb-6 font-heading text-3xl font-bold md:text-4xl">
                  Our Mission
                </h2>
                <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
                  At MindfulCare, we're on a mission to make mental health care accessible, 
                  affordable, and stigma-free. We understand that seeking help can be daunting, 
                  which is why we've created a safe, welcoming space for healing.
                </p>
                <p className="text-lg leading-relaxed text-muted-foreground">
                  Our carefully vetted network of licensed therapists brings together diverse 
                  expertise to support you through life's challenges, whether you're dealing 
                  with anxiety, depression, relationship issues, or simply seeking personal growth.
                </p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                {[
                  { icon: Heart, title: "10,000+", desc: "Lives Touched" },
                  { icon: Users, title: "200+", desc: "Licensed Therapists" },
                  { icon: Shield, title: "100%", desc: "Confidential" },
                  { icon: Award, title: "4.9/5", desc: "Patient Rating" },
                ].map((item, index) => (
                  <div
                    key={index}
                    className="rounded-2xl border border-border bg-card p-6 text-center shadow-soft card-hover"
                  >
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                      <item.icon className="h-7 w-7 text-primary" />
                    </div>
                    <p className="text-2xl font-bold">{item.title}</p>
                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="bg-muted/30 py-20">
          <div className="container">
            <h2 className="mb-12 text-center font-heading text-3xl font-bold md:text-4xl">
              Our Core Values
            </h2>
            <div className="grid gap-8 md:grid-cols-3">
              {[
                {
                  title: "Compassion First",
                  description: "We approach every interaction with empathy and understanding, recognizing that everyone's journey is unique.",
                },
                {
                  title: "Professional Excellence",
                  description: "Our therapists are carefully vetted, licensed professionals committed to the highest standards of care.",
                },
                {
                  title: "Accessibility",
                  description: "Mental health care should be available to everyone. We strive to remove barriers to wellness.",
                },
              ].map((value, index) => (
                <div key={index} className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                  <h3 className="mb-4 font-heading text-xl font-semibold text-foreground">
                    {value.title}
                  </h3>
                  <p className="leading-relaxed text-muted-foreground">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
