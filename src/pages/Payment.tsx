import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { addNotification } from "@/lib/notifications";
import {
  CreditCard,
  Lock,
  Calendar,
  Clock,
  User,
  Check,
  Shield,
} from "lucide-react";

const therapists: Record<string, { name: string; avatar: string; specialization: string }> = {
  "1": { name: "Dr. Sarah Chen", avatar: "SC", specialization: "Anxiety & Depression" },
  "2": { name: "Dr. Michael Roberts", avatar: "MR", specialization: "Couples Therapy" },
  "3": { name: "Dr. Emily Watson", avatar: "EW", specialization: "Trauma & PTSD" },
};

const Payment = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  
  const therapistId = searchParams.get("therapist") || "1";
  const date = searchParams.get("date") || "Jan 13";
  const time = searchParams.get("time") || "10:00 AM";
  const amount = searchParams.get("amount") || "120";
  
  const therapist = therapists[therapistId];

  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [name, setName] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || "";
    const parts = [];
    for (let i = 0; i < match.length; i += 4) {
      parts.push(match.substring(i, i + 4));
    }
    return parts.length ? parts.join(" ") : value;
  };

  const formatExpiry = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "");
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4);
    }
    return v;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);

      // Add in-app notifications for payment, booking and reminder
      addNotification({
        type: "payment",
        title: "Payment successful",
        message: `Your payment of $${amount} to ${therapist.name} was processed successfully.`,
        link: "/dashboard",
      });
      addNotification({
        type: "booking",
        title: "Session booked",
        message: `Your appointment with ${therapist.name} on ${date} at ${time} is confirmed.`,
        link: "/dashboard",
      });
      addNotification({
        type: "reminder",
        title: "Reminder set",
        message: `We'll remind you 1 hour before your session with ${therapist.name} on ${date}.`,
        link: "/dashboard",
      });

      navigate("/payment-success");
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="mx-auto max-w-4xl">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Payment Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl border border-border bg-card p-8 shadow-soft">
                <div className="mb-6 flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <CreditCard className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h1 className="font-heading text-2xl font-bold">Payment Details</h1>
                    <p className="text-sm text-muted-foreground">
                      Complete your booking securely
                    </p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="name">Cardholder Name</Label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="h-12 rounded-xl pl-12"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Card Number</Label>
                    <div className="relative">
                      <CreditCard className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="cardNumber"
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        className="h-12 rounded-xl pl-12"
                        maxLength={19}
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="expiry">Expiry Date</Label>
                      <Input
                        id="expiry"
                        type="text"
                        placeholder="MM/YY"
                        value={expiry}
                        onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                        className="h-12 rounded-xl"
                        maxLength={5}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cvc">CVC</Label>
                      <div className="relative">
                        <Input
                          id="cvc"
                          type="text"
                          placeholder="123"
                          value={cvc}
                          onChange={(e) => setCvc(e.target.value.replace(/\D/g, ""))}
                          className="h-12 rounded-xl"
                          maxLength={4}
                          required
                        />
                        <Lock className="absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      </div>
                    </div>
                  </div>

                  <Button
                    type="submit"
                    variant="hero"
                    size="lg"
                    className="w-full"
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <div className="h-5 w-5 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Lock className="h-5 w-5" />
                        Pay ${amount}
                      </>
                    )}
                  </Button>
                </form>

                {/* Security Notice */}
                <div className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  Secured by 256-bit SSL encryption
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-2">
              <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 shadow-soft">
                <h2 className="mb-6 font-heading text-lg font-semibold">
                  Booking Summary
                </h2>

                {/* Therapist */}
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-lg font-bold text-card">
                    {therapist.avatar}
                  </div>
                  <div>
                    <p className="font-medium">{therapist.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {therapist.specialization}
                    </p>
                  </div>
                </div>

                {/* Appointment Details */}
                <div className="mb-6 space-y-3 rounded-xl bg-muted/50 p-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{date}, 2024</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-primary" />
                    <span>{time} (50 minutes)</span>
                  </div>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Session Fee</span>
                    <span>${amount}.00</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Platform Fee</span>
                    <span>$0.00</span>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3 font-semibold">
                    <span>Total</span>
                    <span className="text-xl">${amount}.00</span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="mt-6 space-y-2">
                  {[
                    "Free cancellation up to 24h",
                    "Secure video session link",
                    "Email confirmation",
                  ].map((benefit, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-success" />
                      {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Payment;
