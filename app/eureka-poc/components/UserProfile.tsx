"use client";

import { motion } from "motion/react";
import { UserProfile as UserProfileType, Booking } from "./types";

interface UserProfileProps {
  user: UserProfileType;
  bookings: Booking[];
}

export default function UserProfile({ user, bookings }: UserProfileProps) {
  const upcomingBookings = bookings.filter((b) => b.status === "upcoming");

  return (
    <div className="bg-gray-50">
      <div className="p-4">
        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-center"
        >
          <div className="mx-auto h-20 w-20 rounded-full bg-gray-200 flex items-center justify-center text-3xl">
            {user.avatar}
          </div>
          <h3 className="mt-3 text-xl font-bold text-gray-900">{user.name}</h3>
          <p className="text-gray-500">{user.email}</p>
          
          <div className="mt-4 text-sm text-gray-600">
            <div>{user.university}</div>
            <div>{user.major} • {user.degreeLevel}</div>
            <div>Class of {user.graduationYear}</div>
          </div>

          <div className="mt-4 flex justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{user.savedScholarships}</div>
              <div className="text-xs text-gray-500">Saved</div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{user.applicationsSubmitted}</div>
              <div className="text-xs text-gray-500">Applied</div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{user.matchesFound}</div>
              <div className="text-xs text-gray-500">Matches</div>
            </div>
          </div>
        </motion.div>

        {/* Profile details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Profile Details
          </h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-500">GPA</span>
              <span className="font-medium text-gray-900">{user.gpa}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Citizenship</span>
              <span className="font-medium text-gray-900">{user.citizenship}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">First Generation</span>
              <span className="font-medium text-gray-900">{user.firstGeneration ? "Yes" : "No"}</span>
            </div>
          </div>
        </motion.div>

        {/* Interests */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Interests
          </h4>
          <div className="flex flex-wrap gap-2">
            {user.interests.map((interest) => (
              <span
                key={interest}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {interest}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Upcoming bookings */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
            Upcoming Sessions
          </h4>
          {upcomingBookings.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-4">No upcoming sessions</p>
          ) : (
            <div className="space-y-3">
              {upcomingBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="rounded-xl bg-gray-50 p-3 border border-gray-100"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-medium text-gray-900">{booking.serviceName}</div>
                      <div className="text-sm text-gray-500">with {booking.mentorName}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm font-medium text-gray-900">{booking.date}</div>
                      <div className="text-xs text-gray-500">{booking.time}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Settings links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="mt-4 rounded-2xl bg-white shadow-sm border border-gray-100 overflow-hidden"
        >
          <button className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 border-b border-gray-100">
            <span className="text-gray-900">Edit Profile</span>
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 border-b border-gray-100">
            <span className="text-gray-900">Notification Settings</span>
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <button className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50">
            <span className="text-red-500">Sign Out</span>
            <svg className="h-5 w-5 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
          </button>
        </motion.div>
      </div>
    </div>
  );
}
