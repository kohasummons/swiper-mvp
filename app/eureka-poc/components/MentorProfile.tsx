"use client";

import { motion } from "motion/react";
import { Mentor } from "./types";

interface MentorProfileProps {
  mentor: Mentor;
  onBook: (mentor: Mentor, serviceId: string) => void;
}

export default function MentorProfile({ mentor, onBook }: MentorProfileProps) {
  return (
    <div className="bg-gray-50">
      <div className="p-4">
        {/* Profile header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-white p-6 shadow-sm border border-gray-100 text-center"
        >
          <div className="mx-auto h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center text-4xl">
            {mentor.avatar}
          </div>
          <h3 className="mt-4 text-xl font-bold text-gray-900">{mentor.name}</h3>
          <p className="text-gray-500">{mentor.title}</p>
          
          <div className="mt-4 flex items-center justify-center gap-1">
            <span className="text-yellow-500 text-lg">★</span>
            <span className="font-bold text-gray-900">{mentor.rating}</span>
            <span className="text-gray-400">({mentor.reviews} reviews)</span>
          </div>

          <div className="mt-4 flex justify-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">{mentor.scholarshipsWon}</div>
              <div className="text-xs text-gray-500">Scholarships Won</div>
            </div>
            <div className="h-12 w-px bg-gray-200" />
            <div className="text-center">
              <div className="text-2xl font-bold text-emerald-600">{mentor.totalEarnings}</div>
              <div className="text-xs text-gray-500">Total Earnings</div>
            </div>
          </div>
        </motion.div>

        {/* Bio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">About</h4>
          <p className="mt-2 text-sm text-gray-600 leading-relaxed">{mentor.bio}</p>
        </motion.div>

        {/* Expertise */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Expertise</h4>
          <div className="mt-2 flex flex-wrap gap-2">
            {mentor.expertise.map((exp) => (
              <span
                key={exp}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-700"
              >
                {exp}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Services */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-4 rounded-2xl bg-white p-4 shadow-sm border border-gray-100"
        >
          <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400">Services</h4>
          <div className="mt-3 space-y-3">
            {mentor.services.map((service) => (
              <div
                key={service.id}
                className="flex items-center justify-between rounded-xl bg-gray-50 p-4 border border-gray-100"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-900">{service.name}</div>
                  <div className="text-sm text-gray-500">{service.description}</div>
                  <div className="mt-1 text-xs text-gray-400">{service.duration}</div>
                </div>
                <div className="ml-4 text-right">
                  <div className="font-bold text-gray-900">
                    {service.price === 0 ? "Free" : `$${service.price}`}
                  </div>
                  <button
                    onClick={() => onBook(mentor, service.id)}
                    className="mt-2 rounded-lg bg-gray-900 px-4 py-1.5 text-sm font-medium text-white hover:bg-gray-800"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
