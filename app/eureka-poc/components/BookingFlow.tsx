"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mentor } from "./types";

interface BookingFlowProps {
  mentor: Mentor;
  serviceId: string;
  onClose: () => void;
  onComplete: (booking: {
    mentorId: number;
    mentorName: string;
    serviceId: string;
    serviceName: string;
    date: string;
    time: string;
    price: number;
  }) => void;
}

type Step = "service" | "calendar" | "payment" | "confirmation";

export default function BookingFlow({ mentor, serviceId, onClose, onComplete }: BookingFlowProps) {
  const [step, setStep] = useState<Step>("service");
  const [selectedService, setSelectedService] = useState(serviceId);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const service = mentor.services.find((s) => s.id === selectedService);

  // Mock available dates (next 7 days)
  const getAvailableDates = () => {
    const dates = [];
    const today = new Date();
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push({
        date: date.toISOString().split("T")[0],
        day: date.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: date.getDate(),
        month: date.toLocaleDateString("en-US", { month: "short" }),
      });
    }
    return dates;
  };

  // Mock available times
  const availableTimes = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM", "3:00 PM", "4:00 PM"];

  const handleNext = () => {
    if (step === "service") setStep("calendar");
    else if (step === "calendar") setStep("payment");
    else if (step === "payment") {
      setStep("confirmation");
      if (service && selectedDate && selectedTime) {
        onComplete({
          mentorId: mentor.id,
          mentorName: mentor.name,
          serviceId: selectedService,
          serviceName: service.name,
          date: selectedDate,
          time: selectedTime,
          price: service.price,
        });
      }
    }
  };

  const handleBack = () => {
    if (step === "calendar") setStep("service");
    else if (step === "payment") setStep("calendar");
  };

  const canProceed = () => {
    if (step === "service") return !!selectedService;
    if (step === "calendar") return !!selectedDate && !!selectedTime;
    if (step === "payment") return true;
    return false;
  };

  const dates = getAvailableDates();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[300] flex items-end justify-center bg-black/50 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        transition={{ type: "spring", damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-lg rounded-t-3xl sm:rounded-3xl bg-white shadow-2xl max-h-[90vh] overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
          <div className="flex items-center gap-3">
            {step !== "service" && step !== "confirmation" && (
              <button onClick={handleBack} className="rounded-full bg-gray-100 p-1.5 text-gray-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <h3 className="font-bold text-gray-900">
              {step === "service" && "Select Service"}
              {step === "calendar" && "Pick a Time"}
              {step === "payment" && "Confirm & Pay"}
              {step === "confirmation" && "Booking Confirmed!"}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-full bg-gray-100 p-1.5 text-gray-600 hover:bg-gray-200"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <AnimatePresence mode="wait">
            {step === "service" && (
              <motion.div
                key="service"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-3"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="h-12 w-12 rounded-full bg-gray-200 flex items-center justify-center text-xl">
                    {mentor.avatar}
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">{mentor.name}</div>
                    <div className="text-sm text-gray-500">{mentor.title}</div>
                  </div>
                </div>
                
                {mentor.services.map((svc) => (
                  <button
                    key={svc.id}
                    onClick={() => setSelectedService(svc.id)}
                    className={`w-full text-left rounded-xl p-4 border-2 transition-all ${
                      selectedService === svc.id
                        ? "border-gray-900 bg-gray-50"
                        : "border-gray-100 bg-white hover:border-gray-200"
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="font-medium text-gray-900">{svc.name}</div>
                        <div className="text-sm text-gray-500">{svc.description}</div>
                        <div className="mt-1 text-xs text-gray-400">{svc.duration}</div>
                      </div>
                      <div className="font-bold text-gray-900">
                        {svc.price === 0 ? "Free" : `$${svc.price}`}
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}

            {step === "calendar" && (
              <motion.div
                key="calendar"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="mb-4">
                  <div className="text-sm font-medium text-gray-500 mb-3">Select Date</div>
                  <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                    {dates.map((d) => (
                      <button
                        key={d.date}
                        onClick={() => setSelectedDate(d.date)}
                        className={`shrink-0 rounded-xl p-3 text-center min-w-[70px] border-2 transition-all ${
                          selectedDate === d.date
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-100 bg-white hover:border-gray-200"
                        }`}
                      >
                        <div className="text-xs opacity-70">{d.day}</div>
                        <div className="text-lg font-bold">{d.dayNum}</div>
                        <div className="text-xs opacity-70">{d.month}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-sm font-medium text-gray-500 mb-3">Select Time</div>
                  <div className="grid grid-cols-3 gap-2">
                    {availableTimes.map((time) => (
                      <button
                        key={time}
                        onClick={() => setSelectedTime(time)}
                        className={`rounded-lg py-2.5 text-sm font-medium border-2 transition-all ${
                          selectedTime === time
                            ? "border-gray-900 bg-gray-900 text-white"
                            : "border-gray-100 bg-white hover:border-gray-200"
                        }`}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === "payment" && (
              <motion.div
                key="payment"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <div className="rounded-xl bg-gray-50 p-4 border border-gray-100 mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">{service?.name}</span>
                    <span className="font-medium">{service?.price === 0 ? "Free" : `$${service?.price}`}</span>
                  </div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">Date</span>
                    <span className="font-medium">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Time</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <div className="border-t border-gray-200 mt-3 pt-3 flex justify-between items-center">
                    <span className="font-bold text-gray-900">Total</span>
                    <span className="font-bold text-lg text-emerald-600">
                      {service?.price === 0 ? "Free" : `$${service?.price}`}
                    </span>
                  </div>
                </div>

                {service && service.price > 0 && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Card Number</label>
                      <input
                        type="text"
                        placeholder="4242 4242 4242 4242"
                        className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Expiry</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">CVC</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-gray-900 placeholder:text-gray-400 focus:border-gray-900 focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {step === "confirmation" && (
              <motion.div
                key="confirmation"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8"
              >
                <div className="mx-auto w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center text-3xl mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">You&apos;re all set!</h3>
                <p className="text-gray-500 mb-4">
                  Your session with {mentor.name} is booked.
                </p>
                <div className="rounded-xl bg-gray-50 p-4 border border-gray-100 text-left">
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-500">Service</span>
                    <span className="font-medium text-gray-900">{service?.name}</span>
                  </div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-500">Date</span>
                    <span className="font-medium text-gray-900">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Time</span>
                    <span className="font-medium text-gray-900">{selectedTime}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {step !== "confirmation" ? (
          <div className="border-t border-gray-100 p-4">
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`w-full rounded-xl py-3 font-semibold transition-all ${
                canProceed()
                  ? "bg-gray-900 text-white hover:bg-gray-800"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              {step === "payment" ? (service?.price === 0 ? "Confirm Booking" : "Pay & Confirm") : "Continue"}
            </button>
          </div>
        ) : (
          <div className="border-t border-gray-100 p-4">
            <button
              onClick={onClose}
              className="w-full rounded-xl py-3 font-semibold bg-gray-900 text-white hover:bg-gray-800"
            >
              Done
            </button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}
