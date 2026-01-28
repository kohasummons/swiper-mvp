"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import ScholarshipCard, { Scholarship, ScholarshipCardRef, CardMode } from "./components/ScholarshipCard";
import Catalogue from "./components/Catalogue";
import MentorDirectory from "./components/MentorDirectory";
import MentorProfile from "./components/MentorProfile";
import BookingFlow from "./components/BookingFlow";
import UserProfile from "./components/UserProfile";
import BottomNav, { TabId } from "./components/BottomNav";
import { Mentor, Booking } from "./components/types";
import { MOCK_SCHOLARSHIPS, MOCK_MENTORS, MOCK_USER } from "./components/mockData";
import InstallBanner from "./components/InstallBanner";

export default function EurekaPOC() {
  // Navigation state
  const [activeTab, setActiveTab] = useState<TabId>("discover");
  
  // Scholarship state
  const [scholarships, setScholarships] = useState(MOCK_SCHOLARSHIPS);
  const [savedScholarships, setSavedScholarships] = useState<Scholarship[]>([]);
  const [lastSwiped, setLastSwiped] = useState<{ name: string; direction: "left" | "right" } | null>(null);
  const [cardMode, setCardMode] = useState<CardMode>("simple");
  
  // Mentor state
  const [selectedMentor, setSelectedMentor] = useState<Mentor | null>(null);
  const [bookingMentor, setBookingMentor] = useState<{ mentor: Mentor; serviceId: string } | null>(null);
  const [bookings, setBookings] = useState<Booking[]>([]);

  const topCardRef = useRef<ScholarshipCardRef>(null);
  const cardsEmpty = scholarships.length === 0;

  const handleSwipe = (direction: "left" | "right", scholarshipName: string) => {
    setLastSwiped({ name: scholarshipName, direction });
    setScholarships((prev) => prev.slice(1));
  };

  const handleSave = (scholarship: Scholarship) => {
    if (!savedScholarships.find((s) => s.id === scholarship.id)) {
      setSavedScholarships((prev) => [...prev, scholarship]);
    }
  };

  const handleRemove = (id: number) => {
    setSavedScholarships((prev) => prev.filter((s) => s.id !== id));
  };

  const handleButtonSwipe = (direction: "left" | "right") => {
    if (scholarships.length === 0) return;
    if (topCardRef.current) {
      topCardRef.current.swipe(direction);
    } else {
      const scholarship = scholarships[0];
      handleSwipe(direction, scholarship.name);
      if (direction === "right") handleSave(scholarship);
    }
  };

  const handleLoadMore = () => {
    setScholarships(MOCK_SCHOLARSHIPS);
    setLastSwiped(null);
  };

  const handleBookingComplete = (booking: Omit<Booking, "id" | "status">) => {
    const newBooking: Booking = {
      ...booking,
      id: `booking-${Date.now()}`,
      status: "upcoming",
    };
    setBookings((prev) => [...prev, newBooking]);
    setBookingMentor(null);
  };

  // Render content based on active tab
  const renderContent = () => {
    // Mentor profile view
    if (selectedMentor && activeTab === "mentors") {
      return (
        <MentorProfile
          mentor={selectedMentor}
          onBook={(mentor, serviceId) => setBookingMentor({ mentor, serviceId })}
        />
      );
    }

    switch (activeTab) {
      case "discover":
        return (
          <>
            {/* Swipe feedback */}
            <div className="flex justify-center pt-2">
              <AnimatePresence mode="wait">
                {lastSwiped && (
                  <motion.div
                    key={lastSwiped.name}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      lastSwiped.direction === "right"
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gray-200 text-gray-600"
                    }`}
                  >
                    {lastSwiped.direction === "right" ? "✓ Saved" : "Passed"}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Card stack or empty state */}
            <div className="flex justify-center px-4 pt-4">
              <div className="relative h-[520px] w-full max-w-[340px]">
                {cardsEmpty ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex h-full flex-col items-center justify-center text-center"
                  >
                    <div className="mb-4 text-5xl">🎉</div>
                    <h2 className="mb-2 text-xl font-bold text-gray-900">All caught up!</h2>
                    <p className="mb-6 max-w-xs text-sm text-gray-500">
                      You&apos;ve reviewed all scholarships. Load more to see them again.
                    </p>
                    <button
                      onClick={handleLoadMore}
                      className="rounded-full bg-gray-900 px-6 py-2.5 font-medium text-white hover:bg-gray-800"
                    >
                      Load More
                    </button>
                  </motion.div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {scholarships.slice(0, 3).map((scholarship, index) => (
                      <ScholarshipCard
                        key={scholarship.id}
                        ref={index === 0 ? topCardRef : null}
                        scholarship={scholarship}
                        isTop={index === 0}
                        onSwipe={(dir) => handleSwipe(dir, scholarship.name)}
                        stackOffset={index}
                        onSave={handleSave}
                        mode={cardMode}
                      />
                    ))}
                  </AnimatePresence>
                )}
              </div>
            </div>

            {/* Action buttons */}
            {!cardsEmpty && (
              <div className="flex justify-center gap-6 pt-6">
                <button
                  onClick={() => handleButtonSwipe("left")}
                  className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-gray-300 bg-white shadow-sm hover:border-gray-400 hover:shadow-md active:scale-95"
                >
                  <svg className="h-7 w-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
                <button
                  onClick={() => handleButtonSwipe("right")}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 shadow-lg hover:bg-emerald-600 active:scale-95"
                >
                  <svg className="h-8 w-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  </svg>
                </button>
              </div>
            )}
          </>
        );

      case "saved":
        return (
          <Catalogue
            savedScholarships={savedScholarships}
            onRemove={handleRemove}
          />
        );

      case "mentors":
        return (
          <MentorDirectory
            mentors={MOCK_MENTORS}
            onSelectMentor={setSelectedMentor}
          />
        );

      case "profile":
        return <UserProfile user={MOCK_USER} bookings={bookings} />;

      default:
        return null;
    }
  };

  // Get header config based on active tab
  const getHeaderConfig = () => {
    switch (activeTab) {
      case "discover":
        return {
          title: "Eureka",
          rightContent: (
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCardMode(cardMode === "simple" ? "detailed" : "simple")}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  cardMode === "detailed" ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-600"
                }`}
              >
                {cardMode === "detailed" ? "Detailed" : "Simple"}
              </button>
              <div className="text-xs text-gray-400">{scholarships.length}</div>
            </div>
          ),
        };
      case "saved":
        return { title: "Saved", subtitle: `${savedScholarships.length} scholarships` };
      case "mentors":
        return { title: selectedMentor ? "Mentor" : "Mentors", backButton: selectedMentor ? () => setSelectedMentor(null) : undefined };
      case "profile":
        return { title: "Profile" };
      default:
        return { title: "Eureka" };
    }
  };

  const headerConfig = getHeaderConfig();

  return (
    <div className="eureka-app min-h-[100dvh] bg-gray-50">
      {/* Install Banner */}
      {/* <InstallBanner /> */}

      {/* Fixed Header - with safe area padding for notch/dynamic island */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between border-b border-gray-200 bg-white px-4 py-3 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="flex items-center gap-3">
          {headerConfig.backButton && (
            <button
              onClick={headerConfig.backButton}
              className="rounded-full bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          <div>
            <h1 className="text-xl font-bold text-gray-900">{headerConfig.title}</h1>
            {headerConfig.subtitle && (
              <p className="text-sm text-gray-500">{headerConfig.subtitle}</p>
            )}
          </div>
        </div>
        {headerConfig.rightContent}
      </header>

      {/* Scrollable Content Area - with padding for fixed header and nav + safe areas */}
      <main className="pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(5rem+env(safe-area-inset-bottom))]">
        {renderContent()}
      </main>

      {/* Fixed Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setSelectedMentor(null);
        }}
        savedCount={savedScholarships.length}
      />

      {/* Booking flow modal */}
      <AnimatePresence>
        {bookingMentor && (
          <BookingFlow
            mentor={bookingMentor.mentor}
            serviceId={bookingMentor.serviceId}
            onClose={() => setBookingMentor(null)}
            onComplete={handleBookingComplete}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
