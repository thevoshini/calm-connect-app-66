import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { CheckCircle, Calendar, ArrowRight, Download, Mail } from "lucide-react";
import Header from "@/components/layout/Header";

const PaymentSuccess = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container flex min-h-[calc(100vh-4rem)] items-center justify-center py-12">
        <div className="w-full max-w-lg animate-scale-in text-center">
          {/* Success Icon */}
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-success/10">
            <CheckCircle className="h-14 w-14 text-success" />
          </div>

          {/* Title */}
          <h1 className="mb-3 font-heading text-3xl font-bold">
            Booking Confirmed!
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            Your therapy session has been successfully booked. 
            We've sent the details to your email.
          </p>

          {/* Booking Details Card */}
          <div className="mb-8 rounded-2xl border border-border bg-card p-6 text-left shadow-soft">
            <h3 className="mb-4 font-heading font-semibold">Session Details</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-lg font-bold text-card">
                  SC
                </div>
                <div>
                  <p className="font-medium">Dr. Sarah Chen</p>
                  <p className="text-sm text-muted-foreground">Anxiety & Depression</p>
                </div>
              </div>

              <div className="rounded-xl bg-muted/50 p-4">
                <div className="mb-2 flex items-center gap-2 text-sm">
                  <Calendar className="h-4 w-4 text-primary" />
                  <span className="font-medium">Monday, January 13, 2024</span>
                </div>
                <p className="text-sm text-muted-foreground">
                  10:00 AM - 10:50 AM (50 minutes)
                </p>
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                Confirmation sent to your email
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <Link to="/dashboard">
              <Button variant="hero" size="lg">
                Go to Dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Button variant="outline" size="lg">
              <Download className="h-4 w-4" />
              Download Receipt
            </Button>
          </div>

          {/* Reminder Note */}
          <p className="mt-8 text-sm text-muted-foreground">
            💡 We'll send you a reminder 1 hour before your session
          </p>
        </div>
      </main>
    </div>
  );
};

export default PaymentSuccess;
