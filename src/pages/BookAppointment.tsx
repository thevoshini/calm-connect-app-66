import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, ArrowRight, ArrowLeft, Check } from "lucide-react";

const therapistData: Record<number, {
  id: number;
  name: string;
  specialization: string;
  sessionFee: number;
  avatar: string;
  availability: { day: string; date: string; slots: string[] }[];
}> = {
  1: {
    id: 1,
    name: "Dr. Sarah Chen",
    specialization: "Anxiety & Depression",
    sessionFee: 120,
    avatar: "SC",
    availability: [
      { day: "Monday", date: "Jan 13", slots: ["9:00 AM", "11:00 AM", "2:00 PM", "4:00 PM"] },
      { day: "Wednesday", date: "Jan 15", slots: ["10:00 AM", "1:00 PM", "3:00 PM"] },
      { day: "Friday", date: "Jan 17", slots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
      { day: "Monday", date: "Jan 20", slots: ["10:00 AM", "2:00 PM", "4:00 PM"] },
    ],
  },
  2: {
    id: 2,
    name: "Dr. Michael Roberts",
    specialization: "Couples Therapy",
    sessionFee: 140,
    avatar: "MR",
    availability: [
      { day: "Tuesday", date: "Jan 14", slots: ["10:00 AM", "2:00 PM", "5:00 PM"] },
      { day: "Thursday", date: "Jan 16", slots: ["9:00 AM", "12:00 PM", "3:00 PM"] },
      { day: "Saturday", date: "Jan 18", slots: ["10:00 AM", "1:00 PM"] },
    ],
  },
  3: {
    id: 3,
    name: "Dr. Emily Watson",
    specialization: "Trauma & PTSD",
    sessionFee: 150,
    avatar: "EW",
    availability: [
      { day: "Monday", date: "Jan 13", slots: ["10:00 AM", "1:00 PM", "4:00 PM"] },
      { day: "Wednesday", date: "Jan 15", slots: ["9:00 AM", "11:00 AM", "2:00 PM"] },
      { day: "Thursday", date: "Jan 16", slots: ["10:00 AM", "3:00 PM"] },
    ],
  },
};

const BookAppointment = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const therapist = therapistData[Number(id)] || therapistData[1];

  const [selectedDate, setSelectedDate] = useState<{ day: string; date: string } | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [step, setStep] = useState(1);

  const handleContinue = () => {
    if (step === 1 && selectedDate) {
      setStep(2);
    } else if (step === 2 && selectedTime) {
      // Navigate to payment with appointment details
      navigate(`/payment?therapist=${therapist.id}&date=${selectedDate?.date}&time=${selectedTime}&amount=${therapist.sessionFee}`);
    }
  };

  const selectedDateAvailability = therapist.availability.find(
    (a) => a.date === selectedDate?.date
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container py-12">
        <div className="mx-auto max-w-3xl">
          {/* Progress Steps */}
          <div className="mb-10 flex items-center justify-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full font-semibold transition-colors ${
                    step >= s
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {step > s ? <Check className="h-5 w-5" /> : s}
                </div>
                <span
                  className={`hidden text-sm font-medium md:inline ${
                    step >= s ? "text-foreground" : "text-muted-foreground"
                  }`}
                >
                  {s === 1 ? "Select Date" : s === 2 ? "Select Time" : "Payment"}
                </span>
                {s < 3 && (
                  <div
                    className={`h-0.5 w-12 ${
                      step > s ? "bg-primary" : "bg-border"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Therapist Summary */}
          <div className="mb-8 flex items-center gap-4 rounded-2xl border border-border bg-card p-6 shadow-soft">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-secondary text-xl font-bold text-card">
              {therapist.avatar}
            </div>
            <div>
              <h2 className="font-heading text-xl font-semibold">{therapist.name}</h2>
              <p className="text-muted-foreground">{therapist.specialization}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-2xl font-bold">${therapist.sessionFee}</p>
              <p className="text-sm text-muted-foreground">per session</p>
            </div>
          </div>

          {/* Step 1: Select Date */}
          {step === 1 && (
            <div className="animate-fade-in rounded-2xl border border-border bg-card p-8 shadow-soft">
              <h3 className="mb-6 flex items-center gap-2 font-heading text-xl font-semibold">
                <Calendar className="h-5 w-5 text-primary" />
                Select a Date
              </h3>
              <div className="grid gap-4 sm:grid-cols-2">
                {therapist.availability.map((slot, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedDate({ day: slot.day, date: slot.date })}
                    className={`rounded-xl border-2 p-4 text-left transition-all ${
                      selectedDate?.date === slot.date
                        ? "border-primary bg-primary/5 shadow-pink"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    <p className="font-heading font-semibold">{slot.day}</p>
                    <p className="text-lg text-muted-foreground">{slot.date}</p>
                    <p className="mt-2 text-sm text-primary">
                      {slot.slots.length} slots available
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Select Time */}
          {step === 2 && selectedDateAvailability && (
            <div className="animate-fade-in rounded-2xl border border-border bg-card p-8 shadow-soft">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="flex items-center gap-2 font-heading text-xl font-semibold">
                  <Clock className="h-5 w-5 text-primary" />
                  Select a Time
                </h3>
                <span className="rounded-full bg-muted px-4 py-1 text-sm">
                  {selectedDate?.day}, {selectedDate?.date}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {selectedDateAvailability.slots.map((time, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-xl border-2 py-4 font-medium transition-all ${
                      selectedTime === time
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border hover:border-primary/30"
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="mt-8 flex items-center justify-between">
            {step > 1 ? (
              <Button variant="ghost" onClick={() => setStep(step - 1)}>
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            ) : (
              <div />
            )}
            <Button
              variant="hero"
              size="lg"
              onClick={handleContinue}
              disabled={
                (step === 1 && !selectedDate) || (step === 2 && !selectedTime)
              }
            >
              {step === 2 ? "Proceed to Payment" : "Continue"}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default BookAppointment;
